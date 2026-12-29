import { newSeed, seededRandom } from './random';
import { storyKinds, type StoryKind } from './types';

/** Words that point to a kind of story. */
const kindWords: Readonly<Record<StoryKind, readonly string[]>> = {
  bedtime: [
    'sleep',
    'sleepy',
    'bed',
    'bedtime',
    'night',
    'dream',
    'dreams',
    'tired',
    'yawn',
    'pillow',
    'goodnight',
    'lullaby',
    'cozy',
  ],
  mystery: [
    'mystery',
    'missing',
    'lost',
    'clue',
    'clues',
    'secret',
    'hidden',
    'detective',
    'strange',
    'disappeared',
    'vanished',
  ],
  galaxy: [
    'space',
    'planet',
    'planets',
    'rocket',
    'star',
    'stars',
    'galaxy',
    'moon',
    'comet',
    'alien',
    'aliens',
    'astronaut',
    'universe',
  ],
  teamwork: [
    'together',
    'team',
    'friends',
    'help',
    'helping',
    'build',
    'race',
    'share',
    'sharing',
    'rescue',
  ],
  silly: [
    'silly',
    'funny',
    'giggle',
    'laugh',
    'crazy',
    'weird',
    'wacky',
    'goofy',
    'joke',
    'upside',
  ],
};

/** The kind of story an idea's words point to most, if any. */
export function kindFrom(words: ReadonlySet<string>): StoryKind | undefined {
  let best: StoryKind | undefined;
  let bestCount = 0;
  for (const [kind, hints] of Object.entries(kindWords) as [StoryKind, readonly string[]][]) {
    const count = hints.filter((w) => words.has(w)).length;
    if (count > bestCount) {
      best = kind;
      bestCount = count;
    }
  }
  return best;
}

/**
 * The kind of story a typed idea points to, if any, worked out quickly while the child types.
 * The story mixer reads the idea more closely (readIdea in ideas.ts) and may still choose
 * another kind when this finds none.
 */
export function kindHint(idea: string): StoryKind | undefined {
  const words = new Set<string>();
  for (const word of idea.toLowerCase().match(/[a-z]+/g) ?? []) {
    words.add(word);
    words.add(word.replace(/s$/, ''));
  }
  return kindFrom(words);
}

/**
 * The kind Lumi picks for "Surprise me". A bedtime idea stays a bedtime story, and no other
 * idea turns into one, so the pictures' look the child picked always suits the story.
 */
export function surpriseKind(idea: string): StoryKind {
  if (kindHint(idea) === 'bedtime') return 'bedtime';
  const byDay = storyKinds.filter((kind) => kind !== 'bedtime');
  return seededRandom(newSeed()).pick(byDay);
}
