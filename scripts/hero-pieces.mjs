// The pictures that draw a visitor's own child into a book (assets/heroes/), and
// the names they are stored under on Cloudflare: src/heroes/heroArt.ts asks for
// them there. scripts/heroes/README.md says how a book gets them.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Every piece of every book: its file, and its name in the bucket. */
export function listPieces(root) {
  const folder = join(root, 'src/heroes/books');
  return readdirSync(folder)
    .filter((name) => name.endsWith('.json'))
    .flatMap((name) => {
      const id = name.replace('.json', '');
      const { pieces } = JSON.parse(readFileSync(join(folder, name), 'utf8'));
      return Object.entries(pieces).map(([piece, print]) => ({
        file: join(root, 'assets/heroes', id, `${piece}.webp`),
        // The publisher takes pictures under a page's name only; the fingerprint tells them apart.
        name: `books/${id}-hero/page-00.${print}.webp`,
      }));
    });
}

/** A picture's fingerprint, as the book's list should have it. */
export const fingerprint = (file) =>
  createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 10);
