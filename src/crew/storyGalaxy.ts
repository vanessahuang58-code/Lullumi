import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';
import type { Picture } from '@/reader/books';
import { allStories, isIllustrated } from '@/stories/catalog';

import { crew, crewStoryId, findFriend, mainIds, meetOrder } from './friends';

/** A star in the story galaxy: one companion story, in its friend's colour. */
export interface GalaxyStar {
  readonly story: string;
  readonly title: string;
  readonly friend: string;
  readonly color: string;
  /** Its cover, shown inside the planet's glass bubble. */
  readonly cover: Picture;
  /** Painted, so it can open now; the rest wait in the swirl, dark. */
  readonly ready: boolean;
}

/**
 * The companion stories as a little galaxy (Vanessa, 12-27): the four main
 * friends' stories first, then each friend's in the order kids meet them, and
 * last how everyone met. Only stories the app has today.
 */
export const galaxyStars: readonly GalaxyStar[] = (() => {
  const seen = new Set<string>();
  const stars: GalaxyStar[] = [];
  const add = (story: string, friendId: string) => {
    const book = allStories.find((s) => s.id === story);
    const friend = findFriend(friendId);
    if (!book || !friend || seen.has(story)) return;
    seen.add(story);
    stars.push({
      story,
      title: book.title,
      friend: friend.id,
      color: friend.color,
      cover: book.cover,
      ready: isIllustrated(book),
    });
  };
  for (const id of [...mainIds, ...meetOrder]) {
    for (const story of findFriend(id)?.books ?? []) add(story, id);
  }
  add(crewStoryId, crew[0]!.id);
  return stars;
})();

/** How far a child has come through the Lumiverse: stories read, of how many, and the next one to read. */
export function journey(read: readonly string[]): {
  readonly done: number;
  readonly of: number;
  readonly next: GalaxyStar | undefined;
} {
  return {
    done: galaxyStars.filter((star) => read.includes(star.story)).length,
    of: galaxyStars.length,
    next: galaxyStars.find((star) => star.ready && !read.includes(star.story)),
  };
}

const galaxyBooks = new Set(galaxyStars.map((star) => star.story));

/** The companion stories this child has read to the end, saved on the device. */
export class StoriesRead extends Entity {
  readonly id = 'stories-read';
  readonly read: readonly string[] = [];

  static override key = 'StoriesRead';

  static override process(input: Partial<StoriesRead>): Partial<StoriesRead> {
    const { read } = input;
    return {
      id: 'stories-read',
      read: Array.isArray(read) ? read.filter((id) => typeof id === 'string') : [],
    };
  }
}

const savedName = 'stories-read';

function savedRead(): readonly string[] {
  return StoriesRead.process({ ...loadSaved<Partial<StoriesRead>>(savedName) }).read!;
}

export const getStoriesRead = new Endpoint(
  async () => ({ id: 'stories-read', read: savedRead() }),
  { schema: StoriesRead, name: 'getStoriesRead' },
);

/** A book read to the end: if it is a companion story, its star lights up. */
export const markStoryRead = new Endpoint(
  async ({ story }: { story: string }) => {
    const read = savedRead();
    if (!galaxyBooks.has(story) || read.includes(story)) return { id: 'stories-read', read };
    const next = [...read, story];
    save(savedName, { read: next });
    return { id: 'stories-read', read: next };
  },
  { schema: StoriesRead, name: 'markStoryRead', sideEffect: true },
);

/** How flat the tilted swirl looks: its height over its width. */
export const tilt = 0.62;

/**
 * Where each story planet sits in the galaxy swirl (Vanessa, 12-27), as
 * fractions of a square, with its size: story 1 at the outer end, the path
 * winding in toward the glowing middle, the planets evenly spaced along it
 * and a little smaller the further in they are. `squash` is how flat the
 * swirl looks, its height over its width.
 */
export function swirlSpots(
  count: number,
  squash: number = tilt,
): readonly { x: number; y: number; size: number }[] {
  const outer = 0.45;
  const inner = 0.13;
  const turns = 2.1;
  // Walk the spiral in small steps, measuring how far along it each step is.
  const steps = 2000;
  const points: { r: number; a: number; s: number }[] = [];
  let s = 0;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = outer - (outer - inner) * t;
    const a = -Math.PI / 2 + t * turns * 2 * Math.PI;
    if (i > 0) {
      const prev = points[i - 1]!;
      s += Math.hypot(
        r * Math.cos(a) - prev.r * Math.cos(prev.a),
        (r * Math.sin(a) - prev.r * Math.sin(prev.a)) * squash,
      );
    }
    points.push({ r, a, s });
  }
  const total = s;
  return Array.from({ length: count }, (_, k) => {
    const want = count === 1 ? 0 : (total * k) / (count - 1);
    const p = points.find((q) => q.s >= want) ?? points[points.length - 1]!;
    // The swirl is tilted away from us: squashed top to bottom, and planets on
    // the near (lower) side are bigger than those on the far side.
    const near = Math.sin(p.a);
    return {
      x: 0.5 + p.r * Math.cos(p.a),
      y: 0.5 + p.r * near * squash,
      size: (0.82 + 0.3 * near * (p.r / outer)) * (1 - 0.25 * ((outer - p.r) / (outer - inner))),
    };
  });
}
