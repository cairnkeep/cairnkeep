import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { delimiter, join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const version = require('cross-spawn/package.json').version.split('.').map(Number);
assert.ok(version[0] > 7 || (version[0] === 7 && version[1] >= 1), 'installed cross-spawn must include the Windows batch-argument fix');
if (process.platform !== 'win32') {
  console.log('PASS: installed cross-spawn security floor; native batch forwarding runs on Windows');
} else {
  const spawn = require('cross-spawn');
  const sandbox = mkdtempSync(join(tmpdir(), 'cairn-batch-arguments-'));
  try {
    const bin = join(sandbox, 'Batch directory with spaces');
    mkdirSync(bin);
    writeFileSync(join(bin, 'cairn-argv-fixture.cmd'), [
      '@echo off',
      'set "CAIRN_BATCH_DIR=%~dp0"',
      `"${process.execPath}" -e "process.stdout.write(JSON.stringify({args:process.argv.slice(1),directory:process.env.CAIRN_BATCH_DIR}))" %*`,
      '',
    ].join('\r\n'));
    const env = { ...process.env, CAIRN_ARGUMENT_MARKER: 'must-not-expand', 'CAIRN_ARGUMENT_MARKER^': 'must-not-expand' };
    const pathKey = Object.keys(env).find(name => name.toLowerCase() === 'path') ?? 'Path';
    env[pathKey] = `${bin}${delimiter}${env[pathKey] ?? ''}`;
    const args = ['" & echo CAIRN_ARGUMENT_BREAKOUT & "', '%CAIRN_ARGUMENT_MARKER%', '!CAIRN_ARGUMENT_MARKER!', 'space (group) ^ & | < >'];
    const result = spawn.sync('cairn-argv-fixture', args, { cwd: sandbox, env, encoding: 'utf8', timeout: 30000 });
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    const actual = JSON.parse(result.stdout);
    assert.deepEqual(actual.args, args, 'batch forwarding must preserve literal metacharacters and variable syntax');
    assert.equal(resolve(actual.directory).toLowerCase(), resolve(bin).toLowerCase(), 'PATH lookup must preserve the batch file directory');
    assert.throws(() => spawn.sync('cairn-argv-fixture', ['line\nbreak'], { cwd: sandbox, env }), TypeError, 'batch arguments containing line breaks cannot be escaped');
    console.log('PASS: actual Windows batch forwarding, literal arguments, PATH directory and line-break refusal');
  } finally {
    rmSync(sandbox, { recursive: true, force: true });
  }
}
