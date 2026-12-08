// The Map is a port of core's pages/Map.tsx split into modules: this holds the moved code to the original. The shader
// text and the helpers must be there verbatim; every other module keeps at least the share of lines listed (the rest
// is the glue that replaced the refs and the api calls). Skipped without a core checkout (ARRA_CORE).
import { describe, expect, test } from 'bun:test';
import { coreText, hasCore, keptShare, read } from './helpers.ts';

const run = hasCore ? describe : describe.skip;

/** Every string of 20+ characters in the source, whitespace collapsed: the shader chunks and class lists. In .tsx only
 *  className values count (an apostrophe in JSX text is not a quote). */
function literals(src: string, tsx = false): string[] {
  const re = tsx ? /className=(?:"([^"]{20,})"|\{`([^`]{20,})`\})/g : /`([^`]{20,})`|'((?:[^'\\\n]|\\.){20,})'/g;
  return [...src.matchAll(re)].map((m) => (m[1] ?? m[2]).replace(/\s+/g, ' ').trim());
}

run('the Map against core pages/Map.tsx', () => {
  const original = hasCore ? coreText('frontend/src/pages/Map.tsx') : '';
  const flat = original.replace(/\s+/g, ' ');

  test('every shader string of materials.ts is in core, byte for byte (whitespace aside)', () => {
    const lits = literals(read('src/map/materials.ts'));
    expect(lits.length).toBeGreaterThan(20);
    for (const lit of lits) expect(flat.includes(lit)).toBe(true);
  });

  test('every long string of the overlay and the panels is in core (class lists, labels, tooltips)', () => {
    for (const file of ['overlay.ts', 'MapPanel.tsx', 'MapControls.tsx', 'globes.ts', 'hover.ts']) {
      for (const lit of literals(read(`src/map/${file}`), file.endsWith('.tsx'))) expect([file, flat.includes(lit)]).toEqual([file, true]);
    }
  });

  // Moved wholesale: the only lines that are not in core are the ones that turned a closure into a function (a
  // signature, a parameter, an interface field). Any other edit to these four files fails here.
  const glue: Record<string, string[]> = {
    'constants.ts': [],
    'instances.ts': ['const matches = live.matchIds;', 'const visTypes = live.visibleTypes;', 'const projFilter = live.selectedProject;'],
    'materials.ts': [
      'docUniforms: DocUniforms[];', 'pointsMaterials: THREE.ShaderMaterial[];', 'makeInstancedDocMaterial(): THREE.MeshStandardMaterial;',
      'makeDocPointsMaterial(): THREE.ShaderMaterial;', 'return { docUniforms, pointsMaterials, makeInstancedDocMaterial, makeDocPointsMaterial };',
    ],
    'globes.ts': [
      'globeMeshes: THREE.LineSegments[];', 'globeInstanced: GlobeInstanced[];', 'nodes: GlobeNode[];', 'scene: THREE.Scene,', 'globes: GlobeData[],',
      'renderMode: RenderMode,', 'materials: DocMaterials,', 'nodeGeometry: THREE.BufferGeometry,', 'instDummy: THREE.Object3D,', '): BuiltGlobes {',
      'const { makeInstancedDocMaterial, makeDocPointsMaterial } = materials;', 'const nodes: GlobeNode[] = [];', 'return { globeMeshes, globeInstanced, nodes };',
    ],
  };
  for (const [file, expected] of Object.entries(glue)) {
    test(`${file} differs from core only by its ${expected.length} glue lines`, () => {
      expect(keptShare(read(`src/map/${file}`), original).novel).toEqual(expected);
    });
  }

  const floors: Record<string, number> = { 'MapPanel.tsx': 0.8, 'overlay.ts': 0.8, 'hover.ts': 0.75 };
  for (const [file, floor] of Object.entries(floors)) {
    test(`${file} keeps at least ${Math.round(floor * 100)}% of its lines verbatim`, () => {
      const { share, novel } = keptShare(read(`src/map/${file}`), original);
      expect([file, share >= floor, novel.length > 40 ? novel.slice(0, 40) : novel]).toEqual([file, true, expect.anything()]);
    });
  }

  test('the helpers (tween, hash, age, title) are the original functions', () => {
    const consts = read('src/map/constants.ts');
    for (const name of ['cdsTween', 'xxhash', 'ageScale']) {
      const body = (src: string) => src.slice(src.indexOf(`function ${name}`), src.indexOf('\n}\n', src.indexOf(`function ${name}`))).replace(/\s+/g, ' ');
      expect(body(consts)).toBe(body(original));
    }
    expect(consts).toContain("return filename.replace(/\\.md$/, '').replace(/_/g, ' ');");
    expect(original).toContain("return filename.replace(/\\.md$/, '').replace(/_/g, ' ');");
  });
});
