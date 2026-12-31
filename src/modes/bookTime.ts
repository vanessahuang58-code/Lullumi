import { Entity } from '@data-client/endpoint';
import { useController, useQuery } from '@data-client/react';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import type { TimeOfDay } from './time';

/** The time of day of the book that is showing, when that book has one of its own. */
class ShowingBook extends Entity {
  readonly id = 'showing';
  readonly time: TimeOfDay | undefined = undefined;

  static override key = 'ShowingBook';
}

const showing = { id: 'showing' } as const;

/** Day or Night of the book that is showing; none when it follows the clock. */
export function useBookTime(): TimeOfDay | undefined {
  return useQuery(ShowingBook, showing)?.time;
}

/** Keeps the whole app in `time` while this page shows, such as for a story made at night. */
export function useKeepTime(time: TimeOfDay | undefined) {
  const ctrl = useController();
  useFocusEffect(
    useCallback(() => {
      void ctrl.set(ShowingBook, showing, { ...showing, time });
      return () => void ctrl.set(ShowingBook, showing, { ...showing, time: undefined });
    }, [ctrl, time]),
  );
}
