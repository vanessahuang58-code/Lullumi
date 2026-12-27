import { Endpoint } from '@data-client/endpoint';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import type { TimeOfDay } from '@/modes/time';

import {
  nameClip,
  nightStep,
  partsFor,
  type Clip,
  type NarrationManifest,
  type Part,
} from './recorded';
import { recordingOf } from './stitch';

/** Who is being read to and how: the time of day, the child's name and the page. */
export interface Narration {
  readonly time: TimeOfDay;
  readonly name: string;
  /** The recorded name to say for it, where a grown-up picked how it sounds. */
  readonly nameSound?: string;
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

/** The list of recordings and the folder they are served from. */
interface Recordings {
  readonly folder: string;
  readonly manifest: NarrationManifest;
}

/** The list of recordings; a slow one is given up on, so the device can read. */
export const getRecordings = new Endpoint(
  async (): Promise<Recordings> => {
    const folder = `${Constants.expoConfig?.experiments?.baseUrl ?? ''}/narration/`;
    const response = await fetch(`${folder}manifest.json`, {
      signal: AbortSignal.timeout?.(20_000),
    });
    if (!response.ok) throw new Error('No recordings on this site');
    return { folder, manifest: (await response.json()) as NarrationManifest };
  },
  { name: 'getRecordings', dataExpiryLength: Infinity },
);

let recordings: Recordings | undefined;
let loading: Promise<void> | undefined;

/**
 * Gets the list of recordings through `load` and readies the player for the
 * first tap. A book opened after a failure tries again.
 */
export function prepareNarration(load: () => Promise<Recordings>): void {
  if (
    !hasRecordings ||
    typeof fetch !== 'function' ||
    recordings !== undefined ||
    loading !== undefined
  )
    return;
  loading = load()
    .then((found) => {
      recordings = found;
    })
    .catch(() => undefined)
    .finally(() => {
      loading = undefined;
    });
  document.addEventListener('click', unlock, { capture: true, once: true });
}

/** While the list of recordings is still on its way, the promise of it; else undefined. */
export function recordingsPending(): Promise<void> | undefined {
  return loading;
}

/** What says `text`, in order; without a list of recordings, the device says it all. */
export function partsOf(text: string): readonly Part[] {
  return recordings
    ? partsFor(recordings.manifest, text, narration.name, narration.nameSound)
    : [{ words: text }];
}

/** Says a recorded name on its own, plainly; false if there is no recording of it. */
export function sayName(slug: string): boolean {
  const clip = recordings && nameClip(recordings.manifest, slug);
  if (clip) playClips([clip], {});
  return clip !== undefined;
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
  if (!recordings) return onError?.();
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

  recordingOf(clips, `${recordings.folder}heart/`, volume, loading.signal)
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
