// Lists every retold fable in src/stories/fables/index.ts. Run it after adding
// or renaming a fable: node scripts/fables-index.mjs
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '../src/stories/fables');
const ids = readdirSync(dir)
  .filter((f) => f.endsWith('.ts') && f !== 'index.ts' && !f.endsWith('.test.ts'))
  .map((f) => f.slice(0, -3))
  .sort();
const name = (id) => 'f' + id.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
writeFileSync(
  join(dir, 'index.ts'),
  `// Made by scripts/fables-index.mjs. Do not edit by hand.
import type { StarterStory } from '../starter/types';

${ids.map((id) => `import ${name(id)} from './${id}';`).join('\n')}

/** Aesop's fables, retold with new characters, in the order of their ids. */
export const fableStories: readonly StarterStory[] = [
${ids.map((id) => `  ${name(id)},`).join('\n')}
];
`,
);
console.log(`${ids.length} fables listed`);
