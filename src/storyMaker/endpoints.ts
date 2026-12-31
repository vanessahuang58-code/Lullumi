import { Collection, Endpoint, Entity, Invalidate } from '@data-client/endpoint';

import { isTrying } from '@/account/accounts';
import { getAccount } from '@/account/session';
import { styleForStory } from '@/artStyles/forStory';
import { looksSeen, noteLooks } from '@/artStyles/looksSeen';
import { today } from '@/family/days';
import type { StarterStory } from '@/stories/starter/types';
import type { TimeOfDay } from '@/modes/time';
import { bookmarkName } from '@/reader/settings';
import { findWorry } from '@/safety/worry';
import { loadTopics, loadTrueBookWriter } from '@/facts/load';
import { forget, loadSaved, save } from '@/storage/device';
import { savedStreak, spendExtra, Streak } from '@/streak/streak';

import { countStory, DailyLimit, storyIsLeft } from './dailyLimit';
import { storyPlan } from './plan';
import { toldIdea } from './sparks';
import type { Habitat } from './ingredients';
import { newSeed, seededRandom } from './random';
import { blockedIn } from './storyText';
import {
  emptyNotebook,
  writeInNotebook,
  type MadeStory as MadeStoryValues,
  type Notebook,
  type NotebookEntry,
  type StoryFriend,
  type StoryKind,
  type StoryMaker,
  type StoryRequest,
} from './types';

/** The mixer, loaded on first use, so its story parts stay out of the app's first download. */
const mixer = () => import('./mixer').then((m) => m.storyMixer);

/**
 * Who makes stories. The free Story mixer today; swap in a live AI writer
 * here and every screen keeps working.
 */
export const storyMaker: StoryMaker = {
  make: async (request) => (await mixer()).make(request),
  prepare: async () => (await mixer()).prepare?.(),
};

/** Starts loading the story maker and its word list, so a story comes quicker when asked for. */
export function getStoryMakerReady(): void {
  // A failure here is fine: making tries again.
  void storyMaker.prepare?.().catch(() => {});
}

/** Tries again before giving up when a made story has a blocked word. */
const safeTries = 5;

/** A story the family made, saved on this device. */
export class MadeStory extends Entity {
  readonly id: string = '';
  readonly story!: StarterStory;
  /** The kind of made-up story, or a true book (`src/facts/`). */
  readonly kind: StoryKind | 'true' = 'silly';
  /** The idea's words the story used. */
  readonly heard: readonly string[] = [];
  /** The kind of place it happens, for its pictures. */
  readonly place?: Habitat;
  /** The art style of its pictures: a style's number in src/artStyles/catalog.json. */
  readonly pictureStyle?: number;
  /** Who the child meets in it, for its pictures; none for stories made before this was kept. */
  readonly friends: readonly StoryFriend[] = [];
  /**
   * Made beside the note that an AI service paints it (`paintingPromise.beside`).
   * Stories made before that note existed have none.
   */
  readonly toldOfPainting: boolean = false;
  /** The time of day it was made in, which it always opens in; none for stories made before this was kept. */
  readonly time?: TimeOfDay;

  static override key = 'MadeStory';
}

const storyName = (id: string) => `made-story:${id}`;
/** The made stories this device keeps, newest first. */
const storyListName = 'made-stories';
/**
 * How many made stories a device keeps (about 20 KB each): a month or more at
 * the plans' daily limits. Capped so browser storage never fills up and the freshness notebook can always be saved. Older ones
 * are let go of to make room.
 */
export const keptStories = 90;

function savedIds(): readonly string[] {
  const saved = loadSaved<string[]>(storyListName);
  return Array.isArray(saved) ? saved : [];
}

type SavedStory = Pick<MadeStory, 'id' | 'story' | 'kind' | 'heard' | 'place' | 'pictureStyle'> &
  Partial<Pick<MadeStory, 'friends' | 'toldOfPainting' | 'time'>>;

/** Where the device keeps a story's painted pages, and how their child was described. */
export const picturesName = (id: string) => `made-pictures:${id}`;
export const starName = (id: string) => `made-pictures-child:${id}`;

/** A saved story, or undefined when it is gone or can't be read. */
function savedStory(id: string): SavedStory | undefined {
  const saved = loadSaved<SavedStory>(storyName(id));
  return saved?.story ? saved : undefined;
}

/** Adds a story to the device's list, letting go of the oldest past `keptStories`; returns those. */
function keepStory(id: string): readonly string[] {
  const ids = [id, ...savedIds()];
  const gone = ids.slice(keptStories);
  for (const old of gone) {
    forget(storyName(old));
    forget(bookmarkName(old));
    forget(picturesName(old));
    forget(starName(old));
  }
  save(storyListName, ids.slice(0, keptStories));
  return gone;
}

/** Every story made on this device, newest first. */
export const getMadeStories = new Endpoint(
  async () => savedIds().flatMap((id) => savedStory(id) ?? []),
  { schema: new Collection([MadeStory]), name: 'getMadeStories' },
);

/** The child's freshness notebook. One child per device for now. */
const notebookName = 'story-notebook';

function savedNotebook(): Notebook {
  const saved = loadSaved<Notebook>(notebookName);
  return saved && Array.isArray(saved.recent) && Array.isArray(saved.combos)
    ? saved
    : emptyNotebook;
}

/** What the screen asks for; the notebook is added here. */
export type MakeStoryInput = Omit<StoryRequest, 'notebook'> & {
  /** The art style the family picked; the story's best fit is saved when it doesn't suit it. */
  readonly pictureStyle?: number;
  /** The time of day the app is in. */
  readonly time: TimeOfDay;
};

class NoStoryLeftError extends Error {
  override message = 'No new story is left to make';
}

/**
 * Makes a book with `make`, counts it toward the day's limit, and saves it on
 * the shelf. Rejects once the day's new stories, or a trying family's free one, are made.
 */
async function makeAndKeep(
  time: TimeOfDay,
  make: () => Promise<
    Pick<SavedStory, 'kind' | 'heard' | 'place'> &
      Partial<Pick<SavedStory, 'pictureStyle' | 'friends'>> &
      Pick<MadeStoryValues, 'story'>
  >,
  onKeep?: () => void,
) {
  // Asked before making, so the second check below waits for nothing.
  const account = await getAccount();
  const trying = isTrying(account.signedIn);
  const isLeft = () => {
    const on = today();
    const { most } = storyPlan(account, on);
    return storyIsLeft({ on, trying, most: most + (savedStreak().extra ? 1 : 0) });
  };
  if (!isLeft()) throw new NoStoryLeftError();
  const made = await make();
  // Again, now that nothing below waits: another tab may have made the last one meanwhile.
  if (!isLeft()) throw new NoStoryLeftError();
  onKeep?.();
  const id = newStoryId();
  const values = {
    id,
    story: { ...made.story, id },
    kind: made.kind,
    heard: made.heard,
    place: made.place,
    pictureStyle: made.pictureStyle,
    friends: made.friends ?? [],
    toldOfPainting: true,
    time,
  };
  const gone = keepStory(values.id).map((old) => ({ id: old }));
  save(storyName(values.id), values);
  const limit = countStory(trying);
  // The plan's own stories go first, so the extra one can wait for another day.
  const usedExtra = !trying && limit.made > storyPlan(account, limit.day).most;
  const streak = usedExtra ? spendExtra() : { id: 'streak', ...savedStreak() };
  return { made: values, limit, gone, streak };
}

const madeSchema = {
  made: getMadeStories.schema.unshift,
  limit: DailyLimit,
  streak: Streak,
  gone: [new Invalidate(MadeStory)],
};

/** Makes a new story from the family's idea, and writes what it used in the child's notebook. */
export const makeStory = new Endpoint(
  ({ pictureStyle, time, ...input }: MakeStoryInput) => {
    let entry: NotebookEntry;
    return makeAndKeep(
      time,
      async () => {
        const made = await makeSafely(input);
        entry = made.entry;
        const seen = looksSeen();
        const look = styleForStory(
          toldIdea(input.idea, input.spark),
          {
            title: made.story.title,
            bedtime: made.kind === 'bedtime' || made.story.mood === 'bedtime',
            scenes: made.story.scenes,
          },
          pictureStyle,
          seen,
        );
        // No picker showed this one: the front page has none, or the pick didn't suit the story.
        if (look !== pictureStyle) noteLooks([look], seen);
        return { ...made, pictureStyle: look };
      },
      // Read the notebook again: another story may have been made meanwhile.
      () => save(notebookName, writeInNotebook(savedNotebook(), entry)),
    );
  },
  { schema: madeSchema, name: 'makeStory', sideEffect: true },
);

/** Every topic a true book can be about. */
export const getTopics = new Endpoint(loadTopics, {
  name: 'getTopics',
  dataExpiryLength: Infinity,
});

export interface TrueBookInput {
  /** A topic's id. */
  readonly topic: string;
  /** The ids of what the child wonders about most, which come first. */
  readonly wonders: readonly string[];
  /** The time of day the app is in. */
  readonly time: TimeOfDay;
}

/** Makes a true book from the fact library. */
export const makeTrueBook = new Endpoint(
  ({ topic: id, wonders, time }: TrueBookInput) =>
    makeAndKeep(time, async () => {
      const [topics, writeTrueBook] = await Promise.all([loadTopics(), loadTrueBookWriter()]);
      const topic = topics.find((one) => one.id === id);
      if (!topic) throw new Error(`No facts about ${id}`);
      return writeTrueBook(topic, wonders, seededRandom(newSeed()));
    }),
  { schema: madeSchema, name: 'makeTrueBook', sideEffect: true },
);

/** A name for a new story: the time it was made, plus random letters so two made at once differ. */
function newStoryId(): string {
  return `made-${Date.now().toString(36)}-${Math.floor(Math.random() * 36 ** 4).toString(36)}`;
}

/**
 * Asks the story maker for a story and checks every word of it against the
 * blocked-words list, whoever wrote it. A live AI writer can slip; the mixer
 * should never, so a miss here is a bug in its parts.
 */
async function makeSafely(input: Omit<StoryRequest, 'notebook'>): Promise<MadeStoryValues> {
  const notebook = savedNotebook();
  // The screen answers a worrying idea with a kind note and the grown-ups' note; should one
  // still get here, no story tells it.
  const idea = findWorry(input.idea) ? '' : input.idea;
  for (let i = 0; i < safeTries; i++) {
    const made = await storyMaker.make({ ...input, idea, notebook });
    if (!blockedIn(made.story).length) return made;
  }
  throw new Error('Could not make a story with only kind words');
}

/** A story made earlier on this device. */
export const getMadeStory = new Endpoint(
  async ({ id }: { id: string }) => {
    const saved = savedStory(id);
    if (!saved) throw Object.assign(new Error('No such story'), { status: 404 });
    return saved;
  },
  { schema: MadeStory, name: 'getMadeStory' },
);
