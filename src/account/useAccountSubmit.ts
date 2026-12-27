import { useRef, useState } from 'react';

import { AccountProblem, somethingWentWrong } from './session';

/**
 * Sends an account form, once at a time: `busy` is true meanwhile, and
 * `problem` says in words what went wrong. The form sets `problem` itself for
 * what is still missing, and clears it as the parent types.
 */
export function useAccountSubmit() {
  // Return in a text box can send again before `busy` has drawn the buttons disabled.
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  async function send(action: () => Promise<void>) {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setProblem('');
    try {
      await action();
    } catch (error) {
      setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return { send, busy, problem, setProblem };
}
