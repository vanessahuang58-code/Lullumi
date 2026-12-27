import { useEffect, useLayoutEffect, useState } from 'react';

import type { TimeOfDay } from '@/modes/time';

import { narrateAs, partsOf, prepareName, prepareNarration } from './recordedVoice';

/**
 * Gets ready to say `text` with the storyteller, so a tap plays it at once. Text
 * `asWritten` still has `{name}` where the child's name goes (see `prepareNarration`).
 */
export function useRecordings(text: string, asWritten = false): void {
  useEffect(() => void prepareNarration(text, asWritten), [text, asWritten]);
}

/**
 * Gets ready to say each of `texts`, and tells whether the storyteller recorded
 * any of them; undefined until that is known.
 */
export function useRecorded(texts: readonly string[]): boolean | undefined {
  const [recorded, setRecorded] = useState<boolean>();
  const all = texts.join('\n');
  useEffect(() => {
    let wanted = true;
    const each = all.split('\n');
    void Promise.all(each.map((text) => prepareNarration(text))).then(() => {
      if (wanted) setRecorded(each.some((text) => partsOf(text).some(({ clips }) => clips)));
    });
    return () => {
      wanted = false;
    };
  }, [all]);
  return recorded;
}

/** How long a name stays the same before it counts as typed. */
const typedMs = 1_000;

/** Has everything on this screen said with the child's name, and as the time of day calls for. */
export function useStoryteller(time: TimeOfDay, name: string, nameSound?: string): void {
  // Before a page inside this screen says which one it is, in an effect of its own.
  useLayoutEffect(() => {
    narrateAs({ time, name, nameSound, page: 0, pages: 1 });
    return () => narrateAs();
  }, [time, name, nameSound]);
  useEffect(() => {
    if (name === '') return;
    // A name still being typed can be another one on the way: Al, Alex, Alexa.
    const typed = setTimeout(() => void prepareName(), typedMs);
    return () => clearTimeout(typed);
  }, [name, nameSound]);
}
