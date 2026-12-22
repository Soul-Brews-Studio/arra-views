import type { ViewsHost } from './host';

/**
 * The chosen space: "all", "self" or "hub:<name>". Search and stats pass it as `?space=`. `@arra/ui` does not lend it, so
 * the views read Studio's own entry: `arra-space@<address of the server Studio talks to>` once Studio has put its storage
 * in order (`arra-server-keys`), else `arra-space`, the name of the versions before that.
 */
const KEY = 'arra-space';
const STATE = 'arra-server-keys';

export function getSpace(host: Pick<ViewsHost, 'api'>): string {
  try {
    const state = localStorage.getItem(STATE);
    if (state === null) return localStorage.getItem(KEY) || 'all';
    if (state !== 'done') return 'all'; // Studio sends no space either until it is
    return localStorage.getItem(`${KEY}@${new URL(host.api('/api/stats'), globalThis.location?.href).origin}`) || 'all';
  } catch { return 'all'; }
}
