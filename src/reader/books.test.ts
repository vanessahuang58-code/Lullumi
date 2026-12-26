import { describe, expect, it, jest } from '@jest/globals';

import { choiceArt } from '@/stories/choiceArt';
import { coverArt } from '@/stories/coverArt';
import { starterStories } from '@/stories/starter';

import { BookLoadError, clockFaces, loadBook, type Picture } from './books';
import { paintedPages } from './paintedPages';

jest.mock('@/stories/library');
jest.mock('@/stories/choiceArt');
const { mockLoad } = jest.requireMock<{ mockLoad: { fails: number } }>('@/stories/library');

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

describe('loadBook', () => {
  it.each([...paintedPages])(
    'opens %s with a painted picture for every page',
    async (id, pages) => {
      const book = await loadBook(id);
      expect(book?.pictures).toBe(pages);
      expect(pages).toHaveLength(book?.story.scenes.length ?? -1);
    },
  );

  it('shows an unpainted book its own drawn cover on every page', async () => {
    const book = await loadBook('night-bakery');
    expect(book?.pictures).toHaveLength(book?.story.scenes.length ?? -1);
    expect(new Set(book?.pictures)).toEqual(new Set([coverArt['night-bakery']]));
  });

  it('loads each answer picture with its book', async () => {
    const book = await loadBook('whale-with-the-hiccups');
    expect(book?.answers).toHaveLength(book?.story.choices?.length ?? -1);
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

  it('finds no book for an id that is not on the shelf', async () => {
    expect(await loadBook('no-such-book')).toBeNull();
  });

  it('has a drawn cover for every unpainted story, and none left over', () => {
    const unpainted = starterStories.filter((story) => !paintedPages.has(story.id));
    expect(new Set(Object.keys(coverArt))).toEqual(new Set(unpainted.map((story) => story.id)));
  });
});
