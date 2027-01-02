import { useEffect, useLayoutEffect, useState } from 'react';

import type { TimeOfDay } from '@/modes/time';

import { narrateAs, partsOf, prepareName, prepareNarration, type Narration } from './recordedVoice';

/**
 * Gets ready to say `text` with the storyteller, so a tap plays it at once. Text
 * `asWritten` still has `{name}` where the child's name goes (see `prepareNarration`).
 */
export function useRecordings(text: string, asWritten = false): void {
  useEffect(() => void prepareNarration(text, asWritten), [text, asWritten]);
}

/**
 * Gets ready to say each of `texts`, and tells which of them the storyteller
 * recorded; undefined until that is known.
 */
export function useRecorded(texts: readonly string[]): ReadonlySet<string> | undefined {
  const [known, setKnown] = useState<{ all: string; recorded: ReadonlySet<string> }>();
  const all = texts.join('\n');
  useEffect(() => {
    let wanted = true;
    const each = all.split('\n');
    void Promise.all(each.map((text) => prepareNarration(text))).then(() => {
      if (!wanted) return;
      const recorded = each.filter((text) => partsOf(text).every(({ clips }) => clips));
      setKnown({ all, recorded: new Set(recorded) });
    });
    return () => {
      wanted = false;
    };
  }, [all]);
  return known?.all === all ? known.recorded : undefined;
}

/** How long a name stays the same before it counts as typed. */
const typedMs = 1_000;

/** How each open screen that knows the child wants things said, the newest last. */
const screens: Narration[] = [];

/**
 * Has everything on this screen said with the child's name, and as the time of day calls for.
 * Once it closes, the screen under it is told so again.
 */
export function useStoryteller(time: TimeOfDay, name: string, nameSound?: string): void {
  // Before a page inside this screen says which one it is, in an effect of its own.
  useLayoutEffect(() => {
    const screen: Narration = { time, name, nameSound, page: 0, pages: 1 };
    screens.push(screen);
    narrateAs(screen);
    return () => {
      screens.splice(screens.indexOf(screen), 1);
      narrateAs(screens.at(-1));
    };
  }, [time, name, nameSound]);
  useEffect(() => {
    if (name === '') return;
    // A name still being typed can be another one on the way: Al, Alex, Alexa.
    const typed = setTimeout(() => void prepareName(), typedMs);
    return () => clearTimeout(typed);
  }, [name, nameSound]);
}
