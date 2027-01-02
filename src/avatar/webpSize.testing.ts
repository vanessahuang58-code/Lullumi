import { readFileSync } from 'node:fs';

/** For tests: the size in a WebP file's extended header, which every cut-out piece has. */
export function webpSize(file: string) {
  const bytes = readFileSync(file);
  if (bytes.toString('latin1', 12, 16) !== 'VP8X') throw new Error(`${file} has no VP8X header`);
  return { width: bytes.readUIntLE(24, 3) + 1, height: bytes.readUIntLE(27, 3) + 1 };
}
