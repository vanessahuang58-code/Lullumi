import { useAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useGlobalSearchParams, usePathname } from 'expo-router';
import { createContext, use, useEffect, useEffectEvent, useState, type ReactNode } from 'react';

import dayBeat from '@/assets/music/day-beat.mp3';
import dayTune from '@/assets/music/day-tune.mp3';
import nightBeat from '@/assets/music/night-beat.mp3';
import nightLullaby from '@/assets/music/night-lullaby.mp3';
import { useHydrated } from '@/ui/useHydrated';

import type { TimeOfDay } from './time';

/**
 * The music for each time of day: a beat on the app's own screens, and a far
 * quieter tune inside a story, well under the narrator. All are Lullumi's own,
 * made by `scripts/beats.py` and `scripts/music.py`, which record each at the
 * loudness it should play: iPhone browsers ignore a volume set here.
 */
const tracks: Readonly<Record<TimeOfDay, { readonly app: number; readonly story: number }>> = {
  day: { app: dayBeat, story: dayTune },
  night: { app: nightBeat, story: nightLullaby },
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
  const path = usePathname();
  const { story: madeStory } = useGlobalSearchParams<{ story?: string }>();
  // A story the family made opens on the story maker's page.
  const inStory = path === '/read' || (path === '/make' && madeStory !== undefined);
  const [player, setPlayer] = useState<AudioPlayer | undefined>(undefined);
  const { app, story } = tracks[mode];
  return (
    <Playing value={player}>
      {children}
      {hydrated && on ? (
        <>
          <Tune key={`${mode} app`} source={app} active={!inStory} onPlaying={setPlayer} />
          <Tune key={`${mode} story`} source={story} active={inStory} onPlaying={setPlayer} />
        </>
      ) : null}
    </Playing>
  );
}

/** Loops a track: fades it in while active (and tells it is the one playing), and out after. */
function Tune({
  source,
  active,
  onPlaying,
}: {
  readonly source: number;
  readonly active: boolean;
  readonly onPlaying: (player: AudioPlayer | undefined) => void;
}) {
  const player = useAudioPlayer(source);
  const tell = useEffectEvent(onPlaying);

  useEffect(() => {
    if (!active) return;
    startSilent(player);
    tell(player);
    // Browsers only start sound after a tap or a key, so try again on the first one.
    // A whole tap: iPhone browsers don't count a finger that has only touched down.
    const page = globalThis.document;
    const start = () => {
      stopWaiting();
      player.play();
    };
    const startOnTap = () => {
      page?.addEventListener('click', start, true);
      page?.addEventListener('keydown', start, true);
    };
    const stopWaiting = () => {
      page?.removeEventListener('click', start, true);
      page?.removeEventListener('keydown', start, true);
    };
    startOnTap();
    // Quiet while the phone is locked or another app or tab is open; back after,
    // unless the music had already stopped for lights off.
    let resting = false;
    const restWhileHidden = () => {
      if (page.hidden) {
        resting = player.playing;
        player.pause();
      } else if (resting) {
        resting = false;
        player.play();
        startOnTap();
      }
    };
    page?.addEventListener('visibilitychange', restWhileHidden);
    return () => {
      stopWaiting();
      page?.removeEventListener('visibilitychange', restWhileHidden);
      // A tune that goes away is released, so nothing may fade it after.
      tell(undefined);
    };
  }, [player, active]);

  useEffect(
    () => (active ? fade(player, 0, 1) : fade(player, player.volume, 0, () => player.pause())),
    [player, active],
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

/** Stops the music while `paused`, so a microphone hears only the child. */
export function useMusicPaused(paused: boolean): void {
  const player = use(Playing);
  useEffect(() => {
    if (!player || !paused) return;
    player.pause();
    return () => {
      const page = globalThis.document;
      if (!page?.hidden) player.play();
      // Listening ended in a hidden tab: stay quiet until the family is back.
      else page.addEventListener('visibilitychange', () => player.play(), { once: true });
    };
  }, [player, paused]);
}

/** How long the music takes to fade away once the lights go off. */
const fadeSeconds = 90;

/**
 * Fades the music out slowly while this is shown, then stops it, since iPhone
 * browsers can't fade; it comes back after.
 */
export function useMusicFadeOut(): void {
  const player = use(Playing);
  useEffect(() => {
    if (!player) return;
    const start = player.volume;
    let left = fadeSeconds;
    const timer = setInterval(() => {
      left -= 1;
      player.volume = (start * left) / fadeSeconds;
      if (left > 0) return;
      clearInterval(timer);
      player.pause();
    }, 1000);
    return () => {
      clearInterval(timer);
      player.volume = start;
      if (left === 0) player.play();
    };
  }, [player]);
}
