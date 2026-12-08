// Planets draws with knowledge-map-3d, and core runs it with a patch (patches/knowledge-map-3d@...patch, 849 lines: cluster
// labels, framing, performance). Without the patch the scene opens zoomed in on a nebula (found in the browser proof), so
// this repo carries the same patch and a test holds it equal to core's.
import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { coreList, coreText, hasCore, read, root } from './helpers.ts';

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

describe.skipIf(!hasCore)('against core at the commit the patch came from', () => {
  test('the patch file is core\'s, byte for byte, and core pins the same commit', () => {
    const name = coreList('patches').find((f) => f.startsWith('knowledge-map-3d@'))!;
    expect(coreText(`patches/${name}`)).toBe(read(`patches/${name}`));
    expect(JSON.parse(coreText('package.json')).patchedDependencies).toHaveProperty([KEY]);
  });
});
