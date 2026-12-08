// Planets draws with knowledge-map-3d, and core runs it with a patch (patches/knowledge-map-3d@...patch, 849 lines: cluster
// labels, framing, performance). Without the patch the scene opens zoomed in on a nebula (found in the browser proof), so
// this repo carries the same patch and a test holds it equal to core's.
import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { core, hasCore, read, root } from './helpers.ts';

const pkg = JSON.parse(read('package.json'));
const KEY = 'knowledge-map-3d@github:Bombbaza/Multi-Planet-System-Knowledge-Map-3D#4dfd12d';

describe('the knowledge-map-3d patch', () => {
  test('package.json patches the pinned commit with a file that exists', () => {
    expect(Object.keys(pkg.patchedDependencies)).toEqual([KEY]);
    expect(existsSync(join(root, pkg.patchedDependencies[KEY]))).toBe(true);
  });

  test('the installed copy is patched (the cluster-label rule the patch adds is in it)', () => {
    expect(read('node_modules/knowledge-map-3d/src/KnowledgeMap.module.css')).toContain('no layout per frame');
  });

  test('the built planets page carries the patched CSS module', () => {
    expect(read('planets.page.css')).toContain('max-width:220px');
  });
});

describe.skipIf(!hasCore)('against core', () => {
  test('the patch file is core\'s, byte for byte, and core pins the same commit', () => {
    const name = readdirSync(join(core, 'patches')).find((f) => f.startsWith('knowledge-map-3d@'))!;
    expect(readFileSync(join(core, 'patches', name), 'utf8')).toBe(read(`patches/${name}`));
    expect(JSON.parse(readFileSync(join(core, 'package.json'), 'utf8')).patchedDependencies).toHaveProperty([KEY]);
  });
});
