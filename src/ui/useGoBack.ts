import { useRouter, type Href } from 'expo-router';

import { doubleTaps } from './doubleTap';

/** The browser's own record of the pages seen on this site. */
const browser = globalThis as { readonly navigation?: { readonly canGoBack: boolean } };
const isSecondTap = doubleTaps();

/**
 * Goes to the page the family was just on, or to `fallback` when this page was opened directly.
 * `onBack` goes to the screen before this one instead, when both are on the same page.
 */
export function useGoBack(fallback: Href, onBack?: () => void): () => void {
  const router = useRouter();
  return () => {
    // The page it leads to may have a back button in the same place, so this counts for all of them.
    if (isSecondTap()) return;
    if (onBack) onBack();
    else if (router.canGoBack()) router.back();
    // After a refresh only the browser still knows the earlier page. Older browsers can't tell.
    else if (browser.navigation?.canGoBack) history.back();
    // Not a new step in the history, or back there would lead here again.
    else router.replace(fallback);
  };
}
