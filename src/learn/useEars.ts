import { useRef, useState } from 'react';

import { hearingSupport, prepareHearing, type Deafness, type Hearing } from '@/reading/listen';

/** Whether this device can hear the child on its own, once `wake` asked, or why it can't. */
export function useEars() {
  const [hearing, setHearing] = useState<Hearing | Deafness>();
  const downloading = useRef(false);
  return {
    hearing,
    /** Gets the listener ready, at a tap as browsers require. Turns go by time until then. */
    async wake() {
      const support = await hearingSupport();
      setHearing(support);
      if (support !== 'needs-download' || downloading.current) return;
      downloading.current = true;
      // Nobody waits for it, so a slow download may still finish and be used.
      const ready = await prepareHearing({ patient: true });
      downloading.current = false;
      setHearing(ready ? 'ready' : 'broken');
    },
    /** Listening failed, such as when the microphone was not allowed. */
    lose: (why: Deafness) => setHearing(why),
  };
}

export type Ears = ReturnType<typeof useEars>;
