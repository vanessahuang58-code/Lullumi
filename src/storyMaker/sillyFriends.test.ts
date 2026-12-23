import { describe, expect, it } from '@jest/globals';

import { findBlocked } from '@/safety/blockedWords';
import { findWorry } from '@/safety/worry';
import { library } from '@/stories/library';
import { readDictionary } from '@/words/dictionary';
import dictionaryWords from '@/words/dictionaryData';

import { decks } from './ingredients';
import { friendNames } from './recipes/shared';
import { asksForTrend, findSillyFriends, sillyFriends, type SillyFriendId } from './sillyFriends';

const find = (idea: string) => findSillyFriends(idea.split(' '))[0]?.id;

describe('silly friends', () => {
  it('knows a trend name however a child spells it', () => {
    const typed: readonly (readonly [string, SillyFriendId])[] = [
      ['Tung Tung Tung Sahur', 'drum'],
      ['tung tung tung tung tung tung tung tung tung sahur', 'drum'],
      ['tungtungtung sahor', 'drum'],
      ['Tralalero Tralala', 'shark'],
      ['trala lero trala la', 'shark'],
      ['tra la la lero tra la la la', 'shark'],
      ['tra la la la la', 'shark'],
      ['tralaleros', 'shark'],
      ['tungtung', 'drum'],
      ['bombadiro crocodillo', 'crocodile'],
      ['balerina capuchina', 'teacup'],
      ['Lirilì Larilà', 'elephant'],
      ['brr brr patapim', 'patapim'],
      ['brrr brrr patapin', 'patapim'],
      ['chimpanzini bananini', 'monkey'],
      ['labubu', 'monster'],
      ['skibidi toilet', 'bubbles'],
    ];
    for (const [idea, id] of typed) expect([idea, find(idea)]).toEqual([idea, id]);
  });

  it('says which words name it', () => {
    const idea = 'about tung tung tung sahur and trala lero tra la la eating pancakes';
    expect(findSillyFriends(idea.split(' '))).toEqual([
      { id: 'drum', start: 1, end: 4 },
      { id: 'shark', start: 6, end: 10 },
    ]);
  });

  it('knows when a child asks for any of them', () => {
    expect(asksForTrend('I want brain rot creatures'.split(' '))).toEqual([2, 3]);
    expect(asksForTrend('Brainrot please'.split(' '))).toEqual([0]);
    expect(asksForTrend('a brain and a rotten apple'.split(' '))).toEqual([]);
  });

  it('leaves everyday words and our own ingredients and names alone', () => {
    const dictionary = readDictionary(dictionaryWords);
    const everyday = [
      ...dictionaryWords.split(/[^A-Za-z]+/).filter((word) => dictionary.lookup(word)),
      ...Object.values(decks).flatMap((deck) => deck.map((item) => item.text)),
      ...friendNames,
      ...library.map((story) => story.title),
      'a bird who sings tra la la la',
      'my family wakes up for sahur',
    ];
    const mistaken = [...new Set(everyday)].filter((text) => find(text));
    expect(mistaken).toEqual([]);
  });

  it('are safe to put in a story, and to ask for', () => {
    const all = Object.values(sillyFriends);
    for (const { kind, name, short, about, says } of all) {
      expect(findBlocked(`${kind} ${name} ${about}`)).toEqual([]);
      expect(findBlocked(short)).toEqual([]);
      // A name the word box takes out, or answers with a worry note, could never be asked for.
      for (const said of says) {
        expect([said, findBlocked(said), findWorry(said)]).toEqual([said, [], undefined]);
      }
    }
  });
});
