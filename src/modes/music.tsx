import { useAudioPlayer, type AudioPlayer } from 'expo-audio';
import { usePathname } from 'expo-router';
import { createContext, use, useEffect, useEffectEvent, useState, type ReactNode } from 'react';

import dayBeat from '@/assets/music/day-beat.mp3';
import dayTune from '@/assets/music/day-tune.mp3';
import nightBeat from '@/assets/music/night-beat.mp3';
import nightLullaby from '@/assets/music/night-lullaby.mp3';
import { useHydrated } from '@/ui/useHydrated';

import type { TimeOfDay } from './time';

interface Track {
  readonly source: number;
  /** How loud it plays, from 0 to 1. */
  readonly level: number;
}

/**
 * The music for each time of day: a beat on the app's own screens, and a
 * softer tune inside a story, low enough that the narrator stays clear. All
 * are Lullumi's own, made by `scripts/beats.py` and `scripts/music.py`.
 */
const tracks: Readonly<Record<TimeOfDay, { readonly app: Track; readonly story: Track }>> = {
  day: { app: { source: dayBeat, level: 0.28 }, story: { source: dayTune, level: 0.3 } },
  night: { app: { source: nightBeat, level: 0.18 }, story: { source: nightLullaby, level: 0.22 } },
};

/** The tune playing now, if music is on. */
const Playing = createContext<AudioPlayer | undefined>(undefined);

/**
 * Background music for the time of day and the place: opening a story fades
 * the beat into the story's tune, and leaving it fades the beat back in.
 * Players start only once the page runs: the web's pre-render has no sound.
 */
export function BackgroundMusic({
  mode,
  on,
  children,
}: {
  readonly mode: TimeOfDay;
  readonly on: boolean;
  readonly children: ReactNode;
}) {
  const hydrated = useHydrated();
  const inStory = usePathname() === '/read';
  const [player, setPlayer] = useState<AudioPlayer | undefined>(undefined);
  const { app, story } = tracks[mode];
  return (
    <Playing value={player}>
      {children}
      {hydrated && on ? (
        <>
          <Tune key={`${mode} app`} track={app} active={!inStory} onPlaying={setPlayer} />
          <Tune key={`${mode} story`} track={story} active={inStory} onPlaying={setPlayer} />
        </>
      ) : null}
    </Playing>
  );
}

/** Loops a track: fades it in while active (and tells it is the one playing), and out after. */
function Tune({
  track,
  active,
  onPlaying,
}: {
  readonly track: Track;
  readonly active: boolean;
  readonly onPlaying: (player: AudioPlayer | undefined) => void;
}) {
  const player = useAudioPlayer(track.source);
  const tell = useEffectEvent(onPlaying);
  const { level } = track;

  useEffect(() => {
    if (!active) return;
    startSilent(player);
    tell(player);
    // Browsers only start sound after a tap or a key, so try again on the first one.
    const start = () => player.play();
    const page = globalThis.document;
    page?.addEventListener('pointerdown', start, { once: true });
    page?.addEventListener('keydown', start, { once: true });
    return () => {
      page?.removeEventListener('pointerdown', start);
      page?.removeEventListener('keydown', start);
      // A tune that goes away is released, so nothing may fade it after.
      tell(undefined);
    };
  }, [player, active]);

  useEffect(
    () => (active ? fade(player, 0, level) : fade(player, player.volume, 0, () => player.pause())),
    [player, active, level],
  );

  return null;
}

/** Starts a tune looping, with no sound yet: the fade brings it up. */
function startSilent(player: AudioPlayer): void {
  player.loop = true;
  player.volume = 0;
  player.play();
}

/** Moving between the app's music and a story's takes about a second. */
const switchSteps = 20;
const switchStepMs = 50;

/** Slides a tune's volume from one level to another. Returns how to stop it early. */
function fade(player: AudioPlayer, from: number, to: number, done?: () => void): () => void {
  let step = 0;
  const timer = setInterval(() => {
    step += 1;
    player.volume = from + ((to - from) * step) / switchSteps;
    if (step < switchSteps) return;
    clearInterval(timer);
    done?.();
  }, switchStepMs);
  return () => clearInterval(timer);
}

/** How long the music takes to fade away once the lights go off. */
const fadeSeconds = 90;

/** Fades the music out slowly while this is shown; it comes back after. */
export function useMusicFadeOut(): void {
  const player = use(Playing);
  useEffect(() => {
    if (!player) return;
    const start = player.volume;
    let left = fadeSeconds;
    const timer = setInterval(() => {
      left -= 1;
      player.volume = (start * left) / fadeSeconds;
      if (left === 0) clearInterval(timer);
    }, 1000);
    return () => {
      clearInterval(timer);
      player.volume = start;
    };
  }, [player]);
}
