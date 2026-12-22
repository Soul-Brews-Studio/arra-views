// The built files: committed files equal a fresh build, the five host modules stay external (one React in the page),
// three.js sits in one shared chunk, and the sizes stay inside a budget. Then the bundles are imported for real
// (`@arra/ui` stood in) and the pages render their first frame on the server side of react-dom.
import { describe, expect, mock, test } from 'bun:test';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { build, EXTERNAL, SHARED_CHUNK } from '../scripts/build.ts';
import type { ViewsHost } from '../src/shared/host.ts';
import { read, root } from './helpers.ts';

const BUDGET_KB: Record<string, number> = { 'map.page.mjs': 40, 'planets.page.mjs': 65, [SHARED_CHUNK]: 600, 'map.page.css': 20, 'planets.page.css': 26 };

describe('the build', () => {
  test('the committed bundles, chunk and stylesheets are what scripts/build.ts makes now', async () => {
    const { files } = await build();
    expect(Object.keys(files).sort()).toEqual(['map.page.css', 'map.page.mjs', 'planets.page.css', 'planets.page.mjs', SHARED_CHUNK]);
    for (const [name, body] of Object.entries(files)) expect([name, read(name) === body]).toEqual([name, true]);
  }, 60_000);

  test('each bundle imports only the five host modules, its own chunk and nothing else', () => {
    const allowed = new Set([...EXTERNAL, `./${SHARED_CHUNK}`]);
    for (const name of ['map.page.mjs', 'planets.page.mjs']) {
      const specs = [...read(name).matchAll(/(?:from|import)\s*"([^"]+)"/g)].map((m) => m[1]);
      expect(specs.length).toBeGreaterThan(2);
      for (const s of specs) expect([name, allowed.has(s)]).toEqual([name, true]);
      expect(specs).toContain(`./${SHARED_CHUNK}`);
      expect(read(name)).not.toContain('Invalid hook call');   // React inlined would carry its own copy of this message
    }
  });

  test('three.js is in the chunk and in neither page', () => {
    expect(read(SHARED_CHUNK)).toContain('WebGLRenderer');
    expect(read(SHARED_CHUNK)).toContain('UnrealBloomPass');
    expect(read(SHARED_CHUNK)).not.toContain('Invalid hook call');
    for (const name of ['map.page.mjs', 'planets.page.mjs']) expect(read(name)).not.toContain('WebGLRenderer');
  });

  test('every file stays inside its size budget (kB)', () => {
    for (const [name, kb] of Object.entries(BUDGET_KB)) expect([name, statSync(join(root, name)).size / 1024 < kb]).toEqual([name, true]);
  });

  test('the stylesheets carry the Studio tokens with fallbacks, not the whole default theme', () => {
    const css = read('map.page.css');
    expect(css).toContain('var(--color-text-primary,#e0e0e0)');
    expect(css).toContain('.views-scene-h{height:calc(100dvh');
    expect(css).toContain('.proximity-label');
    expect(css).not.toMatch(/--color-[a-z0-9-]+:/);   // tokens are used with a fallback, never defined here
    expect(read('planets.page.css')).toContain('.views-scene-h');
  });
});

mock.module('@arra/ui', () => ({ useNavTo: () => () => {} }));
const host = { plugin: 'views', api: (path: string) => path, fetchJson: async () => ({}), data: async () => ({}), navigate: () => {} } as unknown as ViewsHost;
(globalThis as { localStorage?: unknown }).localStorage ??= { getItem: () => null, setItem: () => {}, removeItem: () => {} };   // the Map reads its render-mode pin

describe('the bundles as the Studio loads them', () => {
  for (const [file, name, loading] of [['map.page.mjs', 'views-map', 'Loading knowledge map'], ['planets.page.mjs', 'views-planets', 'Loading planets']] as const) {
    test(`${file}: default export { name, Page }, and the first frame says "${loading}"`, async () => {
      const mod = await import(join(root, file));
      expect(mod.default.name).toBe(name);
      expect(typeof mod.default.Page).toBe('function');
      const html = renderToString(createElement(mod.default.Page, { host, options: {}, params: {} }));
      expect(html).toContain(loading);
    });
  }
});
