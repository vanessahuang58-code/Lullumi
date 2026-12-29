import { loadSaved, save } from '@/storage/device';

import { artStyle, type ArtStyle } from './catalog';
import { seenTimes } from './recommend';

const savedName = 'looks-seen';

/** The looks this device showed the last few times, newest first, so the next story gets others. */
export function looksSeen(): readonly (readonly ArtStyle[])[] {
  const saved = loadSaved<readonly (readonly number[])[]>(savedName) ?? [];
  return saved.map((time) => time.flatMap((number) => artStyle(number) ?? []));
}

/** Notes the looks shown now, on top of the ones `before`. */
export function noteLooks(
  shown: readonly ArtStyle[],
  before: readonly (readonly ArtStyle[])[],
): void {
  save(
    savedName,
    [shown, ...before].slice(0, seenTimes).map((time) => time.map(({ number }) => number)),
  );
}
