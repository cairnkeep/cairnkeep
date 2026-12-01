#!/usr/bin/env node

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import {
  bootstrapWindows,
  createTar,
  extractTar,
  launcherModule,
  launcherPowerShell,
  powershellCompletion,
  runWindowsCommand,
} from "./windows-platform.mjs";
import { runNativeContainer } from "./cairn-container-cli.mjs";
import { HARNESS_IDS } from "./harness-registry.mjs";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
// Runs on real Windows and POSIX, independently of shell-only doctor checks.
await import("./test-setup-diagnosis.mjs");
await import("./test-runtime-file-security.mjs");
await import("./test-container-health.mjs");
await import("./test-remote-doctor.mjs");
await import("./test-omp-staged-security.mjs");
await import("./test-release-verification.mjs");
await import("./test-cross-spawn-security.mjs");
const sandbox = mkdtempSync(join(tmpdir(), "cairn-windows-native-"));
const originalBase = process.env.CAIRN_AGENTFS_BASE_DIR;
const originalPackBase = process.env.CAIRN_PACK_BASE_DIR;
const originalHome = process.env.HOME;
const originalProfile = process.env.USERPROFILE;
try {
  process.env.HOME = sandbox;
  process.env.USERPROFILE = sandbox;
  const project = join(sandbox, "Project with spaces – Unicode");
  mkdirSync(project, { recursive: true });
  writeFileSync(join(project, "AGENTS.md"), "# User rules\n\nKeep this line.\n");
  bootstrapWindows(root, [project]);
  for (const harness of HARNESS_IDS) {
    assert.ok(existsSync(join(project, ".ai", `start-${harness}.cmd`)), `${harness} cmd launcher`);
  }
  assert.match(readFileSync(join(project, ".ai", "start-claude.cmd"), "utf8"), /start-harness\.ps1/);
  assert.match(launcherModule(), /spawnSync\(command/);
  assert.match(launcherPowerShell(), /pre-launch\.ps1/);
  assert.match(launcherPowerShell(), /post-exit\.ps1/);
  assert.match(launcherPowerShell(), /evidence run --harness/);
  assert.match(launcherPowerShell(), /CAIRN_WORK_EVIDENCE/);
  assert.match(readFileSync(join(project, "AGENTS.md"), "utf8"), /cairnkeep:playbook:v1:start/);
  assert.match(readFileSync(join(project, "AGENTS.md"), "utf8"), /derive one short query from the task/);
  assert.match(readFileSync(join(project, "AGENTS.md"), "utf8"), /make this retrieval the first tool or command/);
  assert.match(readFileSync(join(project, "AGENTS.md"), "utf8"), /cairn playbook record --help/);
  assert.match(readFileSync(join(project, "AGENTS.md"), "utf8"), /Treat returned memory as a locator, not authority\./);
  assert.match(readFileSync(join(project, "AGENTS.md"), "utf8"), /Keep this line\./);

  const claudeRoot = join(sandbox, "Claude Config");
  await runWindowsCommand({ command: "sync", args: ["--apply", "--live-root", claudeRoot], root });
  assert.ok(existsSync(join(claudeRoot, "commands", "remember.md")));
  assert.ok(existsSync(join(claudeRoot, "hooks", "memory-wakeup.cmd")));
  const settings = JSON.parse(readFileSync(join(claudeRoot, "settings.json"), "utf8"));
  assert.ok(settings.hooks.SessionStart.some((entry) => entry.hooks.some((hook) => /memory-wakeup/.test(hook.command))));
  await runWindowsCommand({ command: "sync", args: ["--check", "--live-root", claudeRoot], root });

  const payloads = [["project.db", Buffer.alloc(0)], ["team.db", Buffer.alloc(0)]];
  const tar = createTar(payloads);
  assert.deepEqual(extractTar(tar), payloads);
  assert.throws(() => extractTar(Buffer.from(tar).fill(0x2e, 0, 12)), /checksum|unsafe|unsupported/);
  const archive = join(sandbox, "memory.tgz");
  writeFileSync(archive, gzipSync(tar));
  const memory = join(sandbox, "Memory Store");
  process.env.CAIRN_AGENTFS_BASE_DIR = memory;
  await runWindowsCommand({ command: "memory", args: ["import", archive], root });
  assert.deepEqual(readFileSync(join(memory, "project.db")), Buffer.alloc(0));
  if (process.platform === "win32") {
    const inheritedRead = join(sandbox, "Memory Store with inherited read");
    mkdirSync(inheritedRead, { recursive: true });
    const acl = spawnSync("icacls.exe", [inheritedRead, "/grant", "*S-1-1-0:(OI)(CI)(RX)"], { encoding: "utf8" });
    assert.equal(acl.status, 0, acl.stderr || acl.stdout);
    process.env.CAIRN_AGENTFS_BASE_DIR = inheritedRead;
    await assert.rejects(runWindowsCommand({ command: "memory", args: ["import", archive], root }), /MEMORY_IMPORT_REFUSED/);
    assert.equal(existsSync(join(inheritedRead, "project.db")), false, "unsafe Windows parent must receive no imported bytes");
    assert.equal(existsSync(join(inheritedRead, ".cairn-memory-import-pending")), false, "refused import must leave no journal");
    process.env.CAIRN_AGENTFS_BASE_DIR = memory;
  }
  assert.match(powershellCompletion(), /Register-ArgumentCompleter/);
  assert.match(powershellCompletion(), /evidence/);
  assert.match(powershellCompletion(), /playbook/);
  assert.match(powershellCompletion(), /review\.security/);
  assert.match(powershellCompletion(), /--enforce/);
  assert.match(powershellCompletion(), /doctor/);
  assert.match(powershellCompletion(), /--repair/);
  assert.match(powershellCompletion(), /proposals/);
  assert.match(powershellCompletion(), /'create','list','show','apply','doctor'/);
  assert.match(powershellCompletion(), /--category/);

  const packBase = join(sandbox, "Context Packs");
  const invalidDerivedPack = join(packBase, "cache", "context", "f".repeat(64));
  mkdirSync(invalidDerivedPack, { recursive: true });
  writeFileSync(join(invalidDerivedPack, `${"e".repeat(64)}.json`), "{\"corrupt\":true}\n");
  process.env.CAIRN_PACK_BASE_DIR = packBase;
  const inheritedLlmUrl = process.env.CAIRN_LLM_API_URL;
  const inheritedRerank = process.env.CAIRN_MEMORY_RERANK;
  const exitCodeBeforeDoctor = process.exitCode;
  const doctorWrite = process.stdout.write.bind(process.stdout);
  let doctorOutput = "";
  delete process.env.CAIRN_LLM_API_URL;
  delete process.env.CAIRN_MEMORY_RERANK;
  process.stdout.write = ((chunk) => { doctorOutput += String(chunk); return true; });
  try {
    await runWindowsCommand({ command: "doctor", args: ["--repair"], root });
  } finally {
    process.stdout.write = doctorWrite;
    process.exitCode = exitCodeBeforeDoctor;
    if (inheritedLlmUrl === undefined) delete process.env.CAIRN_LLM_API_URL;
    else process.env.CAIRN_LLM_API_URL = inheritedLlmUrl;
    if (inheritedRerank === undefined) delete process.env.CAIRN_MEMORY_RERANK;
    else process.env.CAIRN_MEMORY_RERANK = inheritedRerank;
  }
  assert.equal(existsSync(invalidDerivedPack), false, "native Windows doctor forwards safe context-pack cache repair");
  assert.match(doctorOutput, /\[PASS\] context pack diagnostics passed/);
  assert.match(doctorOutput, /\[SKIP\] memory reranker unset\/not 1/);

  let containerArgs = [];
  runNativeContainer(["stdio", "--image", "example/windows:1", "--volume", "windows-data"], root, (_engine, args) => { containerArgs = args; });
  assert.ok(containerArgs.includes("--read-only"));
  assert.ok(containerArgs.includes("windows-data:/data:Z,U"));
  assert.ok(containerArgs.includes("example/windows:1"));

  await runWindowsCommand({ command: "uninstall", args: ["--yes", "--live-root", claudeRoot, project], root });
  assert.ok(!existsSync(join(project, ".ai", "start-claude.cmd")));
  assert.equal(readFileSync(join(project, "AGENTS.md"), "utf8"), "# User rules\n\nKeep this line.\n");
  assert.ok(!existsSync(join(claudeRoot, "commands", "remember.md")));
  const cleanedSettings = JSON.parse(readFileSync(join(claudeRoot, "settings.json"), "utf8"));
  assert.ok(!JSON.stringify(cleanedSettings).includes("memory-wakeup"));

  const setupSurfaceComplete = [
    join(root, "scripts", "setup.mjs"),
    join(root, "scripts", "setup-core.mjs"),
    join(root, "scripts", "setup-reconcile.mjs"),
    join(root, "schemas", "cairnkeep-setup.schema.json"),
    join(root, "schemas", "cairnkeep-setup-policy.schema.json"),
  ].every((candidate) => existsSync(candidate))
    && /case\s+["']setup["']/.test(readFileSync(join(root, "scripts", "windows-platform.mjs"), "utf8"))
    && /["']setup["']/.test(powershellCompletion());

  if (!setupSurfaceComplete) {
    if (process.env.CAIRN_PHASE26_RED === "1") {
      console.log("PHASE26_RED:WINDOWS_SETUP_MISSING");
      process.exitCode = 86;
    } else {
      console.log("SKIP: simulated Windows guided setup surface is not complete");
      console.log("PASS: native Windows CLI lifecycle, paths, archive safety, hooks, and PowerShell completion");
    }
  } else {
    const setupProject = join(sandbox, "Guided Project with spaces – Unicode");
    let output = "";
    const originalWrite = process.stdout.write.bind(process.stdout);
    process.stdout.write = ((chunk, ...args) => {
      output += String(chunk);
      return true;
    });
    try {
      const handled = await runWindowsCommand({
        command: "setup",
        args: [setupProject, "--git", "none", "--harness", "claude,pi", "--memory", "local", "--yes", "--json"],
        root,
      });
      assert.equal(handled, true);
    } finally {
      process.stdout.write = originalWrite;
    }
    const setupResult = JSON.parse(output);
    assert.equal(setupResult.schema_version, 1);
    assert.equal(setupResult.status, "limited");
    assert.equal(setupResult.git, "none");
    assert.equal(setupResult.memory, "local");
    assert.deepEqual(setupResult.harnesses, ["claude", "pi"]);
    assert.equal(Array.isArray(setupResult.recovery), true);
    assert.equal(setupResult.recovery.some((line) => /cairn (?:setup|sync)/.test(line)), true);

    const setupStatePath = join(setupProject, ".ai", "cairnkeep.json");
    assert.ok(existsSync(setupStatePath));
    const setupState = JSON.parse(readFileSync(setupStatePath, "utf8"));
    const serializedState = JSON.stringify(setupState);
    assert.equal(serializedState.includes(setupProject), false);
    assert.doesNotMatch(serializedState, /(?:token|secret|credential|endpoint|username|environment|https?:)/i);
    assert.match(powershellCompletion(), /--git/);
    assert.match(powershellCompletion(), /--harness/);
    assert.match(powershellCompletion(), /--memory/);
    assert.match(powershellCompletion(), /--policy/);
    assert.match(powershellCompletion(), /--yes/);
    assert.match(powershellCompletion(), /--json/);
    assert.match(powershellCompletion(), /codex/);

    const codexProject = join(sandbox, "Guided Codex Project");
    let codexOutput = "";
    process.stdout.write = ((chunk) => {
      codexOutput += String(chunk);
      return true;
    });
    try {
      await runWindowsCommand({
        command: "setup",
        args: [codexProject, "--git", "none", "--harness", "codex", "--memory", "local", "--yes", "--json"],
        root,
      });
    } finally {
      process.stdout.write = originalWrite;
    }
    const codexResult = JSON.parse(codexOutput);
    assert.deepEqual(codexResult.harnesses, ["codex"]);
    assert.equal(codexResult.machine_sync.command, null);
    assert.ok(existsSync(join(codexProject, ".ai", "start-codex.cmd")));
    assert.match(readFileSync(join(codexProject, ".codex", "config.toml"), "utf8"), /mcp_servers\.cairn-memory/);
    console.log("PASS: simulated Windows setup parity, private state, recovery, and completion contract");
  }
} finally {
  if (originalBase === undefined) delete process.env.CAIRN_AGENTFS_BASE_DIR;
  else process.env.CAIRN_AGENTFS_BASE_DIR = originalBase;
  if (originalPackBase === undefined) delete process.env.CAIRN_PACK_BASE_DIR;
  else process.env.CAIRN_PACK_BASE_DIR = originalPackBase;
  if (originalHome === undefined) delete process.env.HOME; else process.env.HOME = originalHome;
  if (originalProfile === undefined) delete process.env.USERPROFILE; else process.env.USERPROFILE = originalProfile;
  rmSync(sandbox, { recursive: true, force: true });
}
