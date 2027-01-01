import { Asset } from 'expo-asset';
import { useAudioPlayer } from 'expo-audio';
import { useGlobalSearchParams, usePathname } from 'expo-router';
import {
  createContext,
  use,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import dayBeat from '@/assets/music/day-beat.mp3';
import dayTune from '@/assets/music/day-tune.mp3';
import nightBeat from '@/assets/music/night-beat.mp3';
import nightDrift from '@/assets/music/night-drift.mp3';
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

/** What a playing tune lets the screens do: turn it down, stop it, start it again. */
interface PlayingTune {
  volume: number;
  play(): void;
  pause(): void;
}

/** The tune playing now, if music is on. */
const Playing = createContext<PlayingTune | undefined>(undefined);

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
  const [player, setPlayer] = useState<PlayingTune | undefined>(undefined);
  const { app, story } = tracks[mode];
  // Night stories settle into calmer music as the night goes on, where the page can mix sound.
  const settling = mode === 'night' && canMix();
  return (
    <Playing value={player}>
      {children}
      {hydrated && on ? (
        <>
          <Tune key={`${mode} app`} source={app} active={!inStory} onPlaying={setPlayer} />
          {settling ? (
            <NightStoryTune key="night story mixed" active={inStory} onPlaying={setPlayer} />
          ) : (
            <Tune key={`${mode} story`} source={story} active={inStory} onPlaying={setPlayer} />
          )}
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
  readonly onPlaying: (player: PlayingTune | undefined) => void;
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
function startSilent(player: ReturnType<typeof useAudioPlayer>): void {
  player.loop = true;
  player.volume = 0;
  player.play();
}

/** Moving between the app's music and a story's takes about a second. */
const switchSteps = 20;
const switchStepMs = 50;

/** Slides a tune's volume from one level to another. Returns how to stop it early. */
function fade(player: PlayingTune, from: number, to: number, done?: () => void): () => void {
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

/**
 * How calm the night's story music is, from 0 (the lullaby) to 1 (the calmest
 * hush of the night's end). The book being read sets it.
 */
let calm = 0;
const calmWatchers = new Set<() => void>();

function watchCalm(changed: () => void): () => void {
  calmWatchers.add(changed);
  return () => calmWatchers.delete(changed);
}

/** Settles the night's music to `depth` (from 0 to 1) while the reader shows; back to 0 after. */
export function useCalmMusic(depth: number): void {
  useEffect(() => {
    calm = depth;
    calmWatchers.forEach((changed) => changed());
  }, [depth]);
  useEffect(
    () => () => {
      calm = 0;
      calmWatchers.forEach((changed) => changed());
    },
    [],
  );
}

/** How much quieter the night's music is by the end of the night. */
const calmQuieter = 0.4;
/** Seconds a change of calm takes to be heard: slow, so no one notices a step. */
const calmSeconds = 8;

let context: AudioContext | undefined;

/** Whether the browser can mix sound in the page. */
function canMix(): boolean {
  return typeof window !== 'undefined' && typeof window.AudioContext === 'function';
}

/** Tells an iPhone what the page's sound is for. In silent mode it mutes mixed sound unless it is playback. */
function callPage(type: 'auto' | 'playback') {
  const session = (navigator as { audioSession?: { type: string } }).audioSession;
  if (session) session.type = type;
}

/**
 * The page's sound mixer, made the first time a night story plays. iPhone
 * browsers ignore a volume set on a song, but follow this mixer's.
 */
function pageMixer(): AudioContext {
  if (context) return context;
  context = new window.AudioContext();
  return context;
}

/** A track's sound, read once. */
const sounds = new Map<number, Promise<AudioBuffer>>();

function soundOf(mixer: AudioContext, source: number): Promise<AudioBuffer> {
  let sound = sounds.get(source);
  if (!sound) {
    sound = fetch(Asset.fromModule(source).uri)
      .then((response) => response.arrayBuffer())
      .then((data) => mixer.decodeAudioData(data));
    sound.catch(() => sounds.delete(source));
    sounds.set(source, sound);
  }
  return sound;
}

/**
 * Night's story music, mixed in the page: the lullaby slowly gives way to the
 * calmest hush, and both grow quieter, as `useCalmMusic` says. Comes in while
 * active, like `Tune`.
 */
function NightStoryTune({
  active,
  onPlaying,
}: {
  readonly active: boolean;
  readonly onPlaying: (player: PlayingTune | undefined) => void;
}) {
  const level = useSyncExternalStore(
    watchCalm,
    () => calm,
    () => 0,
  );
  const tell = useEffectEvent(onPlaying);
  /** The two tracks' volume knobs while playing. */
  const knobs = useRef<{ readonly lullaby: GainNode; readonly drift: GainNode } | undefined>(
    undefined,
  );

  useEffect(() => {
    if (!active) return;
    callPage('playback');
    const mixer = pageMixer();
    const whole = mixer.createGain();
    const lullaby = mixer.createGain();
    const drift = mixer.createGain();
    whole.gain.value = 0;
    lullaby.connect(whole);
    drift.connect(whole);
    whole.connect(mixer.destination);
    const playing: AudioBufferSourceNode[] = [];
    let live = true;
    for (const [source, into] of [
      [nightLullaby, lullaby],
      [nightDrift, drift],
    ] as const) {
      void soundOf(mixer, source)
        .then((sound) => {
          if (!live) return;
          const voice = mixer.createBufferSource();
          voice.buffer = sound;
          voice.loop = true;
          voice.connect(into);
          voice.start();
          playing.push(voice);
        })
        .catch(() => undefined);
    }
    knobs.current = { lullaby, drift };
    settle(lullaby, drift, calm, 0);
    // Browsers only start sound after a tap or a key, so try again on each until it plays.
    const page = globalThis.document;
    const start = () => void mixer.resume().catch(() => undefined);
    page.addEventListener('click', start, true);
    page.addEventListener('keydown', start, true);
    start();
    // Quiet while the phone is locked or another app or tab is open.
    let resting = false;
    const restWhileHidden = () => {
      if (page.hidden) {
        resting = mixer.state === 'running';
        void mixer.suspend().catch(() => undefined);
      } else if (resting) {
        resting = false;
        start();
      }
    };
    page.addEventListener('visibilitychange', restWhileHidden);
    // Lights off turns the whole mix down, and stops and starts it.
    let volume = 1;
    tell({
      get volume() {
        return volume;
      },
      set volume(next) {
        volume = next;
        whole.gain.setTargetAtTime(next, mixer.currentTime, 0.3);
      },
      play: start,
      pause: () => void mixer.suspend().catch(() => undefined),
    });
    whole.gain.setTargetAtTime(1, mixer.currentTime, 0.3);
    return () => {
      live = false;
      page.removeEventListener('click', start, true);
      page.removeEventListener('keydown', start, true);
      page.removeEventListener('visibilitychange', restWhileHidden);
      tell(undefined);
      knobs.current = undefined;
      // Fades out over about a second, then lets go of everything.
      whole.gain.setTargetAtTime(0, mixer.currentTime, 0.25);
      setTimeout(() => {
        playing.forEach((voice) => voice.stop());
        whole.disconnect();
        // While the page is called playback, an iPhone may refuse the microphone.
        if (!knobs.current) callPage('auto');
      }, 1500);
    };
  }, [active]);

  useEffect(() => {
    if (knobs.current) settle(knobs.current.lullaby, knobs.current.drift, level, calmSeconds);
  }, [level]);

  return null;
}

/**
 * Turns the lullaby down and the hush up, to `level` of calm, over about
 * `seconds`: an even blend, so the two together never sound louder midway.
 */
function settle(lullaby: GainNode, drift: GainNode, level: number, seconds: number): void {
  const now = lullaby.context.currentTime;
  const ease = Math.max(seconds / 3, 0.01);
  lullaby.gain.setTargetAtTime(Math.cos((level * Math.PI) / 2), now, ease);
  drift.gain.setTargetAtTime(
    Math.sin((level * Math.PI) / 2) * (1 - calmQuieter * level),
    now,
    ease,
  );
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
 * browsers can't fade a song (night stories mixed in the page do fade); it
 * comes back after.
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
