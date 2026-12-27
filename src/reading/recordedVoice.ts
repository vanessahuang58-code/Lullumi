import Constants from 'expo-constants';
import { Platform } from 'react-native';

import type { TimeOfDay } from '@/modes/time';

import {
  lineFile,
  nameFile,
  nameSlot,
  nightStep,
  partsFor,
  slottedSentences,
  type Clip,
  type Part,
  type Pieces,
  type RecordedNames,
} from './recorded';
import { recordingOf } from './stitch';

/** Who is being read to and how: the time of day, the child's name and the page. */
export interface Narration {
  readonly time: TimeOfDay;
  readonly name: string;
  /** The page showing and how many there are, so night's voice settles as the book goes on. */
  readonly page: number;
  readonly pages: number;
}

/** By day, with no name. */
const plain: Narration = { time: 'day', name: '', page: 0, pages: 1 };

let narration = plain;

/** Tells the storyteller the time of day, the child's name and the page, or goes back to plain. */
export function narrateAs(next = plain): void {
  narration = next;
}

/** Only the website serves the recordings; the iPhone app and the export use the device's voice. */
const hasRecordings = Platform.OS === 'web' && typeof document !== 'undefined';

const folder = `${Constants.expoConfig?.experiments?.baseUrl ?? ''}/narration/`;

/**
 * What is known to be recorded, from the files fetched so far. It lives here, not
 * in the store, because `say` runs outside React and needs it at once, in a tap.
 */
const lines = new Map<string, Pieces>();
/** The list of names, small beside the recordings of them. */
const namesFile = 'names.json';
let names: RecordedNames = { names: [], namesPerFile: 1 };

/** How long a file may take before it counts as failed, and the device reads. */
export const fetchMs = 15_000;

/** Files that arrived, and those on their way. */
const fetched = new Set<string>();
const fetching = new Map<string, Promise<void>>();

/** Fetches a file once and hands it to `keep`. One that fails is fetched again when next asked for. */
function fetchOnce(file: string, keep: (content: unknown) => void): Promise<void> {
  const current = fetching.get(file);
  if (current !== undefined) return current;
  const slow = new AbortController();
  const timer = setTimeout(() => slow.abort(), fetchMs);
  const loading = fetch(folder + file, { signal: slow.signal })
    .then(async (response) => {
      if (!response.ok) return;
      keep(await response.json());
      fetched.add(file);
    })
    .catch(() => undefined)
    .finally(() => {
      clearTimeout(timer);
      fetching.delete(file);
    });
  fetching.set(file, loading);
  return loading;
}

const keepLines = (content: unknown) => {
  for (const [sentence, pieces] of Object.entries(content as Readonly<Record<string, Pieces>>)) {
    lines.set(sentence, pieces);
  }
};

let listening = false;

/**
 * Readies the player for the first tap, and fetches what tells how `text` was
 * recorded. Text `asWritten` still has `{name}` where the child's name goes, so
 * a sentence with the same name as a word of the story can be fetched without
 * telling the site that it is the child's. Returns the promise of what is still
 * on its way, or undefined if there is nothing to wait for.
 */
export function prepareNarration(text: string, asWritten = false): Promise<void> | undefined {
  if (!hasRecordings || typeof fetch !== 'function') return undefined;
  if (!listening) document.addEventListener('click', unlock, { capture: true, once: true });
  listening = true;

  const needed = slottedSentences(text, narration.name);
  if (asWritten) needed.push(...slottedSentences(text, ''));
  const waiting = [...new Set(needed.map(lineFile))]
    .filter((file) => !fetched.has(file))
    .map((file) => fetchOnce(file, keepLines));
  if (needed.some((sentence) => sentence.includes(nameSlot))) {
    if (!fetched.has(namesFile)) {
      waiting.push(
        fetchOnce(namesFile, (content) => {
          names = content as RecordedNames;
          warmName();
        }),
      );
    } else warmName();
  }
  return waiting.length === 0 ? undefined : Promise.all(waiting).then(() => undefined);
}

/** Has the browser keep the file with the child's name, the biggest one, before a page needs it. */
function warmName(): void {
  const file = nameFile(names, narration.name);
  if (file !== undefined && !fetched.has(`heart/${file}`)) {
    void fetchOnce(`heart/${file}`, () => undefined);
  }
}

/** What says `text`, in order: recordings where there are any, else words for the device. */
export function partsOf(text: string): readonly Part[] {
  return partsFor({ lines, ...names }, text, narration.name);
}

/**
 * The one audio element all recordings play through. Phone browsers only let an
 * element make sound once a tap has started it, and expo-audio makes a new
 * element for each sound, which would silence every page after the first.
 */
let element: HTMLAudioElement | undefined;
const audio = () => (element ??= new Audio());

/** An empty recording. */
const silence =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

/** Starts the audio element during a tap, so it may play later without one. */
function unlock(): void {
  if (clipsPlaying()) return;
  const player = audio();
  player.src = silence;
  void player.play().catch(() => undefined);
}

let stopCurrent: (() => void) | undefined;

/** Whether recorded words are playing now. */
export function clipsPlaying(): boolean {
  return stopCurrent !== undefined;
}

/** How long the recordings may take to load before the device reads instead. */
const loadMs = 8_000;

/**
 * Plays clips as one recording, settling down at night. `onDone`
 * runs at the end; `onError` if they can't load or play. Neither runs if
 * `stopClips` stops them first. `onTalking` runs often while they play.
 */
export function playClips(
  clips: readonly Clip[],
  {
    onDone,
    onError,
    onTalking,
  }: {
    readonly onDone?: () => void;
    readonly onError?: () => void;
    readonly onTalking?: () => void;
  },
): void {
  stopClips();
  const { time, page, pages } = narration;
  const { rate, volume } = time === 'night' ? nightStep(page, pages) : { rate: 1, volume: 1 };
  const player = audio();
  const loading = new AbortController();
  const slow = setTimeout(() => loading.abort(), loadMs);
  let url: string | undefined;

  const stop = () => {
    clearTimeout(slow);
    loading.abort();
    player.onended = null;
    player.onerror = null;
    player.ontimeupdate = null;
    player.pause();
    if (url !== undefined) URL.revokeObjectURL(url);
    stopCurrent = undefined;
  };
  /** Ends this recording, unless something else already did. */
  const finish = (then?: () => void) => {
    if (stopCurrent !== stop) return;
    stop();
    then?.();
  };
  stopCurrent = stop;

  recordingOf(clips, `${folder}heart/`, volume, loading.signal)
    .then((recording) => {
      if (stopCurrent !== stop) return;
      clearTimeout(slow);
      url = URL.createObjectURL(recording);
      player.src = url;
      // Setting a source resets the rate to the default one.
      player.defaultPlaybackRate = rate;
      player.playbackRate = rate;
      player.onended = () => finish(onDone);
      player.onerror = () => finish(onError);
      player.ontimeupdate = () => onTalking?.();
      return player.play();
    })
    .catch(() => finish(onError));
}

/** Stops recorded words, without calling their `onDone`. */
export function stopClips(): void {
  stopCurrent?.();
}
