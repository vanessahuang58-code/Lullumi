import { useRouter, type Href } from 'expo-router';

import { doubleTaps } from './doubleTap';

/** The browser's own record of the pages seen on this site. */
interface Seen {
  readonly currentEntry: { readonly index: number; readonly url: string | null } | null;
  readonly entries: () => readonly { readonly url: string | null }[];
}
const browser = globalThis as { readonly navigation?: Seen };
const isSecondTap = doubleTaps();

/** Steps to the last different page in the browser's record; 0 when there is none, or it can't tell. */
function stepsBack(): number {
  const now = browser.navigation?.currentEntry;
  if (!now) return 0;
  const earlier = browser.navigation!.entries().slice(0, now.index);
  const last = earlier.findLastIndex(({ url }) => url !== now.url);
  return last < 0 ? 0 : now.index - last;
}

/**
 * Goes to the page the family was just on, or to `fallback` when this page was opened directly.
 * `onBack` goes to the screen before this one instead, when both are on the same page.
 */
export function useGoBack(fallback: Href, onBack?: () => void): () => void {
  const router = useRouter();
  return () => {
    // The page it leads to may have a back button in the same place, so this counts for all of them.
    if (isSecondTap()) return;
    const steps = stepsBack();
    if (onBack) onBack();
    else if (router.canGoBack()) router.back();
    // After a refresh only the browser still knows the earlier page. Older browsers can't tell.
    else if (steps > 0) history.go(-steps);
    // Not a new step in the history, or back there would lead here again.
    else router.replace(fallback);
  };
}
