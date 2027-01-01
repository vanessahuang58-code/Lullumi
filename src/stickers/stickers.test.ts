import { describe, expect, it } from '@jest/globals';

import { save } from '@/storage/device';

import {
  addReading,
  chooseFriend,
  winSticker,
  earnedBy,
  pageStars,
  StickerBook,
  type Reading,
} from './stickers';

const listened: Reading = { story: 'a', pages: 8, aloudPages: 0, canHear: true };
const aloud: Reading = { ...listened, aloudPages: 2 };
const empty = { stickers: [], reads: {} };

describe('earning stickers', () => {
  it('gives one for a finished book, and two gold ones for a book read out loud', () => {
    const one = addReading(empty, listened);
    expect(one.stickers.map(({ gold }) => gold)).toEqual([false]);
    const three = addReading(one, aloud);
    expect(three.stickers.map(({ gold }) => gold)).toEqual([false, true, true]);
    expect(new Set(three.stickers.map(({ friend }) => friend)).size).toBe(3);
  });

  it('asks for a try out loud after three times through the same book', () => {
    let now: ReturnType<typeof addReading> = empty;
    for (let i = 0; i < 3; i++) now = addReading(now, listened);
    expect(now.stickers).toHaveLength(3);
    expect(earnedBy(listened, now.reads)).toBe('tryAloud');
    expect(addReading(now, listened).stickers).toHaveLength(3);
    // One page is a try; another book, or one the app can't hear, still counts.
    expect(earnedBy({ ...listened, aloudPages: 1 }, now.reads)).toBe('listened');
    expect(earnedBy(aloud, now.reads)).toBe('aloud');
    expect(earnedBy({ ...listened, story: 'b' }, now.reads)).toBe('listened');
    expect(earnedBy({ ...listened, canHear: false }, now.reads)).toBe('listened');
  });

  it('makes a star of every ten stickers on a page', () => {
    const at = { x: 50, y: 50 };
    const stickers = Array.from(
      { length: 21 },
      () => ({ friend: 'lumi', gold: false, at }) as const,
    );
    expect(pageStars(stickers)).toBe(2);
    expect(pageStars([...stickers.slice(0, 9), { friend: 'lumi', gold: false }])).toBe(0);
  });
});

describe('StickerBook', () => {
  it('drops what it does not understand', () => {
    const saved = {
      stickers: [{ friend: 'nobody' }, null, { friend: 'luna', at: { x: 200, y: 1 } }],
    };
    expect(StickerBook.process(saved as never)).toEqual({
      id: 'stickers',
      stickers: [{ friend: 'luna', gold: false, at: { x: 93, y: 10 } }],
      reads: {},
    });
  });
});

describe('the claw machine', () => {
  it('picks who is on the newest sticker, and leaves older and placed ones alone', async () => {
    const at = { x: 50, y: 50 };
    const old = { friend: 'pip', gold: false } as const;
    save('stickers', { stickers: [old, old], reads: {} });
    const { stickers } = await chooseFriend.fetch('luna');
    expect(stickers.map(({ friend }) => friend)).toEqual(['pip', 'luna']);
    save('stickers', { stickers: [{ ...old, at }], reads: {} });
    expect((await chooseFriend.fetch('luna')).stickers[0]!.friend).toBe('pip');
  });

  it('gives one more sticker for a won quiz', async () => {
    const old = { friend: 'pip', gold: true } as const;
    save('stickers', { stickers: [old], reads: {} });
    expect((await winSticker.fetch('luna')).stickers).toEqual([
      old,
      { friend: 'luna', gold: false },
    ]);
  });
});
