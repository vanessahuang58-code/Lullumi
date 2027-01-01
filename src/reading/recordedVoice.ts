import Constants from 'expo-constants';
import { Platform } from 'react-native';

import type { TimeOfDay } from '@/modes/time';

import { fetchOnce } from './fetchOnce';
import {
  hintWithWord,
  lineFile,
  listedAs,
  nameFile,
  nameSlot,
  nameSlug,
  nameSlots,
  nightStep,
  partsFor,
  slottedSentences,
  type Clip,
  type Part,
  type Pieces,
  type RecordedNames,
} from './recorded';
import { namesIn, recordingOf } from './stitch';

/** Who is being read to and how: the time of day, the child's name and the page. */
export interface Narration {
  readonly time: TimeOfDay;
  readonly name: string;
  /** The recorded name to say for it, where a grown-up picked how it sounds. */
  readonly nameSound?: string;
  /** The page showing and how many there are, so night's voice settles as the book goes on. */
  readonly page: number;
  readonly pages: number;
  /** How loud the night has settled to, from 1; left out, 1. Only the loudness changes. */
  readonly loudness?: number;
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

/** How long a list, or then a page's recordings, may take to load before the device reads. */
export const loadMs = 15_000;

/** The files that arrived. */
const fetched = new Set<string>();

/** Fetches a file unless it is here already, and hands it to `keep`. A failure leaves it for later. */
async function fetchList(file: string, keep: (content: unknown) => void): Promise<void> {
  try {
    keep(await fetchOnce(folder + file, loadMs));
    fetched.add(file);
  } catch {
    // The device reads these words, and the next page or tap tries again.
  }
}

const keepLines = (content: unknown) => {
  for (const [sentence, pieces] of Object.entries(content as Readonly<Record<string, Pieces>>)) {
    lines.set(sentence, pieces);
  }
};

const keepNames = (content: unknown) => {
  names = content as RecordedNames;
};

let listening = false;

/** Readies the player for the first tap, so that a page opened by it can talk by itself. */
export function readyForTap(): void {
  if (!hasRecordings || listening) return;
  document.addEventListener('click', unlock, { capture: true, once: true });
  listening = true;
}

/**
 * Readies the player for the first tap, and fetches what tells how `text` was
 * recorded. Text `asWritten` still has `{name}` where the child's name goes, so
 * a sentence with the same name as a word of the story can be fetched without
 * telling the site that it is the child's. Returns the promise of what is still
 * on its way, or undefined if there is nothing to wait for.
 */
export function prepareNarration(text: string, asWritten = false): Promise<void> | undefined {
  if (!hasRecordings || typeof fetch !== 'function') return undefined;
  readyForTap();

  const needed = slottedSentences(text, narration.name);
  if (asWritten) needed.push(...slottedSentences(text, ''));
  const listed = needed.flatMap((sentence) => [
    ...listedAs(sentence),
    ...(hintWithWord(sentence) ?? []),
  ]);
  const waiting = [...new Set(listed.map(lineFile))]
    .filter((file) => !fetched.has(file))
    .map((file) => fetchList(file, keepLines));
  if (!fetched.has(namesFile) && needed.some((sentence) => sentence.includes(nameSlot))) {
    waiting.push(fetchList(namesFile, keepNames));
  }
  return waiting.length === 0 ? undefined : Promise.all(waiting).then(() => undefined);
}

/** Fetches the recordings of the child's name, by far the biggest files, before a page needs them. */
export async function prepareName(): Promise<void> {
  if (!hasRecordings || typeof fetch !== 'function') return;
  if (!fetched.has(namesFile)) await fetchList(namesFile, keepNames);
  const name = narration.nameSound ?? narration.name;
  // One at a time, so the most common one is there first.
  for (const slot of nameSlots) {
    const file = nameFile(names, name, slot);
    if (file !== undefined) await namesIn(`${folder}heart/${file}`).catch(() => undefined);
  }
}

/** What says `text`, in order: recordings where there are any, else words for the device. */
export function partsOf(text: string): readonly Part[] {
  return partsFor({ lines, ...names }, text, narration.name, narration.nameSound);
}

/** Says a recorded name on its own, plainly, or runs `onError` if there is no recording of it. */
export function sayName(name: string, onError: () => void): void {
  const file = nameFile(names, name, `${nameSlot}.`);
  if (file === undefined) onError();
  else playClips([{ file, key: `${nameSlug(name)}-end`, pause: 0 }], { onError });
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
    speed = 1,
  }: {
    readonly onDone?: () => void;
    readonly onError?: () => void;
    readonly onTalking?: () => void;
    /** Below 1 to play slower than recorded. */
    readonly speed?: number;
  },
): void {
  stopClips();
  const { time, page, pages, loudness = 1 } = narration;
  const step = time === 'night' ? nightStep(page, pages) : { rate: 1, volume: 1 };
  const { rate } = step;
  const volume = step.volume * loudness;
  const player = audio();
  const loading = new AbortController();
  const slow = setTimeout(() => finish(onError), loadMs);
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
      player.defaultPlaybackRate = rate * speed;
      player.playbackRate = rate * speed;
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
