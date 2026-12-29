import { describe, expect, it } from '@jest/globals';

import { startingLook, type LookValues } from './look';
import { colorWord, lookInWords } from './lookInWords';
import { accessories, clothColors, hairColors, kidLayers, kids, skinTones } from './options';

const every = (list: readonly unknown[]) => list.map((_, i) => i);

describe('a character in words', () => {
  it('says the hair, skin and clothes', () => {
    expect(lookInWords(startingLook('girl'))).toMatchInlineSnapshot(
      `"with light tan skin and long wavy brown hair, wearing a peach star blouse, dark blue wide jeans and cream star sneakers"`,
    );
    expect(lookInWords(startingLook('boy'))).toMatchInlineSnapshot(
      `"with light skin and short messy dark brown hair, wearing a black zip hoodie, black slacks and white sneakers"`,
    );
  });

  it('says the picked colors and patterns', () => {
    const look: LookValues = {
      ...startingLook('girl'),
      topColor: clothColors.findIndex(([name]) => name === 'Red'),
      top: 1,
      bottomColor: clothColors.findIndex(([name]) => name === 'Teal'),
      bottom: 9,
    };
    expect(lookInWords(look)).toContain(
      'a red star blouse with stars, teal wide jeans with a plaid',
    );
  });

  it('keeps a color its name says, until another is picked', () => {
    const boy = startingLook('boy');
    expect(lookInWords(boy)).toContain('white sneakers');
    const red = clothColors.findIndex(([name]) => name === 'Red');
    expect(lookInWords({ ...boy, shoeColor: red })).toMatch(/slacks and red sneakers$/);
    const gown = kidLayers.girl.outfits.findIndex(({ name }) => name === 'Pink princess gown');
    expect(lookInWords({ ...startingLook('girl'), outfit: gown, topColor: red, top: 1 })).toContain(
      'wearing a pink princess gown and ',
    );
  });

  it('puts a hat on, and leaves out what isn’t clothes', () => {
    const wear = (name: string) => ({
      ...startingLook('girl'),
      accessories: [accessories.findIndex((a) => a.name === name)],
    });
    expect(lookInWords(wear('Straw hat'))).toMatch(/ and a straw hat$/);
    expect(lookInWords(wear('Glasses'))).not.toMatch(/glasses/i);
  });

  it('never says girl or boy, the face, the eyes, the height or the friend', () => {
    for (const kid of kids) {
      const look = startingLook(kid);
      const others = { eye: 5, freckles: 3, smile: 2, faceShape: 2, height: 2, companion: 3 };
      expect(lookInWords({ ...look, ...others })).toBe(lookInWords(look));
      expect(lookInWords(look)).not.toMatch(/\b(girl|boy)\b/i);
    }
  });

  it('gives shop shoes their own colors, whatever color the pair before had', () => {
    for (const kid of kids) {
      const { shoeStyles } = kidLayers[kid];
      const sold = every(shoeStyles).filter((shoeStyle) => shoeStyles[shoeStyle]!.sold);
      expect(sold.length).toBeGreaterThan(0);
      for (const shoeStyle of sold) {
        const look = { ...startingLook(kid), shoeStyle };
        expect(lookInWords({ ...look, shoeColor: 3, shoes: 2 })).toBe(lookInWords(look));
      }
    }
  });

  it('has short, plain words for every option', () => {
    for (const kid of kids) {
      const start = startingLook(kid);
      const { hair, outfits, bottoms, shoeStyles } = kidLayers[kid];
      const looks: LookValues[] = [
        ...every(skinTones).map((skin) => ({ ...start, skin })),
        ...every(hairColors).map((hairColor) => ({ ...start, hairColor })),
        ...every(hair).map((hairStyle) => ({ ...start, hairStyle })),
        ...every(outfits).map((outfit) => ({ ...start, outfit })),
        ...every(bottoms).map((pants) => ({ ...start, pants })),
        ...every(shoeStyles).map((shoeStyle) => ({ ...start, shoeStyle })),
        ...every(accessories).map((a) => ({ ...start, accessories: [a] })),
      ];
      for (const look of looks) {
        const words = lookInWords(look);
        expect(words).toMatch(/^with [a-z ]+ skin and [\w ,'-]+, wearing [\w ,'-]+$/);
        // No list missed this option: a fallback or an empty pick would show.
        expect(words).not.toMatch(/undefined|NaN|# | style\b/);
        expect(words.length).toBeLessThan(260);
      }
    }
  });

  it('calls a color by its nearest plain name', () => {
    expect(colorWord('#2C3A7A')).toBe('dark blue');
    expect(colorWord('#D8474A')).toBe('red');
    expect(colorWord('#2A2633')).toBe('black');
  });
});
