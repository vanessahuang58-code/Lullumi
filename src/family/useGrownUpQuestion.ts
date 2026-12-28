import { useState } from 'react';

/** A number from `low` to `high`. */
const randomFrom = (low: number, high: number) =>
  low + Math.floor(Math.random() * (high - low + 1));
const newFactors = () => [randomFrom(12, 19), randomFrom(3, 9)] as const;

/**
 * A quick question a grown-up can answer and a young child can't: a two-digit
 * multiplication, past a child's times tables. A wrong answer brings a new one.
 */
export function useGrownUpQuestion(onPass: () => void) {
  const [[a, b], setFactors] = useState(newFactors);
  const [answer, setAnswer] = useState('');
  const [wrong, setWrong] = useState(false);

  function check() {
    if (answer.trim() === '') return;
    if (Number(answer.trim()) === a * b) return onPass();
    setWrong(true);
    setAnswer('');
    setFactors(newFactors());
  }

  return { question: `${a} × ${b}`, answer, setAnswer, wrong, check };
}
