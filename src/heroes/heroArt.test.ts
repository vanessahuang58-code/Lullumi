import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

import { describe, expect, it, jest } from '@jest/globals';

import { paintedPages } from '@/reader/paintedPages';

import { heroBooks } from './books';
import { HeroArt, heroPageSide } from './heroArt';
import { heroHair, heroHairColors, type HeroLookValues } from './look';

jest.mock('./books');

const look: HeroLookValues = { hair: 'long', hairColor: 4, skin: 0, glasses: true, outfit: 0 };

describe.each([...heroBooks.keys()])('the drawings of %s', (id) => {
  const load = async () => (await heroBooks.get(id)!()).default;

  it('cover every look on every painted page', async () => {
    const drawings = await load();
    const art = new HeroArt(id, drawings);
    expect(drawings.pages).toHaveLength(paintedPages.get(id)!.length);
    // `layers` throws when a drawing it needs is missing.
    for (const page of drawings.pages.keys())
      for (const outfit of [0, Math.max(0, art.outfits.length - 1)])
        for (const hair of heroHair)
          for (const hairColor of heroHairColors.keys())
            for (let skin = 0; skin < 6; skin++)
              for (const layer of art.layers(page, {
                hair,
                hairColor,
                skin,
                glasses: true,
                outfit,
              }))
                expect(layer.width).toBeGreaterThan(0);
  });

  it('look closely at squares inside a page', async () => {
    const art = new HeroArt(id, await load());
    for (const show of ['face', 'whole'] as const) {
      const { x, y, side } = art.view(show);
      expect(Math.min(x, y)).toBeGreaterThanOrEqual(0);
      expect(Math.max(x, y) + side).toBeLessThanOrEqual(1);
    }
  });
});

it('are listed with the fingerprints of their files', () => {
  const script = JSON.stringify(join(__dirname, '../../scripts/hero-pieces.mjs'));
  const program = `import { fingerprint, listPieces } from ${script};
    console.log(listPieces('.').filter(({ file, name }) => !name.includes(fingerprint(file))).length);`;
  const stale = execFileSync('node', ['--input-type=module', '-e', program], { encoding: 'utf8' });
  expect(stale.trim()).toBe('0');
});

describe('HeroArt', () => {
  const box = [0, 0, heroPageSide / 2, heroPageSide / 2];
  const page = { head: [0, 1, 0, heroPageSide], skin: box, near: box, back: { long: [box] } };
  const drawings = {
    views: { face: [1, 0, 0, 600], whole: [1, 0, 0, 1200] },
    glasses: box,
    hair: { long: box },
    pages: [page, {}],
    pieces: {
      'page-01': 'p',
      'page-02': 'q',
      'skin-01-0': 's',
      'back-01-0-long-blonde': 'b',
      glasses: 'g',
      'hair-long-blonde': 'h',
      'near-01': 'n',
    },
  };
  const art = new HeroArt('moon', drawings);

  it('stacks a page from back to front, with what is near over the hair', () => {
    const prints = art
      .layers(0, look)
      .map(({ source }) => /page-00\.(\w+)\.webp$/.exec(source)![1]);
    expect(prints).toEqual(['p', 's', 'b', 'g', 'h', 'n']);
  });

  it('shows a page without the child as it is', () => {
    expect(art.layers(1, look)).toHaveLength(1);
  });

  it('gives an arm or a leg alone on a page the child’s skin', () => {
    const pieces = { ...drawings.pieces, 'skin-02-3': 'leg' };
    const knee = new HeroArt('moon', { ...drawings, pieces, pages: [page, { skin: box }] });
    expect(knee.layers(1, { ...look, skin: 3 }).map(({ source }) => source)).toEqual([
      expect.stringContaining('.q.webp'),
      expect.stringContaining('.leg.webp'),
    ]);
  });

  it('shows looks on the cover, or on a page with the child if the cover has none', () => {
    const later = { ...drawings, views: { ...drawings.views, whole: [2, 0, 0, 1200] } };
    expect(art.showPage).toBe(0);
    expect(new HeroArt('moon', { ...later, pages: [{}, page] }).showPage).toBe(1);
  });

  it('leaves out hair and glasses the child doesn’t wear', () => {
    expect(art.layers(0, { ...look, hair: 'none', glasses: false })).toHaveLength(3);
  });

  it('turns and moves what is worn with the head', () => {
    // A quarter turn to the left about the corner, then down by a page.
    const worn = art.layers(0, look)[3]!;
    expect(worn).toMatchObject({ x: 0, y: 0.5, width: 0.5, height: 0.5, turn: -90 });
  });

  it('places glasses on eyes that have their own place', () => {
    const front = new HeroArt('moon', { ...drawings, pages: [{ ...page, eyes: [1, 0, 60, 0] }] });
    const [, , , glasses, hair] = front.layers(0, look);
    expect(glasses).toMatchObject({ x: 0.05, y: 0, width: 0.5 });
    expect(hair).toMatchObject({ x: 0, y: 0.5, turn: -90 });
  });

  it('shows a page’s own glasses where it has them', () => {
    const own = [0, 0, 60, heroPageSide];
    const pieces = { ...drawings.pieces, 'glasses-01': 'o' };
    const front = new HeroArt('moon', { ...drawings, pieces, pages: [{ ...page, glasses: own }] });
    const glasses = front.layers(0, look)[3]!;
    expect(glasses.source).toContain('.o.webp');
    expect(glasses.height).toBe(1);
  });

  it('mirrors only what is worn on a head that looks left', () => {
    const left = new HeroArt('moon', { ...drawings, pages: [{ ...page, mirrored: true }] });
    const [, skin, , worn] = left.layers(0, look);
    expect(skin).toMatchObject({ x: 0, mirrored: false });
    expect(worn).toMatchObject({ x: 0.5, y: 0.5, turn: 90, mirrored: true });
  });
});
