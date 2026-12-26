import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { afterEach, beforeEach, describe, expect, it } from '@jest/globals';

const script = join(__dirname, 'share-assets.mjs');
const preview = 'pr-preview/pr-1';

let site: string;
const write = (path: string, text: string) => {
  mkdirSync(dirname(join(site, path)), { recursive: true });
  writeFileSync(join(site, path), text);
};
const read = (path: string) => readFileSync(join(site, path), 'utf8');
const has = (path: string) => existsSync(join(site, path));
const git = (...args: string[]) =>
  execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: site });
const share = () => execFileSync(process.execPath, [script, '/Site', preview], { cwd: site });

describe('share-assets', () => {
  beforeEach(() => {
    site = mkdtempSync(join(tmpdir(), 'share-assets-'));
    git('init', '-q');
    write('assets/fox [1].aa.png', 'fox');
    write('assets/moon.bb.png', 'live moon');
    write(`${preview}/assets/fox [1].aa.png`, 'fox');
    write(`${preview}/assets/moon.bb.png`, 'other moon');
    write(`${preview}/assets/star.cc.png`, 'star');
    write(
      `${preview}/app.js`,
      ['fox%20[1].aa', 'moon.bb', 'star.cc']
        .map((name) => `"/Site/${preview}/assets/${name}.png"`)
        .join(),
    );
  });
  afterEach(() => rmSync(site, { recursive: true, force: true }));

  it('drops only the files the live site has too, and points at the live ones', () => {
    share();
    expect(has(`${preview}/assets/fox [1].aa.png`)).toBe(false);
    expect(has(`${preview}/assets/moon.bb.png`)).toBe(true);
    expect(has(`${preview}/assets/star.cc.png`)).toBe(true);
    expect(read(`${preview}/app.js`)).toBe(
      `"/Site/assets/fox%20[1].aa.png","/Site/${preview}/assets/moon.bb.png","/Site/${preview}/assets/star.cc.png"`,
    );
  });

  it('shares story scripts too, and brings back one that left the live site', () => {
    write('_expo/static/js/web/cinderella-aa.js', 'story');
    write(`${preview}/_expo/static/js/web/cinderella-aa.js`, 'story');
    write(
      `${preview}/_expo/static/js/web/index-bb.js`,
      `"/Site/${preview}/_expo/static/js/web/cinderella-aa.js"`,
    );
    write(
      `${preview}/index.html`,
      `<script src="/Site/${preview}/_expo/static/js/web/index-bb.js"></script>`,
    );
    share();
    expect(has(`${preview}/_expo/static/js/web/cinderella-aa.js`)).toBe(false);
    expect(read(`${preview}/_expo/static/js/web/index-bb.js`)).toBe(
      '"/Site/_expo/static/js/web/cinderella-aa.js"',
    );
    expect(read(`${preview}/index.html`)).toContain(`/Site/${preview}/_expo/`);

    git('add', '-A');
    git('commit', '-q', '-m', 'Publish');
    rmSync(join(site, '_expo'), { recursive: true });
    share();
    expect(read('_expo/static/js/web/cinderella-aa.js')).toBe('story');
  });

  it('keeps a file that left the live site only while a preview uses it', () => {
    share();
    git('add', '-A');
    git('commit', '-q', '-m', 'Publish');
    rmSync(join(site, 'assets'), { recursive: true });
    share();
    expect(read('assets/fox [1].aa.png')).toBe('fox');
    expect(has('assets/moon.bb.png')).toBe(false);
  });
});
