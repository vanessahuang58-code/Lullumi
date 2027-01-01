import { describe, expect, it } from '@jest/globals';

import { readDictionary } from '@/words/dictionary';
import words from '@/words/dictionaryData';

import { isFriendlyName, readIdea } from './ideas';

const dictionary = readDictionary(words);

describe('reading an idea', () => {
  it('finds the friend, its name, what the child said about it, and the food', () => {
    const idea = readIdea('A dragon named Sparkle who loves pancakes', dictionary);
    expect(idea.friend).toMatchObject({
      kind: 'dragon',
      name: 'Sparkle',
      about: 'who loved pancakes',
    });
    expect(idea.foods).toEqual(['pancakes']);
  });

  it('knows words that are not on any ingredient list', () => {
    const idea = readIdea('a quokka who eats lasagna by a cliff', dictionary);
    expect(idea.friend?.kind).toBe('quokka');
    expect(idea.foods).toContain('lasagna');
    // Things and places come only from our lists, so a cliff is not cast as the place.
    expect(idea.place?.at ?? '').not.toContain('cliff');
    expect(readIdea('a volcano', dictionary).place?.at).toBe('on a sleepy volcano island');
  });

  it('matches places and the kind of story the idea sounds like', () => {
    expect(readIdea('a trip to the beach', dictionary).place?.at).toBe('on a sunny beach');
    expect(readIdea('a rocket to the stars', dictionary).kindHint).toBe('galaxy');
    expect(readIdea('my bunny cannot sleep', dictionary).kindHint).toBe('bedtime');
  });

  it('says back only a whole, gentle clause about the friend', () => {
    const about = (text: string) => readIdea(text, dictionary).friend?.about;
    expect(about('an octopus who wants to fly to the moon')).toBe('who wanted to fly to the moon');
    expect(about('a cat who is brave')).toBe('who was brave');
    expect(about('a bunny who can fly')).toBe('who could fly');
    // Unkind or frightening wishes are left out, not said back.
    expect(about('a dragon named Sparkle who wants to die')).toBeUndefined();
    expect(about('a bear who loves to hurt people')).toBeUndefined();
    expect(about('a monster named Bob who eats children')).toBeUndefined();
    expect(about('a fox who loves to fight and punch')).toBeUndefined();
    expect(about('a fox who wants a bunny to eat')).toBeUndefined();
    expect(about('a fox who wants to find the sword')).toBeUndefined();
    expect(about('a cat who likes to fly to the graveyard')).toBeUndefined();
    expect(about('a bunny who is tiny')).toBe('who was tiny');
    // Too long to say back whole, or cut off mid-phrase: left out.
    expect(about('an octopus who wants to go to the')).toBeUndefined();
    expect(about('a cat who likes to fly over the big blue sea to the moon')).toBeUndefined();
  });

  it('drops blocked words before anything else', () => {
    const idea = readIdea('a stupid dragon', dictionary);
    expect(idea.removed).toEqual(['stupid']);
    expect(idea.heard).not.toContain('stupid');
  });
});

describe('what a child’s idea may bring into a story', () => {
  it('uses a friend’s name only when it is a real first name, one of ours, or a gentle word', () => {
    for (const name of ['Emma', 'Liam', 'Pip', 'Sparkle', 'Pickle', 'Cocoa']) {
      expect(isFriendlyName(name)).toBe(true);
    }
    const unsure = ['Fuk', 'Fvck', 'Phuck', 'Azz', 'Biatch', 'Wtf', 'Stfu', 'Hoe', 'Peepee'];
    const unsafeWords =
      'Poison Blood Dead Die Hate Hurt Wound Bleed Drown Nuke Aids Bong Gay Poop Pimple Shoot Shot'.split(
        ' ',
      );
    const grownUp = [
      'Wiener',
      'Stalin',
      'Osama',
      'Epstein',
      'Trump',
      'Dumbo',
      'Dick',
      'Satan',
      'Wang',
      'Adolph',
      'Nero',
    ];
    for (const name of [...unsure, ...grownUp, 'Stupid', 'Killer', 'Bomb', ...unsafeWords]) {
      expect(isFriendlyName(name)).toBe(false);
    }
  });

  it('gives an unsure name no place in the story', () => {
    const idea = readIdea('a bear named Fuk who loves a razor', dictionary);
    expect(idea.friend?.name).toBeUndefined();
    expect(idea.heard).not.toContain('Fuk');
    expect(idea.things).not.toContain('razor');
  });

  it('casts no weapons, crimes, graves or needles from the dictionary', () => {
    for (const word of [
      'tombstone',
      'cleaver',
      'nightclub',
      'musket',
      'handcuff',
      'warship',
      'sherry',
      'brew',
      'tapeworm',
      'pathogen',
      'bombus',
    ]) {
      const idea = readIdea(`a ${word}`, dictionary);
      expect(idea.heard).not.toContain(word);
      expect(idea.place?.at ?? '').not.toContain(word);
    }
    for (const word of ['hangman', 'dictator', 'burglar', 'robber', 'thief', 'booger']) {
      expect(readIdea(`a ${word}`, dictionary).friend).toBeUndefined();
    }
    for (const word of ['knife', 'dagger', 'razor', 'chainsaw', 'syringe', 'jail', 'prison']) {
      const idea = readIdea(`a puppy with a ${word}`, dictionary);
      expect(idea.things).not.toContain(word);
      expect(idea.heard).not.toContain(word);
    }
    for (const word of ['cemetery', 'graveyard', 'prison']) {
      expect(readIdea(`a kitten near a ${word}`, dictionary).place?.at ?? '').not.toContain(word);
    }
  });

  it('casts a job word as the friend, and not also as a helper', () => {
    const idea = readIdea('a firefighter named Sam who loves pancakes', dictionary);
    expect(idea.friend).toEqual({
      kind: 'firefighter',
      ingredient: expect.anything(),
      name: 'Sam',
      about: 'who loved pancakes',
    });
    expect(idea.helpers).not.toContain('firefighter');
  });

  it('says back nothing odd for words that are not doing words', () => {
    for (const verb of ['constructor', 'toString', 'valueOf', 'hasOwnProperty', '__proto__']) {
      expect(readIdea(`a dragon who ${verb} fly`, dictionary).friend?.about).toBeUndefined();
    }
  });

  it('reads "who eats" and "who flies" as what the friend does, not as a food or a place', () => {
    expect(readIdea('a puppy who eats cake', dictionary).foods).not.toContain('eats');
    expect(readIdea('a pig who flies', dictionary).place).toBeUndefined();
  });

  it('finds a plain "bear" among our bears, but no animal in an everyday word', () => {
    expect(readIdea('a bear who is lost in the dark', dictionary).friend?.kind).toBe('bear');
    for (const idea of [
      'a girl who sees a star',
      'a boy with a stick',
      'a pen',
      'my best friend',
    ]) {
      expect(readIdea(idea, dictionary).friend).toBeUndefined();
    }
  });

  it.each([
    ['a shy bear and a snail who build a boat', 'bear', { kind: 'snail' }],
    [
      'a bear named Bo and a tiny snail named Sue',
      'bear',
      { kind: 'snail', name: 'Sue', look: 'tiny' },
    ],
    ['a firefighter named Sam and a dog', 'dog', { kind: 'firefighter', name: 'Sam' }],
    ['a fox who loves eggplant and an ant', 'fox', { kind: 'ant' }],
    ['a mermaid and a shark', 'mermaid', { kind: 'shark' }],
    // What a friend eats, is, or loves is no second friend, nor is part of another word.
    ['a cat who eats worms', 'cat', undefined],
    ['a tiger who is a hero', 'tiger', undefined],
    ['a dragon who loves bees', 'dragon', undefined],
    ['a pirate cat', 'cat', undefined],
    ['a cat and her fish sandwich', 'cat', undefined],
  ])('finds the friends in "%s"', (text, kind, second) => {
    const idea = readIdea(text, dictionary);
    expect(idea.friend?.kind).toBe(kind);
    expect(idea.secondFriend).toEqual(second);
    expect(idea.helpers).not.toContain(second?.kind);
  });

  it('gives each of two friends their own name', () => {
    const idea = readIdea('a bear named Bo and a snail named Sue', dictionary);
    expect([idea.friend?.name, idea.secondFriend?.name]).toEqual(['Bo', 'Sue']);
  });

  it('finds the food after "that", but not a doing word after "to"', () => {
    expect(readIdea('a puppy who likes that lasagna', dictionary).foods).toContain('lasagna');
    expect(readIdea('a puppy who wants to dive', dictionary).things).not.toContain('dive');
    expect(readIdea('a cat that eats fish', dictionary).foods).not.toContain('eats');
  });

  it('keeps battlefields, pubs and crypts out of a story', () => {
    for (const word of ['battlefield', 'pub', 'tavern', 'crypt', 'trench']) {
      const idea = readIdea(`a kitten near a ${word}`, dictionary);
      expect(idea.heard).not.toContain(word);
      expect(idea.place?.at ?? '').not.toContain(word);
    }
  });

  it('still brings in gentle words the lists don’t have', () => {
    const idea = readIdea('a kinkajou who loves lasagna', dictionary);
    expect(idea.friend?.kind).toBe('kinkajou');
    expect(idea.foods).toContain('lasagna');
    expect(readIdea('a mermaid', dictionary).friend?.kind).toBe('mermaid');
  });

  it('knows the animals and foods young children say most', () => {
    for (const friend of ['elephant', 'hippo', 'fox', 'panda', 'bee', 'princess', 'superhero']) {
      expect(readIdea(`a ${friend} named Bo`, dictionary).friend?.kind).toBe(friend);
    }
    expect(readIdea('a cookie, cheese and noodles', dictionary).foods).toEqual([
      'cookies',
      'cheese',
      'noodles',
    ]);
    for (const [text, thing] of [
      ['a firetruck', 'fire truck'],
      ['a ball', 'ball'],
      ['a sandwich', 'sandwiches'],
      ['a hamburger', 'burgers'],
      ['a plane', 'airplane'],
    ] as const) {
      expect(readIdea(text, dictionary).heard).toEqual([thing]);
    }
  });

  it('keeps how a thing looks, and a food said in two words', () => {
    const idea = readIdea('a tiny red bus, a shiny blue kite and blueberry pancakes', dictionary);
    expect(idea.rides).toEqual(['tiny red bus']);
    expect([...idea.things, ...idea.toys]).toEqual(['shiny blue kite']);
    expect(idea.foods).toEqual(['blueberry pancakes']);
    const list = 'blueberry, pancakes and blueberry pancakes';
    expect(readIdea(list, dictionary).foods).toHaveLength(3);
    expect(readIdea('a big red apple', dictionary).foods).toEqual(['big red apple']);
  });
});
