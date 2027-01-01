import gold from '@/assets/brand/book-frame/gold.png';
import leaf from '@/assets/brand/book-frame/leaf.png';
import rose from '@/assets/brand/book-frame/rose.png';
import silver from '@/assets/brand/book-frame/silver.png';
import sky from '@/assets/brand/book-frame/sky.png';

import listed from './bookTones.json';

/** The colors an open book is made in: the vines round its pages, and its cover. */
export interface BookTone {
  /** A corner of the frame, from `scripts/book-frame.mjs`. */
  readonly frame: number;
  /** The thin line that joins the frame's corners. */
  readonly line: string;
  /** The cover's cloth in the light, as it is, and in the shade. */
  readonly cloth: readonly [string, string, string];
  /** The cover's thick edge. */
  readonly edge: string;
  /** The paper glued inside the cover. */
  readonly lining: string;
}

/** Golden vines, which suit two of the covers. */
const golden = { frame: gold, line: 'rgba(196, 146, 70, 0.55)' } as const;

const tones = {
  gold: {
    ...golden,
    cloth: ['#b8633f', '#94432c', '#74301f'],
    edge: '#54200f',
    lining: '#f6dfc4',
  },
  violet: {
    ...golden,
    cloth: ['#6a4ac0', '#4a2f9e', '#3a2385'],
    edge: '#2b1966',
    lining: '#dccff5',
  },
  silver: {
    frame: silver,
    line: 'rgba(140, 148, 202, 0.6)',
    cloth: ['#4fa6b8', '#2b7c93', '#1c5f78'],
    edge: '#124458',
    lining: '#cfeaf0',
  },
  rose: {
    frame: rose,
    line: 'rgba(200, 120, 142, 0.55)',
    cloth: ['#d0709a', '#ad4a78', '#8c345f'],
    edge: '#682244',
    lining: '#f9dbe6',
  },
  leaf: {
    frame: leaf,
    line: 'rgba(120, 156, 86, 0.6)',
    cloth: ['#5a9a66', '#3a7549', '#285a38'],
    edge: '#1a4127',
    lining: '#dcedd2',
  },
  sky: {
    frame: sky,
    line: 'rgba(100, 142, 198, 0.6)',
    cloth: ['#5a86d6', '#3a62b3', '#2a4a93'],
    edge: '#1b336c',
    lining: '#d5e4f8',
  },
} as const satisfies Record<string, BookTone>;

const toneNames: Readonly<Record<string, string>> = listed;

/** The colors that match a book, as `scripts/book-tones.py` picked them; gold for one it hasn't seen. */
export function toneOf(story: string): BookTone {
  return tones[(toneNames[story] ?? 'gold') as keyof typeof tones];
}
