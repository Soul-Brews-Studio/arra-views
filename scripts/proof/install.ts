/**
 * Installs the plugin for a browser proof on a throwaway arra: `bun scripts/proof/install.ts <pluginsDir>` copies the
 * files a plugin folder serves into <pluginsDir>/views and moves every page to /views-proof/<id>, a path core's Studio
 * has no page for. Before phase B core's Memory shell still owns /map?view=map|planets|map3d|graph3d and /planets, so
 * the plugin's own pages are only reachable at paths of their own (docs/design/plugin-sdk.md, "its own path").
 * Menu tabs point at the same proof paths, so the page tabs work.
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dir, '../..');
const dest = join(resolve(process.argv[2] ?? '.'), 'views');
mkdirSync(dest, { recursive: true });
const manifest = JSON.parse(readFileSync(join(root, 'plugin.json'), 'utf8'));

const proof: Record<string, string> = {
  '/map?view=map': '/views-proof/map', '/map?view=planets': '/views-proof/planets', '/planets': '/views-proof/planets-alias',
  '/map?view=map3d': '/views-proof/map3d', '/map?view=graph3d': '/views-proof/graph3d', '/map': '/views-proof/map',
};
const move = (p: string) => proof[p] ?? p;
if (process.argv.includes('--proof-paths')) {
  manifest.pages = manifest.pages.map((page: { path: string }) => ({ ...page, path: move(page.path) }));
  manifest.menu = manifest.menu.map((item: { path: string; also?: string[] }) => ({ ...item, path: move(item.path), also: undefined }));
}

const files = [...manifest.pages.flatMap((p: { mjs?: string; bundle?: string; css?: string }) => [p.mjs, p.bundle, p.css]), ...manifest.ui, 'index.ts'];
for (const f of new Set(files.filter(Boolean) as string[])) copyFileSync(join(root, f), join(dest, f));
writeFileSync(join(dest, 'plugin.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`installed ${dest}`);
