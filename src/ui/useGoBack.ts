import { useRouter, type Href } from 'expo-router';

/** Long enough for a child's double tap to count as one. */
const doubleTapMs = 500;
/** The browser's own record of the pages seen on this site. */
const browser = globalThis as { readonly navigation?: { readonly canGoBack: boolean } };
let lastBack = -doubleTapMs;

/** Goes to the page the family was just on, or to `fallback` when this page was opened directly. */
export function useGoBack(fallback: Href): () => void {
  const router = useRouter();
  return () => {
    // The page it leads to may have a back button in the same place, so this counts for all of them.
    if (performance.now() - lastBack < doubleTapMs) return;
    lastBack = performance.now();
    if (router.canGoBack()) router.back();
    // After a refresh only the browser still knows the earlier page. Older browsers can't tell.
    else if (browser.navigation?.canGoBack) history.back();
    // Not a new step in the history, or back there would lead here again.
    else router.replace(fallback);
  };
}
