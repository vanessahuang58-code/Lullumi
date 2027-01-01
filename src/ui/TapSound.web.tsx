import { Asset } from 'expo-asset';
import { usePathname } from 'expo-router';
import { useEffect } from 'react';

import pop from '@/assets/sounds/tap-pop.mp3';
import twinkle from '@/assets/sounds/tap-twinkle.mp3';
import { useSoundsOff } from '@/crew/sounds';
import { useTimeOfDay } from '@/modes/useMode';
import { isSpeaking } from '@/reading/speech';
import { clickable } from '@/theme/hoverGlow';

import { justSounded } from './ownSound';

/**
 * The pages whose taps all pop: the character builder, which is the closet too,
 * and the shop that fills it. Elsewhere `tapSounds.pop` marks where a character is made.
 */
const bubbly = new Set(['/avatar', '/shop']);

/** How loud the sounds are next to their recordings. */
const loudness = { day: 0.8, night: 0.35 };

/**
 * A tiny stardust sound on every tap: a bubble pop where the child makes their
 * character, a rising twinkle everywhere else (Vanessa, 12-29). None on what is
 * marked `tapSounds.quiet`, while a voice speaks, when the tap makes a sound of its
 * own, nor with the music or the sounds turned off.
 */
export function TapSound() {
  const pageSound = bubbly.has(usePathname()) ? pop : twinkle;
  const { mode, settings } = useTimeOfDay();
  const soundsOff = useSoundsOff();
  const on = settings?.music === true && !soundsOff;
  const volume = loudness[mode];

  useEffect(() => {
    if (!on) return;
    // Loaded ahead, so the first tap doesn't wait for them.
    for (const sound of [pop, twinkle]) void load(sound).catch(() => undefined);
    const tapped = ({ target }: MouseEvent) => {
      const thing = target instanceof Element ? target.closest(clickable) : null;
      if (!thing || thing.matches(':disabled,[aria-disabled=true]')) return;
      const marked = thing.closest<HTMLElement>('[data-taps]')?.dataset.taps;
      if (marked === 'quiet') return;
      const sound = marked === 'pop' ? pop : pageSound;
      const player = wake();
      if (!player) return;
      // Once the tap has done its work, so what it plays or says itself is known.
      setTimeout(() => {
        if (!justSounded()) void play(player, sound, volume);
      });
    };
    // On the way down to the target: buttons keep their clicks from bubbling back up.
    window.addEventListener('click', tapped, true);
    return () => window.removeEventListener('click', tapped, true);
  }, [on, pageSound, volume]);
  return null;
}

/** One for the whole visit, so a tap that opens another page still sounds. Made in the first tap. */
let context: AudioContext | undefined;
/**
 * Call during a tap: browsers only let sound start from one, and iPhones pause
 * it now and then. Web Audio starts at once and, unlike an audio element,
 * follows a volume on iPhones. Browsers without it stay quiet.
 */
function wake(): AudioContext | undefined {
  if (typeof AudioContext === 'undefined') return;
  context ??= new AudioContext();
  if (context.state !== 'running') void context.resume().catch(() => undefined);
  return context;
}

const recordings = new Map<number, Promise<AudioBuffer>>();

/** A sound ready to play, loaded once. One that can't be loaded is tried again the next time. */
function load(sound: number): Promise<AudioBuffer> {
  let recording = recordings.get(sound);
  if (!recording) {
    recording = decode(Asset.fromModule(sound).uri);
    recordings.set(sound, recording);
    recording.catch(() => recordings.delete(sound));
  }
  return recording;
}

/** An offline context may decode before any tap, unlike the one that plays. */
async function decode(uri: string): Promise<AudioBuffer> {
  const file = await fetch(uri);
  return new OfflineAudioContext(1, 1, 44_100).decodeAudioData(await file.arrayBuffer());
}

async function play(player: AudioContext, sound: number, volume: number): Promise<void> {
  try {
    const buffer = await load(sound);
    // Asked last: a voice may have started while the sound loaded.
    if (await isSpeaking()) return;
    const source = new AudioBufferSourceNode(player, { buffer });
    source.connect(new GainNode(player, { gain: volume })).connect(player.destination);
    source.start();
  } catch {
    // A tap does its work with or without its sound.
  }
}
