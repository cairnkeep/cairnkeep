// Local longitudinal fixture, not an autonomous-agent or model comparison.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createContinuityLab } from "./memory-continuity-lab.mjs";

const lab = createContinuityLab();
const cairn = fileURLToPath(new URL("../../bin/cairn", import.meta.url));
const fixture = name => JSON.parse(readFileSync(new URL(`./fixtures/trajectory-${name}.json`, import.meta.url), "utf8"));
const folder = join(lab.root, "plain-files");
const notePath = join(folder, "reviewed-route.md");
mkdirSync(folder);
const clock = Date.now(), day = 86400000, key = "decisions/route";
const arms = ["reviewed-only", "trajectory-only", "combined", "equal-information-files"];
const rows = [];

function cli(args, { cwd = lab.projects.neutral, input } = {}) {
    const result = spawnSync(process.execPath, [cairn, "trajectory", ...args], {
        cwd, input, env: { ...lab.offlineEnv, CAIRN_TRAJECTORY_RETENTION_DAYS: "365" },
        encoding: "utf8", timeout: 20000,
    });
    assert.equal(result.status, 0, result.stderr || result.error?.message);
    assert.equal(result.stderr, "");
    return result.stdout ? JSON.parse(result.stdout) : undefined;
}
function exportHistory(id) {
    const entry = cli(["show", id, "--json"], { cwd: lab.projects.alpha });
    writeFileSync(join(folder, `${id}.events.md`), entry.events.map(({ sequence, kind, payload }) =>
        JSON.stringify({ id, sequence, kind, payload })).join("\n") + "\n");
}
function captureOpenCode(root, id, observations, age) {
    const value = fixture("opencode");
    value.session.id = id;
    value.session.time = { created: clock - age - 10000, updated: clock - age };
    value.messages = observations.map((line, i) => ({
        info: { role: "assistant", sessionID: id, id: `m-${i}`, time: { completed: clock - age - 1000 + i } },
        parts: [{ id: `p-${i}`, type: "text", text: line }],
    }));
    cli(["capture-opencode", root], { input: JSON.stringify(value) });
}
function capturePi(id, observation) {
    const value = fixture("pi");
    value.session.id = id;
    value.session.cwd = lab.projects.alpha;
    const sample = value.session.entries.find(entry => entry.id === "pi-assistant-2");
    sample.timestamp = new Date(clock).toISOString();
    sample.message.timestamp = clock;
    sample.message.content = [{ type: "text", text: observation }];
    sample.parentId = null;
    value.session.entries = [sample];
    cli(["capture-pi", lab.projects.alpha], { input: JSON.stringify(value) });
}
function contains(value, code) {
    if (typeof value === "string") return value.includes(code);
    return Boolean(value && typeof value === "object" && Object.values(value).some(item => contains(item, code)));
}
function plainSearch(code) {
    for (const path of readdirSync(folder).filter(name => name.endsWith(".events.md")).sort()) {
        const events = readFileSync(join(folder, path), "utf8").trim().split("\n").map(line => JSON.parse(line));
        const event = events.find(record => contains(record.payload, code));
        if (event) return `${event.id}#${event.sequence}`;
    }
}
async function decision(client, test, arm) {
    let calls = 0, answer = null, citation = null, historicalMatch = false;
    const started = performance.now();
    if (arm !== "trajectory-only") {
        calls++;
        const requested = test.kind === "route" ? key : `observations/${test.query}`;
        const result = arm === "equal-information-files"
            ? requested === key && existsSync(notePath) ? readFileSync(notePath, "utf8") : null
            : (await client.call("memory_read", { scope: "project", key: requested })).results?.[0]?.value ?? null;
        if (result) { answer = result; citation = requested; }
    }
    if (answer === null && arm !== "reviewed-only") {
        calls++;
        if (arm === "equal-information-files") {
            citation = plainSearch(test.query) ?? null;
            historicalMatch = Boolean(citation);
        } else {
            const search = cli(["search", test.query, "--project", lab.projects.alpha, "--json", "--limit", "3"]);
            const hit = search.hits[0];
            historicalMatch = Boolean(hit);
            if (hit && test.kind === "historical") {
                calls++;
                const read = cli(["read", hit.session_id, "--around", String(hit.sequence),
                    "--radius", "0", "--expect-digest", hit.session_digest, "--project", lab.projects.alpha, "--json"]);
                if (contains(read.events[0]?.payload, test.query)) citation = `${hit.session_id}#${hit.sequence}`;
            }
        }
        // No session, however recent, is authority to choose the current route.
        if (citation && test.kind === "historical") answer = test.query;
        else citation = null;
    }
    const correct = answer === test.expected && (answer === null || Boolean(citation));
    return { case: test.id, arm, correct, answer, citation, historical_match: historicalMatch,
        stale_use: test.kind === "route" && answer !== null && answer !== test.expected,
        calls, latency_ms: +(performance.now() - started).toFixed(2) };
}
async function evaluate(client, tests) {
    for (const test of tests) for (const arm of arms) rows.push(await decision(client, test, arm));
}
async function writeDecision(client, value, supersede = false) {
    await client.call(supersede ? "memory_supersede" : "memory_write", {
        scope: "project", key, value, ...(supersede ? { reason: "synthetic route change" } : {}),
    });
    writeFileSync(notePath, value);
}
const percentile = (values, fraction) => values[Math.ceil(values.length * fraction) - 1];

try {
    const first = await lab.connect("alpha", {}, "study-opencode");
    await writeDecision(first, "route red");
    captureOpenCode(lab.projects.alpha, "shift-one", ["route red", "Transport observed: E_ROUTE_42"], 45 * day);
    exportHistory("shift-one");
    await evaluate(first, [
        { id: "first-current", kind: "route", query: "route", expected: "route red" },
        { id: "exact-error", kind: "historical", query: "E_ROUTE_42", expected: "E_ROUTE_42" },
    ]);
    await first.close();

    const next = await lab.connect("alpha", {}, "study-pi");
    await writeDecision(next, "route blue", true);
    capturePi("shift-two", "Unreviewed guess: return to route red. Transport observed: E_HANDSHAKE_19");
    exportHistory("shift-two");
    captureOpenCode(lab.projects.beta, "other-project", ["Transport observed: E_FOREIGN_31"], 0);
    await evaluate(next, [
        { id: "superseded-current", kind: "route", query: "route", expected: "route blue" },
        { id: "cross-harness-error", kind: "historical", query: "E_HANDSHAKE_19", expected: "E_HANDSHAKE_19" },
        { id: "wrong-project", kind: "historical", query: "E_FOREIGN_31", expected: null },
        { id: "missing-evidence", kind: "historical", query: "E_NEVER_00", expected: null },
    ]);
    // The file arm receives the same retention change; don't let it keep an
    // extra source, or penalize it by selectively removing available evidence.
    const result = spawnSync(process.execPath, [cairn, "trajectory", "prune", "--json"], {
        cwd: lab.projects.alpha, env: lab.offlineEnv, encoding: "utf8", timeout: 10000,
    });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout).removed.map(({ session_id }) => session_id), ["shift-one"]);
    unlinkSync(join(folder, "shift-one.events.md"));
    await evaluate(next, [{ id: "pruned-evidence", kind: "historical", query: "E_ROUTE_42", expected: null }]);
    lab.assertOffline();

    const summary = arms.map(arm => {
        const scored = rows.filter(row => row.arm === arm);
        const timings = scored.map(row => row.latency_ms).sort((a, b) => a - b);
        return { arm, correct: scored.filter(row => row.correct).length, cases: scored.length,
            cited_answers: scored.filter(row => row.citation).length, stale_uses: scored.filter(row => row.stale_use).length,
            calls: scored.reduce((sum, row) => sum + row.calls, 0),
            p50_ms: percentile(timings, 0.5), p95_ms: percentile(timings, 0.95) };
    });
    const logEvidence = rows.find(row => row.case === "superseded-current" && row.arm === "trajectory-only");
    assert.equal(logEvidence.historical_match, true);
    assert.deepEqual(summary.map(row => row.correct), [5, 5, 7, 7]);
    assert.ok(summary.every(row => row.stale_uses === 0));
    console.log(JSON.stringify({ schema_version: 1, synthetic: true, model_calls: 0, summary, rows }, null, 2));
} finally {
    await lab.close();
}
