import type { NameSound } from '@/reader/settings';

export interface NameSoundBoxProps {
  /** The child's name as typed. */
  readonly name: string;
  readonly value: NameSound | null;
  readonly onChange: (sound: NameSound | null) => void;
  /** Whether a grown-up already answered their question on this screen. */
  readonly grownUpHere?: boolean;
}

/** Only the website has the recorded storyteller, so only it asks how to say a name. */
export function NameSoundBox(_: NameSoundBoxProps) {
  return null;
}
