import { useGlobalSearchParams, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { findFriend } from '@/crew/friends';
import { allStories } from '@/stories/catalog';

const titles: Readonly<Record<string, string>> = {
  '/welcome': 'Welcome',
  '/avatar': 'My character',
  '/tour': 'Your library tour',
  '/library': 'My Library',
  '/find': 'Find a book',
  '/crew': 'Meet our companions',
  '/friend': 'Meet the crew',
  '/read': 'Read a story',
  '/words': 'My word stars',
  '/stickers': 'My stickers',
  '/goals': 'My goals',
  '/shop': 'Lumi shop',
  '/make': 'Make a story',
  '/try': 'Try your own story',
  '/grown-ups': 'Parent controls',
  '/world': 'Step into our world',
  '/contact': 'Contact',
  '/our-story': 'Our story',
  '/signup': 'Sign up',
  '/login': 'Log in',
  '/arcade': 'Star Arcade',
  '/play': 'Play a word game',
};

/**
 * Names the browser tab after the page, for tabs and bookmarks, and so a screen
 * reader says where a link led. The pages' own titles name only the iPhone app's screens.
 */
export function TabTitle() {
  const path = usePathname();
  const { book, id } = useGlobalSearchParams<{ book?: string; id?: string }>();
  const page =
    (path === '/read' && allStories.find((story) => story.id === book)?.title) ||
    (path === '/friend' && findFriend(id)?.name) ||
    titles[path];
  useEffect(() => {
    if (Platform.OS === 'web') document.title = page ? `${page} · Lullumi` : 'Lullumi';
  }, [page]);
  return null;
}
