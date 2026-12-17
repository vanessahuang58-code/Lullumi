import { Endpoint, Entity } from '@data-client/endpoint';

import type { StarterStory } from '@/stories/starter';
import { loadSaved, save } from '@/storage/device';

import { storyMixer } from './mixer';
import {
  emptyNotebook,
  writeInNotebook,
  type MadeStory as MadeStoryValues,
  type Notebook,
  type StoryKind,
  type StoryMaker,
  type StoryRequest,
} from './types';

/**
 * Who makes stories. The free Story mixer today; swap in a live AI writer
 * here and every screen keeps working.
 */
export const storyMaker: StoryMaker = storyMixer;

/** A story the family made, saved on this device. */
export class MadeStory extends Entity {
  readonly id: string = '';
  readonly story!: StarterStory;
  readonly kind: StoryKind = 'silly';
  /** The idea's words the story used. */
  readonly heard: readonly string[] = [];

  static override key = 'MadeStory';
}

const storyName = (id: string) => `made-story:${id}`;
/** The child's freshness notebook. One child per device for now. */
const notebookName = 'story-notebook';

function savedNotebook(): Notebook {
  const saved = loadSaved<Notebook>(notebookName);
  return saved && Array.isArray(saved.recent) && Array.isArray(saved.combos)
    ? saved
    : emptyNotebook;
}

/** What the screen asks for; the notebook and the random seed are added here. */
export type MakeStoryInput = Omit<StoryRequest, 'notebook' | 'seed'>;

/**
 * Makes a new story from the family's idea, writes what it used in the
 * child's notebook, and saves the story so it can be opened again.
 */
export const makeStory = new Endpoint(
  async (input: MakeStoryInput) => {
    const notebook = savedNotebook();
    const seed = Math.floor(Math.random() * 2 ** 32);
    const made: MadeStoryValues = await storyMaker.make({ ...input, notebook, seed });
    save(notebookName, writeInNotebook(notebook, made.entry));
    const values = { id: made.story.id, story: made.story, kind: made.kind, heard: made.heard };
    save(storyName(values.id), values);
    return values;
  },
  { schema: MadeStory, name: 'makeStory', sideEffect: true },
);

/** A story made earlier on this device. */
export const getMadeStory = new Endpoint(
  async ({ id }: { id: string }) => {
    const saved = loadSaved<Pick<MadeStory, 'id' | 'story' | 'kind' | 'heard'>>(storyName(id));
    if (!saved?.story) throw Object.assign(new Error('No such story'), { status: 404 });
    return saved;
  },
  { schema: MadeStory, name: 'getMadeStory' },
);
