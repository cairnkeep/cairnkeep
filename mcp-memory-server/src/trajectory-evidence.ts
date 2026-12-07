import { createHash } from "node:crypto";
import { lstatSync, realpathSync, type BigIntStats } from "node:fs";
import { createRequire } from "node:module";
import { isAbsolute, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import type { Database as TrajectoryDatabase } from "@tursodatabase/database";
import { z } from "zod";
import { trajectoryEvidenceRedactor } from "./trajectory-redaction.js";
import { trajectoryEventSchema, trajectorySessionSchema } from "./trajectory-schema.js";

const LIMIT = 256;
const SCAN_BYTES = 32 * 1024 * 1024;
const RECORD_BYTES = 8 * 1024 * 1024;
const INDEX_PREFIX = "trajectory/index/";
const SESSION_PREFIX = "trajectory/session/";
const SESSION_ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,255}$/;
const DIGEST = /^[a-f0-9]{64}$/;
const indexSchema = z.object({
    schema_version: z.literal(1), session_id: z.string().regex(SESSION_ID),
    harness: trajectorySessionSchema.shape.harness,
    ended_at: trajectorySessionSchema.shape.ended_at,
    started_at: trajectorySessionSchema.shape.started_at,
    event_count: z.number().int().min(0), logical_bytes: z.number().int().min(1),
    full_key: z.string(),
}).strict();
type Index = z.infer<typeof indexSchema>;
type Session = z.infer<typeof trajectorySessionSchema>;
type Event = z.infer<typeof trajectoryEventSchema>;

class EvidenceError extends Error {}
function fail(message: string): never { throw new EvidenceError(message); }
function optionalStat(path: string): BigIntStats | undefined {
    try { return lstatSync(path, { bigint: true }); }
    catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error; }
}
function sameFile(a: BigIntStats, b?: BigIntStats): boolean {
    return Boolean(b && a.dev === b.dev && a.ino === b.ino);
}

async function observe<T>(root: string, empty: () => T, read: (db: TrajectoryDatabase) => Promise<T>): Promise<T> {
    const dir = join(root, ".agentfs");
    const path = join(dir, "trajectory.db");
    const initialDir = optionalStat(dir);
    if (!initialDir) return empty();
    if (!initialDir.isDirectory() || initialDir.isSymbolicLink()) fail("Unsafe project trajectory directory.");
    const check = (file: string) => {
        const stat = optionalStat(file);
        if (stat && (!stat.isFile() || stat.isSymbolicLink() || stat.nlink !== 1n)) fail("Unsafe project trajectory database.");
        return stat;
    };
    const initial = check(path);
    if (!initial) return empty();
    const inspect = () => {
        if (!sameFile(initialDir, optionalStat(dir)) || !sameFile(initial, check(path))) fail("Trajectory database changed; retry.");
        for (const suffix of ["-wal", "-shm", "-journal"]) check(path + suffix);
    };
    inspect();
    // Use the same database engine as capture. Do not use AgentFS.open here:
    // its setup initializes schema and its connection cache shares open modes.
    const driver = createRequire(import.meta.resolve("agentfs-sdk")).resolve("@tursodatabase/database");
    const { Database } = await import(pathToFileURL(driver).href) as { Database: typeof TrajectoryDatabase };
    const db = new Database(path, { readonly: true, fileMustExist: true, timeout: 500 });
    try {
        await db.connect();
        if (!db.readonly) fail("Unable to open the trajectory database read-only.");
        inspect();
        const result = await db.transaction(async () => {
            const row = await db.prepare("SELECT value FROM kv_store WHERE key=? AND typeof(value)='text' AND length(CAST(value AS BLOB))<=8")
                .get("trajectory/meta/schema-version");
            if (row?.value !== "1") fail("Unsupported or damaged trajectory store; run cairn doctor.");
            return read(db);
        })();
        inspect();
        return result;
    } finally { await db.close(); }
}

function decode(bytes: unknown) {
    if (!ArrayBuffer.isView(bytes)) fail("Invalid trajectory record; run cairn doctor.");
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
        .decode(new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength));
}
function epochPrefix(ms: number) { return INDEX_PREFIX + String(ms).padStart(16, "0") + "/"; }
function checkIndex(key: unknown, raw: unknown): Index {
    const index = indexSchema.parse(JSON.parse(decode(raw)));
    if (index.full_key !== SESSION_PREFIX + index.session_id || key !== epochPrefix(Date.parse(index.ended_at)) + index.session_id) {
        fail("Inconsistent trajectory index; run cairn doctor.");
    }
    return index;
}
async function loadSession(db: TrajectoryDatabase, key: string, max: number, root: string, providedRoot: string) {
    const row = await db.prepare(`SELECT length(CAST(value AS BLOB)) AS bytes,
        CASE WHEN typeof(value)='text' AND length(CAST(value AS BLOB))<=? THEN CAST(value AS BLOB) END AS payload
        FROM kv_store WHERE key=?`).get(max, key);
    if (!row) return null;
    if (row.payload == null) {
        if (typeof row.bytes === "number" && row.bytes > max) return { tooLarge: true as const };
        fail("Invalid trajectory record; run cairn doctor.");
    }
    const raw = decode(row.payload);
    const session = trajectorySessionSchema.parse(JSON.parse(raw));
    if (key !== SESSION_PREFIX + session.session_id || !isAbsolute(session.project_root)
        || (relative(root, session.project_root) !== "" && relative(providedRoot, session.project_root) !== "")) {
        fail("Trajectory record does not belong to the selected project.");
    }
    if (session.events.some((event, index) => index > 0 && event.sequence <= session.events[index - 1].sequence)) {
        fail("Trajectory event sequences are inconsistent; run cairn doctor.");
    }
    return { session, bytes: Buffer.byteLength(raw), digest: createHash("sha256").update(raw).digest("hex") };
}
function coherent(index: Index, session: Session, bytes: number) {
    if (index.started_at !== session.started_at || index.ended_at !== session.ended_at
        || index.harness !== session.harness || index.event_count !== session.events.length || index.logical_bytes !== bytes) {
        fail("Inconsistent trajectory index; run cairn doctor.");
    }
}
async function exactSession(db: TrajectoryDatabase, id: string, root: string, providedRoot: string) {
    const value = await loadSession(db, SESSION_PREFIX + id, RECORD_BYTES, root, providedRoot);
    if (!value) return null;
    if ("tooLarge" in value) fail("Trajectory session exceeds the evidence read limit.");
    const indexKey = epochPrefix(Date.parse(value.session.ended_at)) + id;
    const row = await db.prepare("SELECT CAST(value AS BLOB) AS payload FROM kv_store WHERE key=? AND typeof(value)='text' AND length(CAST(value AS BLOB))<=2048").get(indexKey);
    if (!row) fail("Trajectory index is missing or damaged; run cairn doctor.");
    coherent(checkIndex(indexKey, row.payload), value.session, value.bytes);
    return value;
}

function matchValue(value: unknown, query: RegExp): { text: string; index: number; length: number } | undefined {
    if (typeof value === "string") {
        const match = query.exec(value);
        return match ? { text: value, index: match.index, length: match[0].length } : undefined;
    }
    if (value && typeof value === "object") {
        for (const item of Object.values(value)) {
            const match = matchValue(item, query);
            if (match) return match;
        }
    }
}
function snippet({ text, index, length }: NonNullable<ReturnType<typeof matchValue>>) {
    // Work in UTF-16 offsets from the regex, but never split a surrogate pair.
    let from = Math.max(0, index - 80);
    let to = Math.min(text.length, index + length + 100);
    if (from > 0 && /[\uDC00-\uDFFF]/.test(text[from])) from--;
    if (to < text.length && /[\uDC00-\uDFFF]/.test(text[to])) to++;
    const clipped = from > 0 || to < text.length;
    return { snippet: (from > 0 ? "…" : "") + text.slice(from, to) + (to < text.length ? "…" : ""), snippet_truncated: clipped };
}
function integer(value: string | undefined, fallback: number, low: number, high: number, flag: string) {
    if (value === undefined) return fallback;
    if (!/^(?:0|[1-9]\d*)$/.test(value) || Number(value) < low || Number(value) > high) fail(`Invalid ${flag}; expected an integer from ${low} to ${high}.`);
    return Number(value);
}
function dateBound(value: string | undefined, flag: string) {
    if (value === undefined) return undefined;
    const time = Date.parse(value + "T00:00:00.000Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(time)
        || time < 0 || !new Date(time).toISOString().startsWith(value + "T")) fail(`Invalid ${flag}; use a UTC date YYYY-MM-DD (1970 or later).`);
    return time;
}
function safeOutput(value: unknown, compact: boolean) {
    // Literal C1 and bidi formatting characters can alter terminal rendering.
    return JSON.stringify(value, null, compact ? undefined : 2)
        .replace(/[\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, char => "\\u" + char.charCodeAt(0).toString(16).padStart(4, "0")) + "\n";
}

export async function runTrajectoryEvidence(command: "search" | "read", args: string[]): Promise<string> {
    try {
        return await execute(command, args);
    } catch (error) {
        if (error instanceof EvidenceError) throw error;
        // No paths, database driver diagnostics, malformed payloads, or query
        // terms should escape via error messages from a private evidence read.
        throw new Error("Trajectory evidence could not be read safely; check the project, redaction configuration, and store with cairn doctor.");
    }
}

async function execute(command: "search" | "read", args: string[]) {
    const parsed = (() => {
        try {
            return parseArgs({ args, allowPositionals: true, strict: true, tokens: true, options: {
                project: { type: "string" }, json: { type: "boolean" }, "max-bytes": { type: "string" },
                ...(command === "search" ? {
                    limit: { type: "string" }, kind: { type: "string" }, since: { type: "string" },
                    until: { type: "string" }, session: { type: "string" },
                } : { around: { type: "string" }, radius: { type: "string" }, "expect-digest": { type: "string" } }),
            } });
        } catch { return fail("Invalid trajectory evidence arguments; see cairn trajectory --help."); }
    })();
    const options: Record<string, unknown> = parsed.values;
    const seen = new Set<string>();
    for (const token of parsed.tokens) {
        if (token.kind !== "option") continue;
        if (seen.has(token.name)) fail("Repeated trajectory evidence option.");
        seen.add(token.name);
    }
    const get = (key: string) => { const value = options[key]; return typeof value === "string" ? value : undefined; };
    const [input] = parsed.positionals;
    if (parsed.positionals.length !== 1 || !input?.trim() || !get("project")?.trim()) fail("Supply one argument and an explicit --project PATH.");
    const providedRoot = resolve(get("project")!);
    const root = realpathSync(providedRoot);
    if (!lstatSync(root).isDirectory()) fail("--project must be a directory.");
    const maxBytes = integer(get("max-bytes"), 8192, 1024, 32768, "--max-bytes");
    const output = (value: unknown) => safeOutput(value, options.json === true);
    const fits = (value: unknown) => Buffer.byteLength(output(value)) <= maxBytes;

    if (command === "read") {
        const expected = get("expect-digest");
        if (!SESSION_ID.test(input) || (expected !== undefined && !DIGEST.test(expected))) fail("Invalid session ID or source digest.");
        const anchor = integer(get("around"), -1, 0, Number.MAX_SAFE_INTEGER, "--around");
        if (anchor < 0) fail("An exact event sequence is required with --around.");
        const radius = integer(get("radius"), 2, 0, 8, "--radius");
        const missing = () => fail("Trajectory session not found in the selected project.");
        return observe(root, missing, async db => {
            const value = await exactSession(db, input, root, providedRoot);
            if (!value) return missing();
            if (expected && expected !== value.digest) fail("Trajectory session changed since search; search again.");
            const { session } = value;
            const index = session.events.findIndex(event => event.sequence === anchor);
            if (index < 0) fail("Trajectory event sequence not found.");
            const start = Math.max(0, index - radius), end = Math.min(session.events.length, index + radius + 1);
            const redact = evidenceRedactor(root);
            const events: Array<{ sequence: number; kind: Event["kind"]; timestamp?: string; capture_truncated: boolean; payload: unknown }> = [];
            const view = {
                schema_version: 1, evidence: "historical", session_id: session.session_id, session_digest: value.digest,
                harness: session.harness, ended_at: session.ended_at, around: anchor, capture_truncated: session.capture.truncated,
                omitted_events: end - start, anchor_returned: false, truncated: true, events,
            };
            // Admit the requested event first. Never sacrifice it for neighbors.
            const nearby = session.events.slice(start, end).map((event, offset) => ({ event, offset }))
                .sort((a, b) => Math.abs(a.offset + start - index) - Math.abs(b.offset + start - index) || a.offset - b.offset);
            for (const { event } of nearby) {
                events.push({ sequence: event.sequence, kind: event.kind, timestamp: event.timestamp,
                    capture_truncated: Boolean(event.truncation), payload: redact(event.payload) });
                view.omitted_events--;
                if (!fits(view)) { events.pop(); view.omitted_events++; }
            }
            events.sort((a, b) => a.sequence - b.sequence);
            view.truncated = view.omitted_events > 0;
            // false encodes one byte longer than true.
            if (!fits(view)) { events.pop(); view.omitted_events++; view.truncated = true; }
            view.anchor_returned = events.some(event => event.sequence === anchor);
            return output(view);
        });
    }

    if (Buffer.byteLength(input) > 512) fail("Search phrase exceeds 512 UTF-8 bytes.");
    const query = new RegExp(input.replace(/[.*+?^$${}()|[\]\\]/g, "\\$&"), "iu");
    const sessionId = get("session");
    const kind = get("kind");
    if (sessionId !== undefined && !SESSION_ID.test(sessionId)) fail("Invalid --session ID.");
    if (kind !== undefined && !trajectoryEventSchema.shape.kind.safeParse(kind).success) fail("Invalid --kind.");
    const since = dateBound(get("since"), "--since");
    const until = dateBound(get("until"), "--until");
    if (since !== undefined && until !== undefined && since > until) fail("--since must not be after --until.");
    const limit = integer(get("limit"), 12, 1, 50, "--limit");
    type Hit = ReturnType<typeof snippet> & {
        session_id: string; session_digest: string; harness: Session["harness"]; ended_at: string;
        sequence: number; kind: Event["kind"]; timestamp?: string; capture_truncated: boolean;
    };
    const hits: Hit[] = [];
    const view = { schema_version: 1, evidence: "historical", hits, scanned_sessions: 0, scan_truncated: false, truncated: false };
    return observe(root, () => output(view), async db => {
        const redact = evidenceRedactor(root);
        const scan = (session: Session, digest: string) => {
            const date = Date.parse(session.ended_at);
            if ((since !== undefined && date < since) || (until !== undefined && date >= until + 86400000)) return true;
            view.scanned_sessions++;
            for (let i = session.events.length - 1; i >= 0; i--) {
                const event = session.events[i];
                if (kind && event.kind !== kind) continue;
                const match = matchValue(redact(event.payload), query);
                if (!match) continue;
                if (hits.length === limit) return false;
                hits.push({ session_id: session.session_id, session_digest: digest, harness: session.harness,
                    ended_at: session.ended_at, sequence: event.sequence, kind: event.kind, timestamp: event.timestamp,
                    capture_truncated: session.capture.truncated || Boolean(event.truncation), ...snippet(match) });
                if (!fits(view)) { hits.pop(); return false; }
            }
            return true;
        };
        if (sessionId !== undefined) {
            const value = await exactSession(db, sessionId, root, providedRoot);
            if (value && !scan(value.session, value.digest)) view.truncated = true;
        } else {
            let remaining = SCAN_BYTES;
            const indexes = await db.prepare(`SELECT CASE WHEN length(CAST(key AS BLOB))<=300 THEN key END AS key,
                CASE WHEN typeof(value)='text' AND length(CAST(value AS BLOB))<=2048 THEN CAST(value AS BLOB) END AS payload
                FROM kv_store WHERE key>=? AND key<? ORDER BY key DESC LIMIT ?`)
                .all(since === undefined ? INDEX_PREFIX : epochPrefix(since),
                    until === undefined ? "trajectory/index0" : epochPrefix(until + 86400000), LIMIT + 1);
            for (let i = 0; i < indexes.length; i++) {
                if (i === LIMIT) { view.scan_truncated = true; break; }
                const index = checkIndex(indexes[i].key, indexes[i].payload);
                if (index.logical_bytes > RECORD_BYTES || index.logical_bytes > remaining) { view.scan_truncated = true; break; }
                const value = await loadSession(db, index.full_key, index.logical_bytes, root, providedRoot);
                if (!value || "tooLarge" in value) fail("Inconsistent trajectory record; run cairn doctor.");
                coherent(index, value.session, value.bytes);
                remaining -= value.bytes;
                if (!scan(value.session, value.digest)) { view.truncated = true; break; }
            }
        }
        view.truncated ||= view.scan_truncated;
        while (!fits(view) && hits.length) { hits.pop(); view.truncated = true; }
        return output(view);
    });
}

function evidenceRedactor(root: string) {
    try { return trajectoryEvidenceRedactor(root); }
    catch { return fail("Trajectory redaction configuration is unsafe, invalid or unreadable."); }
}
