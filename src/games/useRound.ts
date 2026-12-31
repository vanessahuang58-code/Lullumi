import { useController, useSuspense } from '@data-client/react';
import { useEffect, useRef, useState } from 'react';

import { afterRound, getVocab, saveVocab, vocabValues } from '@/reading/vocab';

import { getArcade, saveArcade } from './arcade';
import { starsFor } from './rounds';
import { playDing } from './sounds';

/** Misses on a question that still earn its star: the first try or the second. */
export const missesForStar = 1;

/** How long a cheer shows before the next question, in milliseconds. */
const cheerFor = 1100;

const cheers = ['Ding! Correct!', 'You got it!', 'Super star!', 'Yes! Great job!', 'Wow, nice!'];

/** The line under a question: a cheer after a right answer, a hint after a miss. */
export interface RoundFeedback {
  readonly text: string;
  readonly good: boolean;
}

/**
 * One round of a game: which question the child is on, the cheer or hint
 * under it, and the stars it earns, saved to the arcade the moment the last
 * question is answered.
 */
export function useRound<Q>(
  make: () => readonly Q[],
  {
    missesBeforeSkip = 2,
    words = false,
  }: {
    /** Misses on a question before "Next one" shows, so nobody gets stuck. */
    readonly missesBeforeSkip?: number;
    /** Whether the game quizzes words, so how the round went moves the child's word level. */
    readonly words?: boolean;
  } = {},
) {
  const arcade = useSuspense(getArcade);
  const vocab = useSuspense(getVocab);
  const ctrl = useController();
  const [questions, setQuestions] = useState(make);
  const [at, setAt] = useState(0);
  const [misses, setMisses] = useState(0);
  const [right, setRight] = useState(0);
  const [feedback, setFeedback] = useState<RoundFeedback | undefined>(undefined);
  const [stars, setStars] = useState<number | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const cheering = feedback?.good === true;

  useEffect(() => () => clearTimeout(timer.current), []);

  /** Moves on; after the last question, saves the round's stars. */
  function next(won: number | undefined) {
    setFeedback(undefined);
    setMisses(0);
    if (won === undefined) setAt(at + 1);
    else setStars(won);
  }

  function finish(rightNow: number): number {
    const won = starsFor(rightNow);
    void ctrl.fetch(saveArcade, { grade: arcade.grade, stars: arcade.stars + won });
    if (words) {
      void ctrl.fetch(
        saveVocab,
        afterRound(vocabValues(vocab), arcade.grade, rightNow, questions.length),
      );
    }
    return won;
  }

  const last = at + 1 >= questions.length;
  return {
    question: stars === undefined ? questions[at] : undefined,
    at: stars === undefined ? at : questions.length,
    of: questions.length,
    feedback,
    /** Set once the round is over: the stars it earned. */
    stars,
    /** True while a cheer shows: answers wait for the next question. */
    cheering,
    /** Whether "Next one" shows: after a few misses, never during a cheer. */
    canSkip: misses >= missesBeforeSkip && !cheering,
    /** The child got it: ding, cheer, then the next question. */
    correct() {
      // The timer also catches a second tap before the cheer has rendered.
      if (cheering || stars !== undefined || timer.current !== undefined) return;
      playDing();
      const rightNow = misses <= missesForStar ? right + 1 : right;
      setRight(rightNow);
      setFeedback({ text: cheers[(at + right) % cheers.length]!, good: true });
      // The last answer saves the stars right away, so leaving during the cheer keeps them.
      const won = last ? finish(rightNow) : undefined;
      timer.current = setTimeout(() => {
        timer.current = undefined;
        next(won);
      }, cheerFor);
    },
    /** Not yet: show a gentle hint and let the child try again. */
    miss(hint: string) {
      if (cheering || stars !== undefined) return;
      setMisses(misses + 1);
      setFeedback({ text: hint, good: false });
    },
    /** Move on without the question's star. */
    skip() {
      if (cheering || stars !== undefined) return;
      next(last ? finish(right) : undefined);
    },
    /** Start a fresh round. */
    again() {
      clearTimeout(timer.current);
      timer.current = undefined;
      setQuestions(make());
      setAt(0);
      setMisses(0);
      setRight(0);
      setFeedback(undefined);
      setStars(undefined);
    },
  };
}

/** A round being played. */
export type Round<Q> = ReturnType<typeof useRound<Q>>;
