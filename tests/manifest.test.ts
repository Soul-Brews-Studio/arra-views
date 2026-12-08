// plugin.json: the files it names exist and may be served, it declares what core's four builtin entries declared (the
// same labels, orders, paths, settings and defaults), and the loader of a core checkout accepts it.
import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { core, corePath, hasCore, hasCoreTree, manifest, read, root } from './helpers.ts';

const UI_FILE = /^[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(mjs|js|wasm|json|png|webp|jpg|svg|css)$/;
const files = (): string[] => [
  ...manifest.pages.flatMap((p: { mjs?: string; bundle?: string; css?: string }) => [p.mjs, p.bundle, p.css]).filter(Boolean),
  ...manifest.ui,
];

describe('plugin.json', () => {
  test('it is the plugin "views", with the four views and the shell paths', () => {
    expect(manifest.name).toBe('views');
    expect(manifest.depends).toEqual(['viz-data']);
    expect(manifest.hooks).toEqual(['nodeColor']);
    expect(manifest.pages.map((p: { path: string }) => p.path)).toEqual(['/map?view=map', '/map?view=planets', '/planets', '/map?view=map3d', '/map?view=graph3d']);
  });

  test('every file a page or ui[] names exists, is a servable name, and is listed once', () => {
    for (const f of files()) {
      expect([f, UI_FILE.test(f), existsSync(join(root, f))]).toEqual([f, true, true]);
    }
    expect(manifest.ui).toEqual(['views-three.mjs']);
  });

  test('the two React views are bundles with a stylesheet, the two scenes are plain modules', () => {
    const by = Object.fromEntries(manifest.pages.map((p: { path: string }) => [p.path, p]));
    expect(by['/map?view=map']).toMatchObject({ bundle: 'map.page.mjs', css: 'map.page.css' });
    expect({ ...by['/map?view=planets'], path: '' }).toEqual({ ...by['/planets'], path: '' });
    expect(by['/map?view=map3d']).toEqual({ path: '/map?view=map3d', mjs: 'map3d.mjs' });
    expect(by['/map?view=graph3d']).toEqual({ path: '/map?view=graph3d', mjs: 'graph3d.mjs' });
  });

  test('the nav ids are the old ids with the plugin name swapped (views:/map, views:/map?view=planets, ...)', () => {
    const ids = manifest.menu.map((m: { path: string }) => `${manifest.name}:${m.path}`);
    expect(ids).toEqual(['views:/map', 'views:/map?view=planets', 'views:/map?view=map3d', 'views:/map?view=graph3d']);
  });

  test('every setting has a default and a type the catalog can draw', () => {
    for (const [key, field] of Object.entries(manifest.configSchema.properties) as Array<[string, { type: string; default: unknown }]>) {
      expect([key, ['number', 'boolean'].includes(field.type), field.default !== undefined]).toEqual([key, true, true]);
    }
  });
});

const run = hasCore ? describe : describe.skip;
run('against core at the commit the views were ported from', () => {
  test('menu entries equal core builtin: label, path, also, order', async () => {
    const { BUILTIN_PLUGINS } = await import(corePath('src/catalog/builtin.ts'));
    const menu = (BUILTIN_PLUGINS as Array<{ name: string; menu?: unknown[] }>).filter((p) => ['map', 'planets', 'map3d', 'graph3d'].includes(p.name)).flatMap((p) => p.menu ?? []);
    const mine = manifest.menu.map(({ section, label, path, also, order }: Record<string, unknown>) => ({ section, label, path, ...(also ? { also } : {}), order }));
    expect(mine).toEqual(menu as never);
  });

  test('settings: map3d and graph3d keep their ranges and defaults (the keys gain a view prefix: both had "spin")', async () => {
    const { BUILTIN_PLUGINS } = await import(corePath('src/catalog/builtin.ts'));
    const cfg = (name: string) => (BUILTIN_PLUGINS as Array<{ name: string; config?: Record<string, { default: number; minimum: number; maximum: number; description: string }> }>).find((p) => p.name === name)!.config!;
    const props = manifest.configSchema.properties;
    for (const [view, plugin] of [['map3d', 'map3d'], ['graph3d', 'graph3d']] as const) {
      for (const [key, field] of Object.entries(cfg(plugin))) {
        const mine = props[`${view}${key[0].toUpperCase()}${key.slice(1)}`];
        expect([view, key, mine.default, mine.minimum, mine.maximum]).toEqual([view, key, field.default, field.minimum, field.maximum]);
      }
    }
  });

  // The loader is core as it is now (the checkout), not the old commit: it is the code that reads this manifest today.
  test.skipIf(!hasCoreTree)("core's loader reads it: readInstalled gives the pages, hooks, depends and ui it declares", async () => {
    const { readInstalled } = await import(join(core, 'src/catalog/installed.ts'));
    const got = readInstalled(root);
    expect(got).not.toBeNull();
    expect(got.def.name).toBe('views');
    expect(got.def.depends).toEqual(['viz-data']);
    expect(got.def.hooks).toEqual(['nodeColor']);
    expect(got.def.ui).toEqual(['views-three.mjs']);
    expect(got.def.pages.map((p: { path: string }) => p.path)).toEqual(manifest.pages.map((p: { path: string }) => p.path));
    expect(got.def.pages.filter((p: { bundle?: string }) => p.bundle).length).toBe(3);
    expect(Object.keys(got.def.config).length).toBe(Object.keys(manifest.configSchema.properties).length);
    expect(got.def.menu.length).toBe(4);
  });
});

test('index.ts has the entry the manifest names', () => {
  expect(manifest.entry).toBe('./index.ts');
  expect(read('index.ts')).toContain('export default');
});
