import { useController } from '@data-client/react';
import { useEffect, useEffectEvent, useRef, useState } from 'react';

import { removeBlocked } from './blockedWords';
import { noteSafety, type SafetyPlace } from './safetyNotes';
import { findWorry } from './worry';

/**
 * How long the child pauses before the word they were typing counts as
 * finished. Long enough for slow, one-finger typing ("ass" on the way to
 * "assemble"), short enough that a blocked word does not linger.
 */
const finishedTypingMs = 1500;

/** What a text box shows, and what the child typed into it, blocked words included. */
export interface Typed {
  readonly shown: string;
  readonly heard: string;
}

/**
 * The box after the child changes its text to `next`: blocked words taken
 * out of what it shows, and kept in what was heard while the child types on
 * from it or takes letters off its end, so "kill" then "myself" is still heard
 * as "kill myself". Editing elsewhere starts what was heard again from what
 * the box holds.
 */
export function typeInto(
  before: Typed,
  next: string,
  options: { readonly finished: boolean; readonly name?: boolean },
): { readonly typed: Typed; readonly removed: readonly string[] } {
  const cleaned = removeBlocked(next, options);
  return { typed: { shown: cleaned.text, heard: hear(before, next) }, removed: cleaned.removed };
}

/** What was heard once the box changes from `before.shown` to `next`. */
function hear(before: Typed, next: string): string {
  if (next.startsWith(before.shown)) return before.heard + next.slice(before.shown.length);
  const cut = before.shown.slice(next.length);
  if (before.shown.startsWith(next) && before.heard.endsWith(cut)) {
    return before.heard.slice(0, before.heard.length - cut.length);
  }
  return next;
}

/**
 * Keeps words that aren't for stories out of a text box the child types in.
 * A finished blocked word vanishes as soon as the child types past it, and the
 * last word once they pause; each time, Lumi says so and the grown-ups area
 * gets a note. With `listen`, words that may mean the child is hurt or sad
 * (src/safety/worry.ts) are noticed too, once the child pauses or `finish`es:
 * the box empties, `worry` says what was heard, and the grown-ups get a note.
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
      name: place === 'name',
    });
    heard.current = typed.heard;
    shown.current = typed.shown;
    if (removed.length) {
      setTuckedAway(true);
      void ctrl.fetch(noteSafety, { kind: 'words', place, said: typed.heard, words: removed });
    } else if (!finished && !typed.shown.trim()) {
      // The child emptied the box: Lumi's word about it goes too.
      setTuckedAway(false);
    }
    // Typing again after a worry: the kind note has been read.
    if (!finished && worry !== undefined && typed.shown) setWorry(undefined);
    // Both: a blocked word heard inside a worry ("hits damn me") can hide it.
    const found =
      finished && listen && worry === undefined
        ? (findWorry(typed.heard) ?? findWorry(typed.shown))
        : undefined;
    if (found) {
      setWorry(found);
      void ctrl.fetch(noteSafety, { kind: 'worry', place, said: typed.heard, words: [found] });
      // Worrying words never stay in the box, or become a story or a name.
      empty();
      return { text: '', worried: true };
    }
    if (typed.shown !== text) onText(typed.shown);
    return { text: typed.shown, worried: worry !== undefined };
  }

  function empty() {
    heard.current = '';
    shown.current = '';
    setTuckedAway(false);
    onText('');
  }

  // The last word waits while it may still grow ("ass" into "assemble"); once
  // the child stops typing for a moment, it is checked too.
  const paused = useEffectEvent(() => apply(text, true));
  useEffect(() => {
    const timer = setTimeout(paused, finishedTypingMs);
    return () => clearTimeout(timer);
  }, [text]);

  return {
    /** For the box's `onChangeText`. */
    change: (next: string) => void apply(next, false),
    /** The box now holds `next`, all of it finished words, as when the child said them aloud. */
    said: (next: string) => void apply(next, true),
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
      empty();
      setWorry(undefined);
    },
  };
}
