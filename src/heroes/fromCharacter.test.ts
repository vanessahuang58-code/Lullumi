import { describe, expect, it } from '@jest/globals';

import { startingLook } from '@/avatar/look';
import { accessories, hairColors, kidLayers, skinTones, type Kid } from '@/avatar/options';

import { lookOfCharacter } from './fromCharacter';

const character = (kid: Kid, hair: string, color: string, skin: string, worn: string[] = []) => ({
  ...startingLook(kid),
  hairStyle: kidLayers[kid].hair.indexOf(hair),
  hairColor: hairColors.findIndex(([name]) => name === color),
  skin: skinTones.findIndex(([name]) => name === skin),
  accessories: worn.map((name) => accessories.findIndex((a) => a.name === name)),
});

describe('lookOfCharacter', () => {
  it('draws a character with the nearest hair, colors and glasses', () => {
    expect(
      lookOfCharacter(character('girl', 'Curly puffs', 'Black', 'Espresso', ['Glasses'])),
    ).toEqual({ hair: 'puffs', hairColor: 0, skin: 5, glasses: true, outfit: 0 });
    expect(
      lookOfCharacter(character('boy', 'Spiky', 'Dark brown', 'Ivory', ['Round sunglasses'])),
    ).toEqual({ hair: 'short', hairColor: 1, skin: 0, glasses: false, outfit: 1 });
  });

  it('keeps a bald child bald, and draws hair tied up as long hair', () => {
    expect(lookOfCharacter(character('boy', 'Bald', 'Black', 'Sand')).hair).toBe('none');
    expect(lookOfCharacter(character('girl', 'High ponytail', 'Blonde', 'Sand')).hair).toBe('long');
  });
});
