// Lists every painted book's pages, from the pictures in assets/books/<story id>/,
// in src/reader/paintedPages.ts. Never edit that file by hand. To give a book
// painted pages: save one square 1200px WebP per page as
// assets/books/<story id>/page-01.webp onward, then run
//   node scripts/painted-pages.mjs && yarn prettier --write src/reader/paintedPages.ts
// Then mark its fire, water, vapor and shiny things: scripts/moving/README.md.
// The first page becomes the book's cover, so this also removes its drawn one.
import { readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { importName, listCovers } from './covers/list.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Skip stray files, such as the .DS_Store that macOS adds to folders.
const books = readdirSync(join(root, 'assets/books'))
  .filter((name) => !name.includes('.'))
  .sort();
const pages = books.flatMap((id) =>
  readdirSync(join(root, 'assets/books', id))
    .filter((name) => name.endsWith('.webp'))
    .sort()
    .map((file) => {
      const page = file.replace('.webp', '');
      return { id, name: importName(`${id}-${page}`), path: `@/assets/books/${id}/${file}` };
    }),
);

const lines = [
  '// Made by scripts/painted-pages.mjs; do not edit.',
  ...pages.map(({ name, path }) => `import ${name} from '${path}';`),
  '',
  "/** Each painted book's pictures in page order, by story id; the first is its cover. */",
  'export const paintedPages: ReadonlyMap<string, readonly number[]> = new Map([',
  ...books.map((id) => {
    const names = pages.filter((page) => page.id === id).map((page) => page.name);
    return `  ['${id}', [${names.join(', ')}]],`;
  }),
  ']);',
  '',
];
writeFileSync(join(root, 'src/reader/paintedPages.ts'), lines.join('\n'));
for (const id of books) rmSync(join(root, 'assets/covers', `${id}.webp`), { force: true });
listCovers(root);
console.log(`${books.length} painted books listed`);
