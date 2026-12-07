import assert from "node:assert/strict";
import { mkdirSync, readFileSync, readdirSync, writeFileSync, symlinkSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { createContinuityLab } from "./memory-continuity-lab.mjs";

const cairn = fileURLToPath(new URL("../../bin/cairn", import.meta.url));
const fixture = JSON.parse(readFileSync(new URL("./fixtures/trajectory-opencode.json", import.meta.url), "utf8"));
const lab = createContinuityLab();
const scratch = lab.root;
const project = join(scratch, "work project");
const other = join(scratch, "other project");
const outside = join(scratch, "cwd");
const empty = join(scratch, "empty");
for (const dir of [project, other, outside, empty]) mkdirSync(dir);
const now = Date.now();
const env = lab.offlineEnv;
function run(args, options = {}) {
    return spawnSync(process.execPath, [cairn, "trajectory", ...args], {
        cwd: outside, env: { ...env, ...options.env }, input: options.input, encoding: "utf8", timeout: 10000,
    });
}
function json(args, root = project, flags = {}) {
    const result = run([...args, "--project", root, "--json"], flags);
    assert.equal(result.status, 0, result.stderr || result.error?.message);
    return { body: JSON.parse(result.stdout), bytes: Buffer.byteLength(result.stdout) };
}
function capture(root, id, text, age = 0) {
    const value = structuredClone(fixture);
    value.session.id = id;
    value.session.time.created = now - age - 4000;
    value.session.time.updated = now - age;
    for (const message of value.messages) message.info.sessionID = id;
    value.messages.at(-1).info.time.completed = now - age;
    value.messages.at(-1).parts[0].text = text;
    const result = run(["capture-opencode", root], {
        input: JSON.stringify(value), env: { CAIRN_TRAJECTORY_RETENTION_DAYS: "365" },
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, "");
}

try {
    capture(project, "old-path", "Route evidence: prior-gateway. ERR_ROUTE_42. Private marker: violet-canary.", 45 * 86400000);
    capture(project, "new-path", "Route evidence: current-gateway. Check the handshake first.");
    capture(other, "unrelated", "Route evidence: FOREIGN-MARKER.");
    const db = join(project, ".agentfs/trajectory.db");
    const before = readFileSync(db);
    const filesBefore = readdirSync(join(project, ".agentfs")).sort();
    const search = json(["search", "ROUTE EVIDENCE"]).body;
    assert.deepEqual(search.hits.map(hit => hit.session_id), ["new-path", "old-path"]);
    assert.equal(search.truncated, false);
    assert.doesNotMatch(JSON.stringify(search), /FOREIGN-MARKER/);
    const noStore = json(["search", "route evidence"], empty).body;
    assert.deepEqual(noStore.hits, []);
    assert.equal(existsSync(join(empty, ".agentfs")), false);
    const hit = search.hits.at(-1);
    assert.match(hit.session_digest, /^[a-f0-9]{64}$/);
    assert.ok(Number.isInteger(hit.sequence));
    assert.equal(hit.harness, "opencode");
    const readArgs = ["read", hit.session_id, "--around", String(hit.sequence), "--radius", "0", "--expect-digest", hit.session_digest];
    const read = json(readArgs).body;
    assert.equal(read.events.length, 1);
    assert.equal(read.anchor_returned, true);
    assert.equal(read.events[0].sequence, hit.sequence);
    assert.match(JSON.stringify(read.events), /ERR_ROUTE_42/);
    assert.match(JSON.stringify(read.events), /violet-canary/);
    assert.deepEqual(readFileSync(db), before, "reads must not change the trajectory database");
    assert.deepEqual(readdirSync(join(project, ".agentfs")).sort(), filesBefore, "reads must not leave sidecars or a cache");
    assert.equal(json(["search", "route evidence", "--limit", "1"]).body.truncated, true);
    assert.equal(json(["search", "route evidence", "--session", "old-path"]).body.hits.length, 1);
    assert.equal(json(["search", "route evidence", "--kind", "user_message"]).body.hits.length, 0);
    assert.equal(json(["search", "route evidence", "--since", new Date(now).toISOString().slice(0, 10)]).body.hits.length, 1);

    mkdirSync(join(project, ".ai"));
    const policy = join(project, ".ai/trajectory-redaction.json");
    writeFileSync(policy, JSON.stringify({ version: 1, patterns: [{ pattern: "violet-canary" }] }));
    assert.equal(json(["search", "violet-canary"]).body.hits.length, 0);
    assert.doesNotMatch(JSON.stringify(json(readArgs).body), /violet-canary/);
    assert.match(JSON.stringify(json(readArgs).body), /REDACTED/);
    writeFileSync(policy, "{broken");
    const denied = run([...readArgs, "--project", project, "--json"]);
    assert.equal(denied.status, 2);
    assert.equal(denied.stdout, "");
    assert.doesNotMatch(denied.stderr, /violet-canary|\{broken/);
    writeFileSync(policy, JSON.stringify({ version: 1, patterns: [] }));

    capture(project, "new-path", `replaced-${"🙂".repeat(2000)}-tail-marker`);
    assert.equal(json(["search", "current-gateway"]).body.hits.length, 0);
    const stale = run(["read", "new-path", "--around", String(search.hits[0].sequence), "--expect-digest", search.hits[0].session_digest, "--project", project]);
    assert.equal(stale.status, 2);
    assert.match(stale.stderr, /changed/i);
    const clipped = json(["search", "tail-marker", "--max-bytes", "1024"]);
    assert.ok(clipped.bytes <= 1024);
    assert.match(clipped.body.hits[0].snippet, /tail-marker/);
    assert.doesNotMatch(clipped.body.hits[0].snippet, /�/);
    assert.equal(clipped.body.hits[0].snippet_truncated, true);
    const bounded = json(["read", "new-path", "--around", String(clipped.body.hits[0].sequence), "--radius", "0", "--max-bytes", "1024"]);
    assert.ok(bounded.bytes <= 1024);
    assert.equal(bounded.body.omitted_events, 1);
    assert.equal(bounded.body.anchor_returned, false);
    assert.equal(bounded.body.truncated, true);

    assert.equal(run(["search", "route evidence"]).status, 2);
    assert.equal(run(["search", "route evidence", "--project", project, "--limit", "1", "--limit", "2"]).status, 2);
    assert.equal(run(["search", "route evidence", "--project", project, "--since", "2026-02-30"]).status, 2);
    assert.equal(run(["read", "old-path", "--around", "999999", "--project", project]).status, 2);
    const alias = join(scratch, "alias-store");
    mkdirSync(alias);
    symlinkSync(join(project, ".agentfs"), join(alias, ".agentfs"), process.platform === "win32" ? "junction" : "dir");
    assert.equal(run(["search", "route evidence", "--project", alias]).status, 2);

    const pruned = spawnSync(process.execPath, [cairn, "trajectory", "prune", "--json"], { cwd: project, env, encoding: "utf8", timeout: 10000 });
    assert.equal(pruned.status, 0, pruned.stderr);
    assert.ok(JSON.parse(pruned.stdout).removed.some(entry => entry.session_id === "old-path"));
    assert.equal(json(["search", "ERR_ROUTE_42"]).body.hits.length, 0);
    assert.equal(run([...readArgs, "--project", project]).status, 2);
    lab.assertOffline();
    console.log("PASS: local trajectory search/read, current redaction, retention, project isolation and byte bounds");
} finally {
    await lab.close();
}
