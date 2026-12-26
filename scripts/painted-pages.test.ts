import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from '@jest/globals';

import { paintedPages } from '../src/reader/paintedPages';

/** Runs code with everything painted-pages.mjs exports, and returns what it gives. */
function run(code: string): unknown {
  const script = JSON.stringify(join(__dirname, 'painted-pages.mjs'));
  const program = `import * as pages from ${script}; console.log(JSON.stringify(${code}));`;
  return JSON.parse(
    execFileSync('node', ['--input-type=module', '-e', program], {
      encoding: 'utf8',
      stdio: 'pipe',
    }),
  );
}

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
  return run(`pages.scanPainted(${JSON.stringify(root)})`);
}

describe('scanPainted', () => {
  // A fingerprint is the start of the file's SHA-256, here of a single letter.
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

describe('storedName', () => {
  it('names each picture as the app asks for it', () => {
    const root = JSON.stringify(join(__dirname, '..'));
    const names = run(`Object.entries(pages.readPainted(${root})).flatMap(([id, prints]) =>
      prints.map((print, i) => pages.storedName(id, i + 1, print)))`);
    expect([...paintedPages.values()].flat()).toEqual(
      (names as string[]).map((name) => `https://pictures.lullumi.app/${name}`),
    );
  });
});
