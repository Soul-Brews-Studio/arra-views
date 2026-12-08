// map3d.mjs and graph3d.mjs against the real three.js (no WebGL: a scene graph is plain objects, so mount, tick and
// dispose run for real) and a stand-in for the page's `api` and fetch. The same module in core's frontend/public/plugins
// is mounted beside it with the same documents, and the geometry must match number for number.
import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import * as THREE from 'three';
import { corePath, hasCore, root } from './helpers.ts';

type Instance = { tick?: () => void; dispose?: () => void };
type Mod = { default: { name: string; hookPoints?: string[]; mount(ctx: Record<string, unknown>): Instance } };
const load = (file: string) => import(file) as Promise<Mod>;

const DOCS = Array.from({ length: 40 }, (_, i) => ({ id: `d${i}`, type: ['principle', 'learning', 'retro', 'other'][i % 4], x: (i % 7) / 10 - 0.3, y: (i % 5) / 10 - 0.2, z: (i % 3) / 10 - 0.1, concepts: [`c${i % 6}`] }));
const NODES = DOCS.map(({ id, type, concepts }) => ({ id, type, concepts }));

const realFetch = globalThis.fetch;
const realRandom = Math.random;
let asked: string[] = [];
let titles: string[] = [];
beforeEach(() => {
  asked = [];
  titles = [];
  let seed = 12345;   // a fixed sequence, so the two copies of a module draw the same jitter
  Math.random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  globalThis.fetch = (async (url: string) => {
    asked.push(String(url));
    const body = String(url).includes('/api/graph') ? { nodes: NODES } : { documents: DOCS };
    return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
  }) as unknown as typeof fetch;
});
afterEach(() => { globalThis.fetch = realFetch; Math.random = realRandom; });

function ctx(options: Record<string, unknown>, hooks: Record<string, unknown> = {}) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 2000);
  return { scene, camera, THREE, options, hooks, host: { title: (t: { title: string }) => titles.push(t.title) }, api: (p: string) => `https://remote.example${p}` };
}
const settle = () => new Promise((r) => setTimeout(r, 10));
const points = (scene: THREE.Scene) => scene.children.find((c) => (c as THREE.Points).isPoints) as THREE.Points;
const attr = (p: THREE.Points, name: string) => Array.from((p.geometry.getAttribute(name) as THREE.BufferAttribute).array);

describe('map3d.mjs', () => {
  test('it fetches through ctx.api (the connected server), with the limit setting', async () => {
    const mod = (await load(join(root, 'map3d.mjs'))).default;
    mod.mount(ctx({ map3dLimit: 1234.4 }));
    await settle();
    expect(asked).toEqual(['https://remote.example/api/map3d?limit=1234']);
  });

  test('the documents become points scaled by map3dSpread; the old key "spread" no longer does anything', async () => {
    const mod = (await load(join(root, 'map3d.mjs'))).default;
    const c = ctx({ map3dSpread: 10, spread: 99 });
    mod.mount(c);
    await settle();
    const pos = attr(points(c.scene), 'position');
    expect(pos.length).toBe(DOCS.length * 3);
    expect(pos[3]).toBeCloseTo(DOCS[1].x * 10, 5);
    expect(pos[5]).toBeCloseTo(DOCS[1].z * 10, 5);
  });

  test('colours: the type colour, a hook wins, an unknown type is slate; tick turns by map3dSpin; dispose empties the scene', async () => {
    const mod = (await load(join(root, 'map3d.mjs'))).default;
    expect(mod.hookPoints).toEqual(['nodeColor']);
    const c = ctx({ map3dSpin: 0.5 }, { nodeColor: (d: { id: string }) => (d.id === 'd1' ? 0x00ff00 : undefined) });
    const view = mod.mount(c);
    await settle();
    const col = attr(points(c.scene), 'color');
    const hex = (i: number) => new THREE.Color(col[i * 3], col[i * 3 + 1], col[i * 3 + 2]).getHex();
    expect(hex(0)).toBe(0x7c3aed);   // principle
    expect(hex(1)).toBe(0x00ff00);   // the hook
    expect(hex(3)).toBe(0x64748b);   // "other"
    view.tick!();
    expect(points(c.scene).rotation.y).toBeCloseTo(0.5, 6);
    view.dispose!();
    expect(c.scene.children.length).toBe(0);
  });

  test('an empty or failed answer keeps the 100 fallback points', async () => {
    globalThis.fetch = (async () => new Response('{}', { status: 500 })) as unknown as typeof fetch;
    const mod = (await load(join(root, 'map3d.mjs'))).default;
    const c = ctx({});
    mod.mount(c);
    await settle();
    expect(attr(points(c.scene), 'position').length).toBe(300);
  });
});

describe('the title row', () => {
  test('each scene names itself, because the plugin\'s first menu label ("Map") would otherwise title all four', async () => {
    for (const [file, title] of [['map3d.mjs', 'Map 3D'], ['graph3d.mjs', 'Graph 3D']]) {
      titles = [];
      (await load(join(root, file))).default.mount(ctx({}));
      expect([file, titles]).toEqual([file, [title]]);
    }
  });

  test('a host without title() (the canvas page) still mounts', async () => {
    const c = { ...ctx({}), host: undefined };
    expect((await load(join(root, 'map3d.mjs'))).default.mount(c)).toBeDefined();
  });
});

describe('graph3d.mjs', () => {
  test('it fetches /api/graph through ctx.api and groups nodes on a sphere of graph3dRadius', async () => {
    const mod = (await load(join(root, 'graph3d.mjs'))).default;
    const c = ctx({ graph3dRadius: 20, graph3dSpin: 0.25 });
    const view = mod.mount(c);
    await settle();
    expect(asked).toEqual(['https://remote.example/api/graph']);
    const pos = attr(points(c.scene), 'position');
    expect(pos.length).toBe(NODES.length * 3);
    for (let i = 0; i < NODES.length; i++) expect(Math.hypot(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])).toBeGreaterThan(18);
    view.tick!();
    expect(points(c.scene).rotation.y).toBeCloseTo(0.25, 6);
    view.dispose!();
    expect(c.scene.children.length).toBe(0);
  });

  test('the old keys "radius" and "spin" are ignored: the defaults (5 and 0.0015) apply', async () => {
    const mod = (await load(join(root, 'graph3d.mjs'))).default;
    const c = ctx({ radius: 30, spin: 1 });
    const view = mod.mount(c);
    await settle();
    view.tick!();
    expect(points(c.scene).rotation.y).toBeCloseTo(0.0015, 6);
    const pos = attr(points(c.scene), 'position');
    expect(Math.hypot(pos[0], pos[1], pos[2])).toBeLessThan(8);
  });
});

const run = hasCore ? describe : describe.skip;
run('against core frontend/public/plugins at the commit they were ported from', () => {
  const settings = {
    map3d: [{ spread: 6, limit: 900, spin: 0.01 }, { map3dSpread: 6, map3dLimit: 900, map3dSpin: 0.01 }],
    graph3d: [{ radius: 9, spin: 0.02 }, { graph3dRadius: 9, graph3dSpin: 0.02 }],
  } as const;
  for (const name of ['map3d', 'graph3d'] as const) {
    test(`${name}: the same documents give the same positions and colours as core's module`, async () => {
      const mine = (await load(join(root, `${name}.mjs`))).default;
      const theirs = (await load(corePath(`frontend/public/plugins/${name}.mjs`))).default;
      const run1 = async (mod: typeof mine, options: Record<string, unknown>) => {
        let seed = 777;
        Math.random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
        const c = ctx(options);
        const view = mod.mount(c);
        await settle();
        const p = points(c.scene);
        const out = { position: attr(p, 'position'), color: attr(p, 'color'), spin: (view.tick!(), p.rotation.y), camera: c.camera.position.z };
        view.dispose!();
        return out;
      };
      const globalFetch = globalThis.fetch;
      globalThis.fetch = (async (url: string) => globalFetch(String(url).replace('https://remote.example', 'http://local'))) as typeof fetch;
      const [coreOptions, myOptions] = settings[name];
      expect(await run1(mine, myOptions)).toEqual(await run1(theirs, coreOptions));
      expect(theirs.hookPoints).toEqual(mine.hookPoints);
    });
  }
});
