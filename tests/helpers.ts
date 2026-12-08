import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const root = join(import.meta.dir, '..');
export const manifest = JSON.parse(readFileSync(join(root, 'plugin.json'), 'utf8'));
export const read = (rel: string) => readFileSync(join(root, rel), 'utf8');

/** A core checkout (ARRA_CORE=<arra-oracle-v3 worktree>, default: the sibling folder); tests that compare with core skip without one. */
export const core = process.env.ARRA_CORE ?? join(root, '../arra-oracle-v3');
export const hasCore = existsSync(join(core, 'frontend/src/pages/Map.tsx')) && existsSync(join(core, 'src/catalog/builtin.ts'));
export const coreText = (rel: string) => readFileSync(join(core, rel), 'utf8');

/** Lines of `text` that carry code: trimmed, not blank, comment, import or export lines. */
export function codeLines(text: string): string[] {
  return text.split('\n').map((l) => l.trim()).filter((l) => l.length > 12 && !/^(\/\/|\*|\/\*|import |export )/.test(l));
}

/** The share of `file`'s code lines that appear, trimmed, in `original` (what a port keeps verbatim). */
export function keptShare(file: string, original: string): { share: number; novel: string[] } {
  const have = new Set(original.split('\n').map((l) => l.trim()));
  const lines = codeLines(file);
  const novel = lines.filter((l) => !have.has(l));
  return { share: 1 - novel.length / lines.length, novel };
}
