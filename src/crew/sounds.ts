import { Asset } from 'expo-asset';
import { useSyncExternalStore } from 'react';

import barnaby from '@/assets/crew/sounds/barnaby.mp3';
import braille from '@/assets/crew/sounds/braille.mp3';
import bramble from '@/assets/crew/sounds/bramble.mp3';
import cheddar from '@/assets/crew/sounds/cheddar.mp3';
import dream from '@/assets/crew/sounds/dream.mp3';
import fizz from '@/assets/crew/sounds/fizz.mp3';
import gumdrop from '@/assets/crew/sounds/gumdrop.mp3';
import hazel from '@/assets/crew/sounds/hazel.mp3';
import homer from '@/assets/crew/sounds/homer.mp3';
import hypa from '@/assets/crew/sounds/hypa.mp3';
import lulu from '@/assets/crew/sounds/lulu.mp3';
import lumi from '@/assets/crew/sounds/lumi.mp3';
import luna from '@/assets/crew/sounds/luna.mp3';
import maple from '@/assets/crew/sounds/maple.mp3';
import merlin from '@/assets/crew/sounds/merlin.mp3';
import mimi from '@/assets/crew/sounds/mimi.mp3';
import mochi from '@/assets/crew/sounds/mochi.mp3';
import moonmoths from '@/assets/crew/sounds/moonmoths.mp3';
import nori from '@/assets/crew/sounds/nori.mp3';
import nova from '@/assets/crew/sounds/nova.mp3';
import opal from '@/assets/crew/sounds/opal.mp3';
import pip from '@/assets/crew/sounds/pip.mp3';
import rascal from '@/assets/crew/sounds/rascal.mp3';
import rory from '@/assets/crew/sounds/rory.mp3';
import stretch from '@/assets/crew/sounds/stretch.mp3';
import tiny from '@/assets/crew/sounds/tiny.mp3';

import { loadSaved, save } from '@/storage/device';
import { soundsNow } from '@/ui/ownSound';

/**
 * Each friend's short, soft sound when tapped (how they are made:
 * assets/crew/sounds/CREDITS.md).
 */
export const crewSounds: Readonly<Record<string, number>> = {
  barnaby,
  braille,
  bramble,
  cheddar,
  dream,
  fizz,
  gumdrop,
  hazel,
  homer,
  hypa,
  lulu,
  lumi,
  luna,
  maple,
  merlin,
  mimi,
  mochi,
  moonmoths,
  nori,
  nova,
  opal,
  pip,
  rascal,
  rory,
  stretch,
  tiny,
};

const savedName = 'crewSoundsOff';
const listeners = new Set<() => void>();
let off: boolean | undefined;

function isOff(): boolean {
  off ??= loadSaved<boolean>(savedName) ?? false;
  return off;
}

/** Turns the friends' sounds on or off, remembered on this device. */
export function setSoundsOff(value: boolean): void {
  off = value;
  save(savedName, value);
  for (const listener of listeners) listener();
}

/** Whether the friends' sounds are off. They are on until someone turns them off. */
export function useSoundsOff(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    isOff,
    () => false,
  );
}

/**
 * Plays `id`'s sound softly, unless sounds are off. Only on the web for now:
 * the iPhone app needs an audio player added first.
 */
export function playFriendSound(id: string): void {
  const sound = crewSounds[id];
  const Player = globalThis.Audio;
  if (sound === undefined || !Player || isOff()) return;
  soundsNow();
  try {
    const player = new Player(Asset.fromModule(sound).uri);
    player.volume = 0.6;
    // A browser may refuse to play (sound blocked); the friend still moves.
    void Promise.resolve(player.play()).catch(() => undefined);
  } catch {
    // A sound that can't be found never stops the tap.
  }
}
