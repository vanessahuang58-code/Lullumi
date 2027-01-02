// Recommends art styles for one new story (Vanessa 12-26): instead of scrolling the whole
// catalog, a child or parent sees about 12 styles that fit the story, best first and varied,
// with every other style that may be used behind "See more".
//
// Uses the library matcher's Book DNA and scoring, so a new story is judged the same way as a
// library book, with the same hard rules (no daytime styles at bedtime, culture styles only
// for stories set there, switched-off styles never).
import { bookDna } from './bookDna.ts';
import { bookTopics, type ScoredDna, type ScoredStyle, score } from './score.ts';

/** Recommended picks never go below this fit; weaker styles stay under "See more". */
export const minimumFit = 70;

/** How many styles are recommended for a story. */
export const recommendedCount = 12;

/**
 * How many points a style that suits what the idea is about can gain. An idea is only a few words,
 * so what it names ("a pirate ship") should show in the looks more than it does for a whole book.
 */
const subjectPoints = 16;

/**
 * What a look loses for having been shown lately, the newest time first, so every story brings
 * other looks. A look still has to fit the story: `minimumFit` counts before this.
 */
const seenPoints = [40, 36, 32, 28, 24];

/** How many times back a look counts as shown lately. */
export const seenTimes = seenPoints.length;

export interface IdeaOptions {
  readonly bedtime?: boolean;
  readonly title?: string;
  /** A made story's page texts; without them the idea stands in for every page. */
  readonly pages?: readonly string[];
}

/** Book DNA for a story that so far is only an idea (and, once made, its page texts). */
export function ideaDna(
  idea: string,
  { bedtime = false, title = idea, pages = [] }: IdeaOptions = {},
): ScoredDna {
  // A short idea is repeated across the page slots so word counts reach the same levels as a
  // written book's; a made story passes its real pages instead.
  const scenes = pages.length ? pages : [idea, idea, idea];
  const dna = bookDna(
    {
      id: 'new-story',
      title,
      blurb: idea,
      lesson: '',
      mood: bedtime ? 'bedtime' : 'day',
      artStyle: '',
      scenes,
      text: scenes.join(' '),
    },
    () => null,
  );
  const allTopics = bookTopics(dna);
  // A daytime moon story is a space adventure, not a night scene.
  if (allTopics.moon && !bedtime) allTopics.space = Math.max(allTopics.space ?? 0, allTopics.moon);
  return { ...dna, allTopics };
}

export interface Ranked<S extends ScoredStyle> {
  readonly style: S;
  readonly score: number;
  readonly why: readonly string[];
}

const lookKeys = ['energy', 'detail', 'brightness', 'strength'] as const;

/** 0-1: how alike two styles look, from their group and their look numbers. */
function likeness(a: ScoredStyle, b: ScoredStyle) {
  const look =
    lookKeys.reduce((sum, k) => sum + (1 - Math.abs(a.profile[k] - b.profile[k]) / 4), 0) /
    lookKeys.length;
  return (a.group === b.group ? 0.5 : 0) + 0.5 * look;
}

/**
 * The varied best few: each next pick is the best fit after a penalty for looking like a style
 * already picked, so the list isn't twelve watercolours, and another for having been shown lately.
 */
function varied<S extends ScoredStyle>(
  ranked: readonly Ranked<S>[],
  count: number,
  seenLoss: (style: S) => number,
) {
  const picks: Ranked<S>[] = [];
  const pool = ranked.filter((r) => r.score >= minimumFit);
  while (picks.length < count && pool.length) {
    let best = 0;
    let bestValue = -Infinity;
    pool.forEach((r, i) => {
      const alike = Math.max(0, ...picks.map((p) => likeness(p.style, r.style)));
      const value = r.score - 25 * Math.max(0, alike - 0.55) - seenLoss(r.style);
      if (value > bestValue) {
        bestValue = value;
        best = i;
      }
    });
    picks.push(...pool.splice(best, 1));
  }
  return picks;
}

export interface Recommendation<S extends ScoredStyle> {
  readonly dna: ScoredDna;
  /** About `count` varied best fits, best first. */
  readonly top: readonly Ranked<S>[];
  /** Every other style that may be used for this story, best first. */
  readonly more: readonly Ranked<S>[];
}

export function recommend<S extends ScoredStyle>(
  idea: string,
  styles: readonly S[],
  {
    count = recommendedCount,
    seen = [],
    ...options
  }: IdeaOptions & {
    readonly count?: number;
    /** The styles shown the last few times, newest first. */
    readonly seen?: readonly (readonly S[])[];
  } = {},
): Recommendation<S> {
  const dna = ideaDna(idea, options);
  const ranked = styles
    .flatMap((style) => {
      const result = score(dna, style);
      if (!result) return [];
      const subject = subjectPoints * (result.parts.genre - 0.25);
      return [{ style, score: result.score + subject, why: result.why }];
    })
    .sort((a, b) => b.score - a.score);
  const seenLoss = (style: S) => seenPoints[seen.findIndex((time) => time.includes(style))] ?? 0;
  const top = varied(ranked, count, seenLoss).sort((a, b) => b.score - a.score);
  const chosen = new Set(top.map((r) => r.style));
  return { dna, top, more: ranked.filter((r) => !chosen.has(r.style)) };
}
