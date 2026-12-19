import { useAudioPlayer, type AudioPlayer } from 'expo-audio';
import { createContext, use, useEffect, useEffectEvent, useState, type ReactNode } from 'react';

import dayTune from '@/assets/music/day-tune.mp3';
import nightLullaby from '@/assets/music/night-lullaby.mp3';
import { useHydrated } from '@/ui/useHydrated';

import type { TimeOfDay } from './time';

/** How loud each tune plays under the story: soft, so the narrator stays clear. */
const volume: Readonly<Record<TimeOfDay, number>> = { day: 0.3, night: 0.22 };

/** The tune playing now, if music is on. */
const Playing = createContext<AudioPlayer | undefined>(undefined);

/**
 * Background music for the time of day: a slow music-box lullaby at night, a
 * bouncy tune by day. Both are Lullumi's own, made by `scripts/music.py`.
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
  const [player, setPlayer] = useState<AudioPlayer | undefined>(undefined);
  return (
    <Playing value={player}>
      {children}
      {hydrated && on ? <Tune mode={mode} onPlaying={setPlayer} /> : null}
    </Playing>
  );
}

/** Plays the tune for the time of day while it is shown, and tells which one plays. */
function Tune({
  mode,
  onPlaying,
}: {
  readonly mode: TimeOfDay;
  readonly onPlaying: (player: AudioPlayer | undefined) => void;
}) {
  const night = useAudioPlayer(nightLullaby);
  const day = useAudioPlayer(dayTune);
  const player = mode === 'night' ? night : day;
  const other = mode === 'night' ? day : night;
  const tell = useEffectEvent(onPlaying);

  useEffect(() => {
    other.pause();
    play(player, volume[mode]);
    tell(player);
    // Browsers only start sound after a tap or a key, so try again on the first one.
    const start = () => player.play();
    const page = globalThis.document;
    page?.addEventListener('pointerdown', start, { once: true });
    page?.addEventListener('keydown', start, { once: true });
    return () => {
      page?.removeEventListener('pointerdown', start);
      page?.removeEventListener('keydown', start);
      player.pause();
      tell(undefined);
    };
  }, [player, other, mode]);

  return null;
}

/** Plays a tune round and round, at a volume. */
function play(player: AudioPlayer, level: number): void {
  player.loop = true;
  player.volume = level;
  player.play();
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
