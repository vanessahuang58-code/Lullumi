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

/** Where taps pop: the character builder, which is the closet too, and the shop that fills it. */
const bubbly = new Set(['/avatar', '/shop']);

/** How loud the sounds are next to their recordings. */
const loudness = { day: 0.8, night: 0.35 };

/**
 * A tiny stardust sound on every tap: a bubble pop where the child makes their
 * character, a rising twinkle everywhere else (Vanessa, 12-29). None on what is
 * marked `quietTaps`, while a voice speaks, when the tap makes a sound of its
 * own, nor with the music or the sounds turned off.
 */
export function TapSound() {
  const sound = bubbly.has(usePathname()) ? pop : twinkle;
  const { mode, settings } = useTimeOfDay();
  const soundsOff = useSoundsOff();
  const on = settings?.music === true && !soundsOff;
  const volume = loudness[mode];

  useEffect(() => {
    if (!on) return;
    // Fetched ahead, so the first tap doesn't wait for it.
    void file(sound).catch(() => undefined);
    const tapped = ({ target }: MouseEvent) => {
      const thing = target instanceof Element ? target.closest(clickable) : null;
      if (!thing || thing.matches(':disabled,[aria-disabled=true],[data-quiet-taps] *')) return;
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
  }, [on, sound, volume]);
  return null;
}

/** One for the whole visit, so a tap that opens another page still sounds. Made in the first tap. */
let context: AudioContext | undefined;
const recordings = new Map<number, Promise<AudioBuffer>>();
const files = new Map<number, Promise<ArrayBuffer>>();

/** A sound's file, fetched once. */
function file(sound: number): Promise<ArrayBuffer> {
  let bytes = files.get(sound);
  if (!bytes) {
    bytes = fetch(Asset.fromModule(sound).uri).then((response) => response.arrayBuffer());
    files.set(sound, bytes);
  }
  return bytes;
}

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

async function play(player: AudioContext, sound: number, volume: number): Promise<void> {
  try {
    let recording = recordings.get(sound);
    if (!recording) {
      recording = file(sound).then((bytes) => player.decodeAudioData(bytes));
      recordings.set(sound, recording);
    }
    const buffer = await recording;
    // Asked last: a voice may have started while the sound loaded.
    if (await isSpeaking()) return;
    const source = new AudioBufferSourceNode(player, { buffer });
    source.connect(new GainNode(player, { gain: volume })).connect(player.destination);
    source.start();
  } catch {
    // A sound that can't be loaded never stops the tap; the next one tries again.
    files.delete(sound);
    recordings.delete(sound);
  }
}
