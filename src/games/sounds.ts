import { createAudioPlayer, type AudioPlayer } from 'expo-audio';

import ding from '@/assets/sounds/ding.mp3';
import { soundsNow } from '@/ui/ownSound';

/** One player per clip, made the first time it plays and reused after. */
const players = new Map<number, AudioPlayer>();

/** Plays a recorded clip from the start. */
export function playClip(source: number): void {
  soundsNow();
  let player = players.get(source);
  if (!player) {
    player = createAudioPlayer(source);
    players.set(source, player);
  }
  void player.seekTo(0);
  player.play();
}

/** The "ding, correct!" chime. */
export function playDing(): void {
  playClip(ding);
}
