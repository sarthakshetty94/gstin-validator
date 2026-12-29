import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../bin/cli.ts", import.meta.url));
const run = (...args: string[]) =>
  spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });

test("CLI prints the parsed parts for a valid GSTIN and exits 0", () => {
  const r = run("27AAPFU0939F1ZV");
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Maharashtra/);
  assert.match(r.stdout, /AAPFU0939F/);
  assert.match(r.stdout, /Valid\s+yes/);
});

test("CLI exits non-zero and explains an invalid GSTIN", () => {
  const r = run("27AAPFU0939F1ZX");
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Checksum/);
});

test("CLI exits 2 with usage when no GSTIN is given", () => {
  const r = run();
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Usage: gstin-validator/);
});
