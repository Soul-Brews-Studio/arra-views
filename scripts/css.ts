/** The Tailwind half of the build: utilities for the classes found in the given source folders, minified. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile, optimize } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';

export async function buildCss(root: string, sources: string[]): Promise<string> {
  const input = readFileSync(join(root, 'src/views.css'), 'utf8');
  const compiler = await compile(input, { base: join(root, 'src'), onDependency: () => {} });
  const scanner = new Scanner({ sources: sources.map((dir) => ({ base: join(root, dir), pattern: '**/*', negated: false })) });
  const css = compiler.build(scanner.scan());
  return optimize(css, { minify: true }).code;
}
