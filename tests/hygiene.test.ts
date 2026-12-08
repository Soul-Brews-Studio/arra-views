// House rules, held by a test: files stay at 250 lines or fewer, no address or key text sits in a tracked file, and no
// scene module asks the network with a bare path (it would ignore ?host=, which the views used to do).
import { describe, expect, test } from 'bun:test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers.ts';

/** Built or vendored: not written by hand, so no line limit and no scan. */
const GENERATED = new Set(['map.page.mjs', 'planets.page.mjs', 'views-three.mjs', 'map.page.css', 'planets.page.css', 'bun.lock']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'patches']);   // patches: a vendored diff (core's own file, held equal by planets-patch.test.ts)

function tracked(dir = root, rel = ''): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    const r = rel ? `${rel}/${name}` : name;
    if (statSync(path).isDirectory()) return SKIP_DIRS.has(name) ? [] : tracked(path, r);
    return GENERATED.has(r) || /\.(png|jpg)$/.test(name) ? [] : [r];
  });
}
const files = tracked();

describe('hygiene', () => {
  test('there are files to look at', () => {
    expect(files.length).toBeGreaterThan(30);
    expect(files).toContain('plugin.json');
    expect(files).toContain('src/map/scene.ts');
  });

  test('no hand-written file is longer than 250 lines', () => {
    for (const f of files) {
      const lines = readFileSync(join(root, f), 'utf8').split('\n').length;
      expect([f, lines <= 250]).toEqual([f, true]);
    }
  });

  test('no IP address, tailnet name or key sits in a hand-written file', () => {
    const bad = /\b(?:100\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)\b|\.ts\.net\b|\.netbird\b|BEGIN [A-Z ]*PRIVATE KEY|PrivateKey\s*=/;
    for (const f of files.filter((n) => n !== "tests/hygiene.test.ts")) expect([f, readFileSync(join(root, f), "utf8").match(bad)?.[0] ?? null]).toEqual([f, null]);
  });

  test('the scene modules reach the server through ctx.api, never a bare "/api/..." fetch', () => {
    for (const f of ['map3d.mjs', 'graph3d.mjs']) {
      const text = readFileSync(join(root, f), 'utf8');
      expect([f, /fetch\(\s*["'`]\//.test(text)]).toEqual([f, false]);
      expect([f, /fetch\(api\(/.test(text)]).toEqual([f, true]);
    }
  });

  test('the React views read data through the host, not a global fetch', () => {
    for (const f of files.filter((n) => /^src\/(map|planets)\/.*\.tsx?$/.test(n))) {
      expect([f, /\bfetch\(/.test(readFileSync(join(root, f), 'utf8'))]).toEqual([f, false]);
    }
  });
});
