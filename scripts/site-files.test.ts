import { describe, expect, it } from '@jest/globals';

import { bundles, md5, splitShared, splitVoice } from './site-files';

/** Splits a build given as names and contents, and gives the contents back as text. */
function split(build: Record<string, string>, base = '/pr-7') {
  const files = Object.entries(build).map(([name, body]) => ({ name, body: Buffer.from(body) }));
  const { own, shared } = splitShared(files, base);
  const read = (list: { name: string; body: Buffer }[]) =>
    Object.fromEntries(list.map(({ name, body }) => [name, body.toString()]));
  return { own: read(own), shared: read(shared) };
}

describe('splitShared', () => {
  it('shares files that code names in full, and points the code at them', () => {
    const { own, shared } = split({
      'index.html':
        '<script src="/pr-7/_expo/static/js/app-1.js"></script><a href="/pr-7/library">',
      '_expo/static/js/app-1.js':
        'load("/pr-7/_expo/static/js/story-2.js");show("/pr-7/assets/fox.3.png")',
      '_expo/static/js/story-2.js': 'story',
      'assets/fox.3.png': 'fox',
    });
    expect(shared).toEqual({ [`${md5('story')}.js`]: 'story', [`${md5('fox')}.png`]: 'fox' });
    expect(own).toEqual({
      'index.html':
        '<script src="/pr-7/_expo/static/js/app-1.js"></script><a href="/pr-7/library">',
      '_expo/static/js/app-1.js': `load("/shared/${md5('story')}.js");show("/shared/${md5('fox')}.png")`,
    });
  });

  it('keeps files whose address code may put together', () => {
    const build = {
      'app.js':
        'const base="/pr-7";fetch(`${base}/narration/${clip}.mp3`);show("/pr-7/assets/icon.png")',
      'narration/a.mp3': 'clip',
      'assets/icon.png': 'icon',
      'assets/icon@2x.png': 'large icon',
      'other.json': '"/pr-7/narration/a.mp3","/pr-70/assets/a.png"',
      'assets/a.png': 'unnamed',
    };
    expect(split(build)).toEqual({ own: build, shared: {} });
  });

  it('stores two files with the same contents once', () => {
    const { shared } = split({
      'app.js': '"/pr-7/assets/a.png","/pr-7/assets/b.png"',
      'assets/a.png': 'x',
      'assets/b.png': 'x',
    });
    expect(Object.keys(shared)).toEqual([`${md5('x')}.png`]);
  });
});

describe('splitVoice', () => {
  const split = (build: Record<string, string>) => {
    const files = Object.entries(build).map(([name, body]) => ({ name, body: Buffer.from(body) }));
    const { own, voice } = splitVoice(files);
    const read = (list: { name: string; body: Buffer }[]) =>
      Object.fromEntries(list.map(({ name, body }) => [name, body.toString()]));
    return { own: read(own), voice: read(voice) };
  };
  const newer = md5('newer');

  it('takes out the recordings a list names, and names them by their contents', () => {
    const { own, voice } = split({
      'narration/lines/0.json': `{"Hi!": ["00174091eca8", 0.02, "{name}", "${newer}"]}`,
      'narration/lines/1.json': '{"Hi again!": ["00174091eca8", "00212abfe210"]}',
      'narration/heart/00174091eca8.mp3': 'hi',
      'narration/heart/00212abfe210.mp3': 'again',
    });
    expect(voice).toEqual({ [`${md5('hi')}.mp3`]: 'hi', [`${md5('again')}.mp3`]: 'again' });
    expect(own).toEqual({
      'narration/lines/0.json': `{"Hi!": ["${md5('hi')}", 0.02, "{name}", "${newer}"]}`,
      'narration/lines/1.json': `{"Hi again!": ["${md5('hi')}", "${md5('again')}"]}`,
    });
  });

  it('leaves names, unlisted recordings and ids with no recording alone', () => {
    const build = {
      'narration/lines/0.json': '{"Hi!": ["aaaaaaaaaaaa"]}',
      'narration/heart/bbbbbbbbbbbb.mp3': 'unlisted',
      'narration/heart/names/0.json': '"bbbbbbbbbbbb"',
    };
    expect(split(build)).toEqual({ own: build, voice: {} });
  });
});

describe('bundles', () => {
  const files = (...sizes: number[]) =>
    sizes.map((size, i) => ({ name: `${i}`, body: Buffer.alloc(size) }));
  const packed = (list: ReturnType<typeof files>) =>
    bundles(list, 3, 10).map((body: Buffer) =>
      JSON.parse(body.toString().split('\n')[0]!).map(([name]: [string]) => name),
    );

  it('starts a new bundle when one holds enough files or bytes', () => {
    expect(packed([])).toEqual([]);
    expect(packed(files(1, 1, 1, 1))).toEqual([['0', '1', '2'], ['3']]);
    expect(packed(files(6, 4, 1, 50, 1))).toEqual([['0', '1'], ['2'], ['3'], ['4']]);
  });
});
