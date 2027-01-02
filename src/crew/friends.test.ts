import { describe, expect, it } from '@jest/globals';

import { allStories } from '@/stories/catalog';

import {
  crew,
  crewPictures,
  crewStoryId,
  findFriend,
  friendsIn,
  mainIds,
  meetOrder,
  starterIds,
} from './friends';
import { animalMoves } from './moves';
import { crewSounds } from './sounds';

describe('the crew', () => {
  it('gives every friend one id and a picture', () => {
    const ids = crew.map((friend) => friend.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(Object.keys(crewPictures).sort()).toEqual([...ids].sort());
  });

  it('links only to books in the app', () => {
    const shelf = new Set(allStories.map((story) => story.id));
    expect(shelf.has(crewStoryId)).toBe(true);
    for (const friend of crew)
      for (const book of friend.books)
        expect([friend.id, shelf.has(book)]).toEqual([friend.id, true]);
  });

  it('finds a friend by id, and nobody for anything else', () => {
    expect(findFriend('lumi')?.name).toBe('Lumi');
    expect(findFriend('nobody')).toBeUndefined();
    expect(findFriend(undefined)).toBeUndefined();
  });
});

describe('the starter friends', () => {
  it('are ten friends of the crew, each saying hello', () => {
    expect(starterIds).toHaveLength(10);
    for (const id of starterIds) expect(findFriend(id)?.hello).toMatch(/^Hi, (I’m|we’re) /);
  });
});

describe('tap moves', () => {
  it('gives every friend in the crew their own move and sound word', () => {
    for (const friend of crew) {
      expect(animalMoves[friend.animal]).toBeDefined();
    }
  });
});

describe('where the friends live', () => {
  it('puts every friend besides the main four in the air, the water or on the ground', () => {
    const others = [...friendsIn('air'), ...friendsIn('water'), ...friendsIn('land')];
    expect(others).toHaveLength(crew.length - mainIds.length);
    expect(new Set(others.map((friend) => friend.id)).size).toBe(others.length);
  });

  it('meets everyone once, in story order', () => {
    expect([...meetOrder].sort()).toEqual(crew.map((friend) => friend.id).sort());
    expect(friendsIn().map((friend) => friend.id)).toEqual(
      meetOrder.filter((id) => !(mainIds as readonly string[]).includes(id)),
    );
  });
});

describe('tap sounds', () => {
  it('gives every friend a sound', () => {
    expect(Object.keys(crewSounds).sort()).toEqual(crew.map((friend) => friend.id).sort());
  });
});
