// The data calls the views make: the same endpoints and parameters as core's frontend/src/api/oracle.ts, through the
// host (host.data shares one fetch per 60 s; host.fetchJson follows ?host=). A recording stand-in host.
import { afterEach, describe, expect, test } from 'bun:test';
import { createApi } from '../src/shared/api.ts';
import type { ViewsHost } from '../src/shared/host.ts';
import { coreText, hasCore } from './helpers.ts';

function recorder(answer: (path: string) => unknown = () => ({ documents: [{ id: 'a' }], total: 1 })) {
  const calls: string[] = [];
  const host: ViewsHost = {
    plugin: 'views',
    api: (path) => `https://box.example${path}`,
    fetchJson: async <T,>(path: string) => { calls.push(`fetchJson ${path}`); return answer(path) as T; },
    data: async <T,>(name: string, params?: Record<string, string>) => { calls.push(`data ${name}${params ? `?${new URLSearchParams(params)}` : ''}`); return answer(name) as T; },
    navigate: () => {},
  };
  return { host, calls };
}
afterEach(() => { delete (globalThis as { localStorage?: unknown }).localStorage; });
const space = (value: string | null) => { (globalThis as { localStorage?: unknown }).localStorage = { getItem: (key: string) => (key === 'arra-space' ? value : null) }; };
const storage = (entries: Record<string, string>) => { (globalThis as { localStorage?: unknown }).localStorage = { getItem: (key: string) => entries[key] ?? null }; };

describe('createApi', () => {
  test('getMap3d asks the shared map3d dataset, with the model when there is one', async () => {
    const { host, calls } = recorder();
    const api = createApi(host);
    await api.getMap3d();
    await api.getMap3d('bge-m3');
    expect(calls).toEqual(['data map3d', 'data map3d?model=bge-m3']);
  });

  test('getMap3d throws on an answer with no documents, so the caller falls back to /api/map (core did the same)', async () => {
    const api = createApi(recorder(() => ({ documents: [], total: 0 })).host);
    await expect(api.getMap3d('bge-m3')).rejects.toThrow('empty map3d');
    await expect(createApi(recorder(() => null).host).getMap3d()).rejects.toThrow();
  });

  test('getMap, getOracles and getStats go to /api/map, /api/oracles and /api/stats', async () => {
    const { host, calls } = recorder();
    const api = createApi(host);
    await api.getMap(); await api.getOracles(); await api.getStats();
    expect(calls).toEqual(['fetchJson /api/map', 'data oracles', 'data stats']);
  });

  test('a chosen space scopes stats and search with ?space= and "all" adds nothing', async () => {
    const a = recorder();
    space('hub:white');
    await createApi(a.host).getStats();
    await createApi(a.host).search('x');
    space('all');
    await createApi(a.host).getStats();
    await createApi(a.host).search('x');
    expect(a.calls).toEqual([
      'data stats?space=hub%3Awhite',
      'fetchJson /api/search?q=x&type=all&limit=20&mode=hybrid&space=hub%3Awhite',
      'data stats',
      'fetchJson /api/search?q=x&type=all&limit=20&mode=hybrid',
    ]);
  });

  test('a Studio that keeps a space per server: the space of the server it talks to, never the plain name or another server', async () => {
    const plain = { 'arra-space': 'hub:plain', 'arra-space@https://other.example': 'hub:other' };
    for (const [entries, want] of [
      [{ ...plain, 'arra-server-keys': 'done', 'arra-space@https://box.example': 'hub:box' }, 'data stats?space=hub%3Abox'],
      [{ ...plain, 'arra-server-keys': 'done' }, 'data stats'],
      [{ ...plain, 'arra-server-keys': 'closing' }, 'data stats'],
      [plain, 'data stats?space=hub%3Aplain'],
    ] as const) {
      storage(entries);
      const { host, calls } = recorder();
      await createApi(host).getStats();
      expect(calls).toEqual([want]);
    }
  });

  test('search passes the type, limit, mode and model as core did (the Map asks for 50 hybrid)', async () => {
    const { host, calls } = recorder();
    await createApi(host).search('rare literal', 'all', 50, 'hybrid', 'bge-m3');
    expect(calls).toEqual(['fetchJson /api/search?q=rare+literal&type=all&limit=50&mode=hybrid&model=bge-m3']);
  });
});

const run = hasCore ? describe : describe.skip;
run('against core api/oracle.ts', () => {
  test('core calls the same endpoints', () => {
    const oracle = coreText('frontend/src/api/oracle.ts');
    for (const piece of ['${API_BASE}/map`', '${API_BASE}/map3d${params}`', '${API_BASE}/stats${space}`', '${API_BASE}/search?${qs}`', "params.set('space'", "params.set('model'"]) {
      expect([piece, oracle.includes(piece)]).toEqual([piece, true]);
    }
    expect(coreText('frontend/src/api/oracles.ts')).toContain('${API_BASE}/oracles`');
    expect(coreText('frontend/shared-ui/src/space.ts')).toContain("const KEY = 'arra-space'");
  });
});
