import { useController } from '@data-client/react';
import { useEffect } from 'react';

import { useSignedIn } from '@/account/useSignedIn';
import { useToday } from '@/family/days';

import { noticeOpen } from './streak';
import { streakOn } from './streakOn';

/** Notices each day a signed-in family has Lullumi open, whichever page they are on. */
export function NoticeOpen() {
  // Not known in the build, so nothing there asks what day it is.
  return useSignedIn() && streakOn ? <NoticeToday /> : null;
}

function NoticeToday() {
  const ctrl = useController();
  const on = useToday();
  useEffect(() => {
    void ctrl.fetch(noticeOpen, { on });
  }, [ctrl, on]);
  return null;
}
