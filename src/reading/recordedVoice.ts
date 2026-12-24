import { Endpoint } from '@data-client/endpoint';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import {
  clipsFor,
  nightStep,
  type Clip,
  type NarrationManifest,
  type NarrationVoice,
} from './recorded';
import { recordingOf } from './stitch';

/** Who is being read to and how: the voice, the child's name and the page. */
export interface Narration {
  readonly voice: NarrationVoice;
  readonly name: string;
  /** The page showing and how many there are, so night's voice settles as the book goes on. */
  readonly page: number;
  readonly pages: number;
}

let narration: Narration = { voice: 'day', name: '', page: 0, pages: 1 };

/** Tells the storyteller the voice, the child's name and the page; the reader calls it. */
export function narrateAs(next: Narration): void {
  narration = next;
}

/** Only the website serves the recordings; the iPhone app and the export use the device's voice. */
const hasRecordings = Platform.OS === 'web' && typeof document !== 'undefined';

/**
 * Where the recordings may be: this site's own `narration/`, or for a
 * pull-request preview the live site's, because `share-assets.mjs` leaves
 * recordings the live site already has out of a preview.
 */
const sites = (() => {
  const own = Constants.expoConfig?.experiments?.baseUrl ?? '';
  return [...new Set([own, own.replace(/\/pr-preview\/.*$/, '')])];
})();

/** The list of recordings and the folder they are served from. */
interface Recordings {
  readonly folder: string;
  readonly manifest: NarrationManifest;
}

/** The list of recordings; a slow one is given up on, so the device can read. */
export const getRecordings = new Endpoint(
  async (): Promise<Recordings> => {
    for (const site of sites) {
      const folder = `${site}/narration/`;
      try {
        const response = await fetch(`${folder}manifest.json`, {
          signal: AbortSignal.timeout?.(5_000),
        });
        if (response.ok) return { folder, manifest: (await response.json()) as NarrationManifest };
      } catch {
        // Too slow or unreachable: the next site may still have them.
      }
    }
    throw new Error('No recordings on this site');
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

/** The recordings that say `text` in the current voice, if all of it was recorded. */
export function recordingsFor(text: string): readonly Clip[] | undefined {
  return recordings && clipsFor(recordings.manifest, text, narration.name);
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
 * Plays clips as one recording, in the voice for the time of day. `onDone`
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
  const { voice, page, pages } = narration;
  const { rate, volume } = voice === 'night' ? nightStep(page, pages) : { rate: 1, volume: 1 };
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

  recordingOf(clips, `${recordings.folder}${voice}/`, volume, loading.signal)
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
