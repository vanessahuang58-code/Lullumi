// Lists each style's own sample picture for the app (src/artStyles/sampleImages.ts). To add
// samples: check each against its style's recipe, save it as a 480px WebP named by the style's
// number (assets/style-samples/022.webp), then run
//   node scripts/art-match/style-samples.mjs
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const numbers = readdirSync(join(root, 'assets/style-samples'))
  .map((f) => /^(\d{3})\.webp$/.exec(f)?.[1])
  .filter(Boolean)
  .sort();
const imports = numbers.map((n) => `import sample${n} from '@/assets/style-samples/${n}.webp';`);
const lines = numbers.map((n) => `  ${Number(n)}: sample${n},`);
writeFileSync(
  join(root, 'src/artStyles/sampleImages.ts'),
  `// Made by scripts/art-match/style-samples.mjs. Do not edit by hand.
import type { ImageSourcePropType } from 'react-native';

${imports.join('\n')}

/** Each style's own sample picture, painted from its full recipe, by style number. */
export const sampleImages: Readonly<Record<number, ImageSourcePropType>> = {
${lines.join('\n')}
};
`,
);
console.log(`${numbers.length} style samples`);
