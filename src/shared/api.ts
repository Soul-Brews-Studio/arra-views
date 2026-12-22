/**
 * The data calls the views make, on `host` instead of core's api/oracle.ts: getMap3d and the oracle and stats lists go
 * through `host.data` (one fetch shared by every plugin that asks within 60 s), the rest through `host.fetchJson`,
 * which also follows `?host=`. Same endpoints, same parameters, same fallbacks as core's Map and Planets.
 */
import type { ViewsHost } from './host';
import { getSpace } from './space';
import type { MapResponse, OraclesResponse, SearchResult, Stats } from './types';

export interface ViewsApi {
  getMap(): Promise<MapResponse>;
  /** Throws when the answer has no documents, so a caller falls back to getMap (core's getMap3d did the same). */
  getMap3d(model?: string): Promise<MapResponse>;
  getStats(): Promise<Stats>;
  getOracles(): Promise<OraclesResponse>;
  search(query: string, type?: string, limit?: number, mode?: 'hybrid' | 'fts' | 'vector', model?: string): Promise<SearchResult>;
}

export function createApi(host: ViewsHost): ViewsApi {
  return {
    getMap: () => host.fetchJson<MapResponse>('/api/map'),
    async getMap3d(model) {
      const data = await host.data<MapResponse>('map3d', model ? { model } : undefined);
      if (!data?.documents?.length) throw new Error('empty map3d');
      return data;
    },
    getStats() {
      const space = getSpace(host);
      return host.data<Stats>('stats', space !== 'all' ? { space } : undefined);
    },
    getOracles: () => host.data<OraclesResponse>('oracles'),
    search(query, type = 'all', limit = 20, mode = 'hybrid', model) {
      const params = new URLSearchParams({ q: query, type, limit: String(limit), mode });
      const space = getSpace(host);
      if (space !== 'all') params.set('space', space);
      if (model) params.set('model', model);
      return host.fetchJson<SearchResult>(`/api/search?${params}`);
    },
  };
}
