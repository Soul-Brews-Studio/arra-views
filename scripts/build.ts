/**
 * Builds the two React views into this folder: map.page.mjs and planets.page.mjs (ESM bundles, React, the router and
 * `@arra/ui` left external for the Studio to lend: docs/design/plugin-sdk.md), their stylesheets, and the chunk they
 * share (three.js). `bun scripts/build.ts` writes into the repo root, `bun scripts/build.ts <dir>` into <dir>.
 * The built files are committed: an installed plugin has no build step.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildCss } from './css';

const root = resolve(import.meta.dir, '..');
/** Left to the host: the import map hands each the Studio's own copy (frontend/src/plugins/host-modules.ts). */
export const EXTERNAL = ['react', 'react-dom/client', 'react/jsx-runtime', 'react-router-dom', '@arra/ui'];
/** The name of the chunk both pages import (three.js); the plugin.json `ui` list names it. */
export const SHARED_CHUNK = 'views-three.mjs';

export interface BuildResult { files: Record<string, string | Uint8Array> }

export async function build(): Promise<BuildResult> {
  const out = await Bun.build({
    entrypoints: [join(root, 'src/map/index.tsx'), join(root, 'src/planets/index.tsx')],
    root: join(root, 'src'), target: 'browser', format: 'esm', external: EXTERNAL, minify: true, splitting: true,
    jsx: { runtime: 'automatic', development: false },
    naming: { entry: '[dir].page.[ext]', chunk: SHARED_CHUNK.replace('.mjs', '.[ext]'), asset: '[name].[ext]' },
  });
  if (!out.success) throw new Error(out.logs.map(String).join('\n'));
  const files: BuildResult['files'] = {};
  let kmCss = '';
  for (const o of out.outputs) {
    const name = o.path.split('/').pop()!;
    const text = await o.text();
    if (name.endsWith('.css')) kmCss += text;                // the knowledge-map-3d CSS module, goes to the planets page
    else files[name.replace(/\.js$/, '.mjs')] = text.replaceAll(/(["'])\.\/([\w-]+)\.js\1/g, '$1./$2.mjs$1');
  }
  files['map.page.css'] = await buildCss(root, ['src/map', 'src/shared']);
  files['planets.page.css'] = (await buildCss(root, ['src/planets', 'src/shared'])) + kmCss;
  return { files };
}

if (import.meta.main) {
  const dest = resolve(process.argv[2] ?? root);
  mkdirSync(dest, { recursive: true });
  const { files } = await build();
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dest, name), body);
  for (const [name, body] of Object.entries(files)) console.log(`${name.padEnd(20)} ${(body.length / 1024).toFixed(1)} kB`);
}
