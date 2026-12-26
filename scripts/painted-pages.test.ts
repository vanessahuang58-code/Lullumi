import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from '@jest/globals';

/** Lists the books of a made-up project with these page files and this list so far. */
function scan(files: Record<string, string>, listed: Record<string, string>): unknown {
  const root = mkdtempSync(join(tmpdir(), 'painted-'));
  mkdirSync(join(root, 'src/reader'), { recursive: true });
  writeFileSync(join(root, 'src/reader/paintedPages.json'), JSON.stringify(listed));
  for (const [name, content] of Object.entries(files)) {
    const file = join(root, 'assets/books', name);
    mkdirSync(join(file, '..'), { recursive: true });
    writeFileSync(file, content);
  }
  const code = `import { scanPainted } from ${JSON.stringify(join(__dirname, 'painted-pages.mjs'))};
    console.log(JSON.stringify(scanPainted(${JSON.stringify(root)})));`;
  return JSON.parse(
    execFileSync('node', ['--input-type=module', '-e', code], { encoding: 'utf8', stdio: 'pipe' }),
  );
}

describe('scanPainted', () => {
  it('gives a repainted page a new fingerprint and leaves the others', () => {
    const before = scan({ 'moon/page-01.webp': 'a', 'moon/page-02.webp': 'b' }, {});
    const after = scan({ 'moon/page-01.webp': 'a', 'moon/page-02.webp': 'c' }, {});
    expect(before).toEqual({ moon: ['ca978112ca', '3e23e81600'] });
    expect(after).toEqual({ moon: ['ca978112ca', '2e7d2c03a9'] });
  });

  it('keeps a listed book whose pictures are only stored', () => {
    expect(scan({ 'moon/page-01.webp': 'a' }, { fox: 'f1 f2' })).toEqual({
      fox: ['f1', 'f2'],
      moon: ['ca978112ca'],
    });
  });

  it('refuses a book with a missing page', () => {
    expect(() => scan({ 'moon/page-01.webp': 'a', 'moon/page-03.webp': 'b' }, {})).toThrow(
      'expected page-02.webp, found page-03.webp',
    );
  });
});
