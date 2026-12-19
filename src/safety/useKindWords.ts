import { useController } from '@data-client/react';
import { useEffect, useRef, useState } from 'react';

import { removeBlocked } from './blockedWords';
import { noteSafety, type SafetyPlace } from './safetyNotes';
import { findWorry } from './worry';

/**
 * How long the child pauses before the word they were typing counts as
 * finished. Long enough for slow, one-finger typing ("ass" on the way to
 * "assemble"), short enough that a blocked word does not linger.
 */
export const finishedTypingMs = 1500;

/** What a text box shows, and what the child typed into it, blocked words included. */
export interface Typed {
  readonly shown: string;
  readonly heard: string;
}

/**
 * The box after the child changes its text to `next`: blocked words taken
 * out of what it shows, and kept in what was heard while the child types on
 * from it, so "kill" then "myself" is still heard as "kill myself". Editing
 * elsewhere starts what was heard again from what the box holds.
 */
export function typeInto(
  before: Typed,
  next: string,
  { finished }: { readonly finished: boolean },
): { readonly typed: Typed; readonly removed: readonly string[] } {
  const cleaned = removeBlocked(next, { finished });
  const heard = next.startsWith(before.shown)
    ? before.heard + next.slice(before.shown.length)
    : next;
  return { typed: { shown: cleaned.text, heard }, removed: cleaned.removed };
}

/**
 * Keeps words that aren't for stories out of a text box the child types in.
 * A finished blocked word vanishes as soon as the child types past it, and the
 * last word once they pause; each time, Lumi says so and the grown-ups area
 * gets a note. With `listen`, words that may mean the child is hurt or sad
 * (src/safety/worry.ts) are noticed too, once the child pauses or `finish`es.
 */
export function useKindWords({
  text,
  onText,
  place,
  listen = false,
}: {
  readonly text: string;
  readonly onText: (text: string) => void;
  readonly place: SafetyPlace;
  readonly listen?: boolean;
}) {
  const ctrl = useController();
  const heard = useRef(text);
  /** What the box showed after the last change here; anything else was set from outside. */
  const shown = useRef(text);
  const [tuckedAway, setTuckedAway] = useState(false);
  /** The worrying words heard, until `startOver`. */
  const [worry, setWorry] = useState<string>();

  /** Changes the box to `next`; returns what it shows, and whether that worried Lumi. */
  function apply(
    next: string,
    finished: boolean,
  ): { readonly text: string; readonly worried: boolean } {
    if (text !== shown.current) heard.current = text;
    const { typed, removed } = typeInto({ shown: text, heard: heard.current }, next, {
      finished,
    });
    heard.current = typed.heard;
    shown.current = typed.shown;
    if (removed.length) {
      setTuckedAway(true);
      void ctrl.fetch(noteSafety, { kind: 'words', place, said: typed.heard, words: removed });
    } else if (!typed.shown.trim()) {
      setTuckedAway(false);
    }
    if (typed.shown !== text) onText(typed.shown);
    if (finished && listen && worry === undefined) {
      const found = findWorry(typed.heard);
      if (found) {
        setWorry(found);
        void ctrl.fetch(noteSafety, { kind: 'worry', place, said: typed.heard, words: [found] });
        return { text: typed.shown, worried: true };
      }
    }
    return { text: typed.shown, worried: worry !== undefined };
  }

  // The last word waits while it may still grow ("ass" into "assemble"); once
  // the child stops typing for a moment, it is checked too.
  useEffect(() => {
    const timer = setTimeout(() => apply(text, true), finishedTypingMs);
    return () => clearTimeout(timer);
  });

  return {
    /** For the box's `onChangeText`. */
    change: (next: string) => void apply(next, false),
    /** Whether Lumi has tucked away a word since the box was last empty. */
    tuckedAway,
    worry,
    /**
     * Checks the whole text now, as when the child taps Make: returns it with
     * blocked words out, and whether it worried Lumi.
     */
    finish: () => apply(text, true),
    /** Empties the box after a worry, for a fresh idea. */
    startOver: () => {
      heard.current = '';
      shown.current = '';
      setWorry(undefined);
      setTuckedAway(false);
      onText('');
    },
  };
}
