import { describe, expect, it } from '@jest/globals';

import { stories } from '@/stories/catalog';

import { crew, crewPictures, crewStoryId, findFriend, starterIds } from './friends';

describe('the crew', () => {
  it('gives every friend one id and a picture', () => {
    const ids = crew.map((friend) => friend.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(Object.keys(crewPictures).sort()).toEqual([...ids].sort());
  });

  it('links only to books on the shelf', () => {
    const shelf = new Set(stories.map((story) => story.id));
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
