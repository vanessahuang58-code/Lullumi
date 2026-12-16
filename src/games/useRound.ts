import { useController, useSuspense } from '@data-client/react';
import { useEffect, useRef, useState } from 'react';

import { getArcade, saveArcade } from './arcade';
import { starsFor } from './rounds';
import { playDing } from './sounds';

/** Misses on a question that still earn its star: the first try or the second. */
const missesForStar = 1;

/** How long a cheer shows before the next question, in milliseconds. */
const cheerFor = 1100;

const cheers = ['Ding! Correct!', 'You got it!', 'Super star!', 'Yes! Great job!', 'Wow, nice!'];

export interface Feedback {
  readonly text: string;
  readonly good: boolean;
}

/**
 * One round of a game: which question the child is on, the cheer or hint
 * under it, and the stars it earns, saved to the arcade when the round ends.
 */
export function useRound<Q>(make: () => readonly Q[]) {
  const arcade = useSuspense(getArcade);
  const ctrl = useController();
  const [questions, setQuestions] = useState(make);
  const [at, setAt] = useState(0);
  const [misses, setMisses] = useState(0);
  const [right, setRight] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | undefined>(undefined);
  const [stars, setStars] = useState<number | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function next(rightNow: number) {
    setFeedback(undefined);
    setMisses(0);
    if (at + 1 < questions.length) {
      setAt(at + 1);
      return;
    }
    const won = starsFor(rightNow);
    setStars(won);
    setAt(questions.length);
    void ctrl.fetch(saveArcade, { grade: arcade.grade, stars: arcade.stars + won });
  }

  return {
    question: questions[at] as Q | undefined,
    at,
    of: questions.length,
    feedback,
    /** Set once the round is over: the stars it earned. */
    stars,
    /** The child got it: ding, cheer, then the next question. */
    correct() {
      if (timer.current !== undefined) return;
      playDing();
      const rightNow = misses <= missesForStar ? right + 1 : right;
      setRight(rightNow);
      setFeedback({ text: cheers[(at + right) % cheers.length]!, good: true });
      timer.current = setTimeout(() => {
        timer.current = undefined;
        next(rightNow);
      }, cheerFor);
    },
    /** Not yet: show a gentle hint and let the child try again. */
    miss(hint: string) {
      setMisses(misses + 1);
      setFeedback({ text: hint, good: false });
    },
    /** How many times the child has missed this question. */
    misses,
    /** Move on without the question's star. */
    skip() {
      clearTimeout(timer.current);
      timer.current = undefined;
      next(right);
    },
    /** Start a fresh round. */
    again() {
      setQuestions(make());
      setAt(0);
      setMisses(0);
      setRight(0);
      setFeedback(undefined);
      setStars(undefined);
    },
  };
}
