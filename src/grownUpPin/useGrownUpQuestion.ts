import { useState } from 'react';

/** A number from `low` to `high`. */
const randomFrom = (low: number, high: number) =>
  low + Math.floor(Math.random() * (high - low + 1));

/**
 * A question a grown-up can answer and a young child can't: a two-digit
 * multiplication, past a child's times tables, or with `hard` two two-digit
 * numbers. A wrong answer brings a new one. Asked only where no PIN can be:
 * before a family's first PIN, and when a family without an account forgot theirs.
 */
export function useGrownUpQuestion(onPass: () => void, { hard = false } = {}) {
  const newFactors = () =>
    [randomFrom(12, 19), hard ? randomFrom(12, 19) : randomFrom(3, 9)] as const;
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
