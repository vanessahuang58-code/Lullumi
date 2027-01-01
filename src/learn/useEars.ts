import { useState } from 'react';

import { hearingSupport, prepareHearing, type Hearing } from '@/reading/listen';

/** Whether this device can hear the child on its own, once `wake` asked. */
export function useEars() {
  const [hearing, setHearing] = useState<Hearing>();
  return {
    hearing,
    /** Gets the listener ready, at a tap as browsers require. Turns go by time until then. */
    async wake() {
      const support = await hearingSupport();
      setHearing(support);
      if (support === 'needs-download') {
        setHearing((await prepareHearing()) ? 'ready' : 'unavailable');
      }
    },
    /** Listening failed, such as when the microphone was not allowed. */
    lose: () => setHearing('unavailable'),
  };
}

export type Ears = ReturnType<typeof useEars>;
