import Constants from 'expo-constants';
import { Platform } from 'react-native';

import {
  clipsFor,
  nightStep,
  type Clip,
  type NarrationManifest,
  type NarrationVoice,
} from './recorded';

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

/** Where the recordings are served: the site's own `narration/` folder. */
const folder = `${Constants.expoConfig?.experiments?.baseUrl ?? ''}/narration/`;

let manifest: NarrationManifest | undefined;
let loading: Promise<void> | undefined;
let loaded = false;

async function findRecordings(): Promise<void> {
  const response = await fetch(`${folder}manifest.json`);
  if (response.ok) manifest = (await response.json()) as NarrationManifest;
}

/** Fetches the list of recordings, once, and readies the player for the first tap. */
export function prepareNarration(): void {
  if (!hasRecordings || loading !== undefined || typeof fetch !== 'function') return;
  loading = findRecordings()
    .catch(() => undefined)
    .finally(() => {
      loaded = true;
    });
  document.addEventListener('click', unlock, { capture: true, once: true });
}

/** While the list of recordings is still on its way, the promise of it; else undefined. */
export function recordingsPending(): Promise<void> | undefined {
  return loaded ? undefined : loading;
}

/** The recordings that say `text` in the current voice, if all of it was recorded. */
export function recordingsFor(text: string): readonly Clip[] | undefined {
  return manifest && clipsFor(manifest, text, narration.name);
}

/**
 * The one audio element every clip plays through. Phone browsers only let an
 * element make sound once a tap has started it, and expo-audio makes a new
 * element for each clip, which would silence every clip after the first.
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
 * Plays clips one after another, in the voice for the time of day. `onDone`
 * runs after the last; `onError` if one cannot play. Neither runs if
 * `stopClips` stops them first. `onClip` runs as each clip begins to play.
 */
export function playClips(
  clips: readonly Clip[],
  {
    onDone,
    onError,
    onClip,
  }: {
    readonly onDone?: () => void;
    readonly onError?: () => void;
    readonly onClip?: () => void;
  },
): void {
  stopClips();
  const { voice, page, pages } = narration;
  const { rate, volume } = voice === 'night' ? nightStep(page, pages) : { rate: 1, volume: 1 };
  const urls = clips.map((clip) => `${folder}${voice}/${clip}.mp3`);
  const player = audio();
  let at = -1;

  const finish = (then?: () => void) => {
    player.onended = null;
    player.onerror = null;
    player.onplaying = null;
    stopCurrent = undefined;
    then?.();
  };
  const stop = () => {
    finish();
    player.pause();
  };
  const fail = () => {
    if (stopCurrent !== stop) return;
    stop();
    onError?.();
  };
  const playNext = () => {
    at += 1;
    const url = urls[at];
    if (url === undefined) {
      finish(onDone);
      return;
    }
    player.src = url;
    // Setting a source resets the rate to the default one.
    player.defaultPlaybackRate = rate;
    player.playbackRate = rate;
    // iPhones ignore this: there, only the device's own buttons set the volume.
    player.volume = volume;
    player.play().catch((error: unknown) => {
      // An AbortError only says that another clip, or a stop, came first.
      if (!(error instanceof DOMException && error.name === 'AbortError')) fail();
    });
    // Into the browser's cache, so there is no gap before the next sentence.
    const following = urls[at + 1];
    if (following !== undefined) void fetch(following).catch(() => undefined);
  };

  stopCurrent = stop;
  player.onended = playNext;
  player.onerror = fail;
  player.onplaying = () => onClip?.();
  playNext();
}

/** Stops recorded words mid-clip, without calling their `onDone`. */
export function stopClips(): void {
  stopCurrent?.();
}
