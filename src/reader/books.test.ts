import { describe, expect, it, jest } from '@jest/globals';

import { startingLook } from '@/avatar/look';
import { kidLayers, kids } from '@/avatar/options';
import { choiceArt } from '@/stories/choiceArt';
import { coverArt } from '@/stories/coverArt';
import { starterStories } from '@/stories/starter';

import { madePictures } from '@/storyMaker/madePictures';

import { BookLoadError, clockFaces, loadBook, lowPictures, type Picture } from './books';
import { paintedPages } from './paintedPages';
import { pageSide, scenes, starringPages } from './starring';
import { stickerParts } from './stickers';

jest.mock('@/stories/library');
jest.mock('@/stories/poems');
jest.mock('@/stories/translations');
jest.mock('./moving');
jest.mock('@/heroes/books');
jest.mock('@/stories/choiceArt');
const { mockLoad } = jest.requireMock<{ mockLoad: { fails: number } }>('@/stories/library');
const { mockMoving } = jest.requireMock<{ mockMoving: { fails: number } }>('./moving');

describe('clockFaces', () => {
  it('marks only pictures a book shows, with the face inside the picture', () => {
    const pictures = new Set<Picture>([...paintedPages.values()].flat());
    for (const [picture, face] of clockFaces) {
      expect(pictures.has(picture)).toBe(true);
      expect(face.x - face.radius).toBeGreaterThanOrEqual(0);
      expect(face.y - face.radius).toBeGreaterThanOrEqual(0);
      expect(face.x + face.radius).toBeLessThanOrEqual(1);
      expect(face.y + face.radius).toBeLessThanOrEqual(1);
    }
  });
});

it('takes a lower slice only of pictures a book shows', () => {
  const pictures = new Set<Picture>([
    ...[...paintedPages.values()].flat(),
    ...Object.values(madePictures),
  ]);
  for (const picture of lowPictures) expect(pictures.has(picture)).toBe(true);
});

describe('loadBook', () => {
  // The starring book has its own pages, tested below.
  const plain = [...paintedPages].filter(([id]) => !starringPages(id));
  it.each(plain)('opens %s with a painted picture for every page', async (id, pages) => {
    const book = await loadBook(id);
    expect(book?.pictures).toBe(pages);
    expect(pages).toHaveLength(book?.story.scenes.length ?? -1);
  });

  it('opens a book with its poem, but not one read in another language', async () => {
    expect((await loadBook('whale-with-the-hiccups'))?.poem).toBeDefined();
    const spanish = await loadBook('whale-with-the-hiccups', 'es');
    expect(spanish).toMatchObject({ language: 'es', poem: undefined });
  });

  it('shows an unpainted book its own drawn cover on every page', async () => {
    const book = await loadBook('night-bakery');
    expect(book?.pictures).toHaveLength(book?.story.scenes.length ?? -1);
    expect(new Set(book?.pictures)).toEqual(new Set([coverArt['night-bakery']]));
  });

  it('gives a starring book its pages, with a place for the hero on each one', async () => {
    const book = await loadBook('sock-monster-who-wanted-a-pair');
    expect(book?.pictures).toHaveLength(book?.story.scenes.length ?? -1);
    for (const picture of book?.pictures ?? []) {
      const [x, y, w, h] = scenes.get(picture)!.box as [number, number, number, number];
      expect(Math.min(x, y)).toBeGreaterThanOrEqual(0);
      expect(Math.max(x + w, y + h)).toBeLessThanOrEqual(pageSide);
    }
    expect(scenes.has(typeof book!.hero === 'object' ? book!.hero.face[0] : 0)).toBe(true);
  });

  it('draws every hairstyle of the builder in the starring style', () => {
    for (const kid of kids) {
      kidLayers[kid].hair.forEach((name, hairStyle) => {
        const { hair } = stickerParts({ ...startingLook(kid), hairStyle });
        expect([name, hair]).toEqual([name, name === 'Bald' ? null : expect.anything()]);
      });
    }
  });

  it('loads each answer picture with its book', async () => {
    const book = await loadBook('whale-with-the-hiccups');
    expect(book?.answers).toHaveLength(book?.story.choices?.length ?? -1);
  });

  it('shows no other child on the answers of a book that stars the visitor', async () => {
    const book = await loadBook('sock-monster-who-wanted-a-pair');
    expect(book?.story.choices).toBeDefined();
    expect(book?.answers).toBeUndefined();
  });

  it('still opens a book whose answer pictures could not download', async () => {
    const answers = jest
      .spyOn(choiceArt, 'whale-with-the-hiccups')
      .mockRejectedValueOnce(new Error('offline'));
    const book = await loadBook('whale-with-the-hiccups');
    expect(answers).toHaveBeenCalled();
    expect(book?.story.id).toBe('whale-with-the-hiccups');
    expect(book?.answers).toBeUndefined();
  });

  it('says which book could not download, and why', async () => {
    mockLoad.fails = 1;
    const failed = loadBook('night-bakery');
    await expect(failed).rejects.toBeInstanceOf(BookLoadError);
    await expect(failed).rejects.toMatchObject({ book: 'night-bakery', cause: expect.any(Error) });
  });

  it('opens a book with still pictures when only its movement could not download', async () => {
    mockMoving.fails = 1;
    const book = await loadBook('whale-with-the-hiccups');
    expect(book?.pictures).toBe(paintedPages.get('whale-with-the-hiccups'));
    expect(book?.moving).toBeUndefined();
  });

  it('finds no book for an id that is not on the shelf', async () => {
    expect(await loadBook('no-such-book')).toBeNull();
  });

  it('has a drawn cover for every unpainted story, and none left over', () => {
    const unpainted = starterStories.filter((story) => !paintedPages.has(story.id));
    expect(new Set(Object.keys(coverArt))).toEqual(new Set(unpainted.map((story) => story.id)));
  });
});
