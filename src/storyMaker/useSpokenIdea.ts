import { useEffect, useRef, useState } from 'react';

import { useMusicPaused } from '@/modes/music';
import {
  hearingSupport,
  listen,
  prepareHearing,
  type Hearing,
  type Listener,
} from '@/reading/listen';
import { hush } from '@/reading/speech';
import { removeBlocked } from '@/safety/blockedWords';
import { useInFront } from '@/ui/useInFront';

/** The longest idea the box takes; listening ends once it is full. */
export const ideaMaxLength = 200;

/** How long the child is quiet before the idea counts as said. Long enough to think mid-sentence. */
const doneTalkingMs = 4000;

/**
 * Where saying an idea stands: `checking` what the device can do, `off`,
 * `readying` its one-time listener download, or `listening`. `keyboard`: this
 * device can't listen by itself, so the child uses the keyboard's own microphone.
 */
type Mic = 'checking' | 'off' | 'readying' | 'listening' | 'keyboard';

/**
 * Saying a story's idea out loud. Listening stays on the device (see
 * src/reading/listen.web.ts). The words show as they are heard, after what the
 * box already holds, and go to `onSaid` once, when the child is done: each
 * hearing repeats the words before it, so checking them all for safety would
 * note the same word many times.
 */
export function useSpokenIdea({
  idea,
  onSaid,
}: {
  readonly idea: string;
  /** The whole box, with what was just said at its end. */
  readonly onSaid: (idea: string) => void;
}) {
  const [hearing, setHearing] = useState<Hearing | undefined>(undefined);
  const [phase, setPhase] = useState<'off' | 'readying' | 'listening'>('off');
  const [said, setSaid] = useState('');
  const heard = useRef('');
  const listener = useRef<Listener | undefined>(undefined);
  const quiet = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // The child may type while the listener downloads, so its callbacks read the newest box.
  const latest = useRef({ idea, onSaid });
  useEffect(() => {
    latest.current = { idea, onSaid };
  });
  useMusicPaused(phase === 'listening');

  useEffect(() => {
    let live = true;
    void hearingSupport().then((support) => live && setHearing(support));
    return () => {
      live = false;
    };
  }, []);

  // Never listens once the child is on another page; what they said so far is kept.
  const visit = useRef(0);
  const inFront = useInFront(() => {
    visit.current += 1;
    listener.current?.cancel();
    finish();
  });

  function finish() {
    clearTimeout(quiet.current);
    listener.current = undefined;
    const words = heard.current;
    heard.current = '';
    setSaid('');
    setPhase('off');
    if (words) latest.current.onSaid(join(latest.current.idea, words));
  }

  async function start() {
    if (phase !== 'off' || listener.current) return;
    // The app's own voice must not end up in the idea.
    hush();
    if (hearing === 'needs-download') {
      setPhase('readying');
      const asked = visit.current;
      const ready = await prepareHearing();
      setHearing(ready ? 'ready' : 'unavailable');
      // The child left during the download: don't start listening, even if they are back.
      if (!ready || !inFront.current || visit.current !== asked) {
        setPhase('off');
        return;
      }
    }
    setPhase('listening');
    listener.current = listen({
      onHeard: (transcript) => {
        heard.current = transcript;
        setSaid(transcript);
        clearTimeout(quiet.current);
        if (join(latest.current.idea, transcript).length >= ideaMaxLength) stop();
        else quiet.current = setTimeout(stop, doneTalkingMs);
      },
      onEnd: (failed) => {
        finish();
        // Such as a microphone that is missing or not allowed.
        if (failed) setHearing('unavailable');
      },
    });
  }

  function stop() {
    listener.current?.stop();
  }

  const mic: Mic =
    hearing === undefined ? 'checking' : hearing === 'unavailable' ? 'keyboard' : phase;
  return {
    mic,
    /** What the box shows: the idea, and what is being said, with no word that isn't for stories. */
    shown: said ? removeBlocked(join(idea, said)).text : idea,
    /** Starts listening. Call it straight from a tap, which the browser needs for the download. */
    start: () => void start(),
    /** Done talking: the words heard stay in the box. */
    stop,
  };
}

function join(idea: string, said: string): string {
  return idea && !/\s$/.test(idea) ? `${idea} ${said}` : idea + said;
}
