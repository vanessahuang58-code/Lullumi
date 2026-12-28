import characterIcon from '@/assets/dashboard/character.svg';
import companionsIcon from '@/assets/dashboard/companions.svg';
import gamesIcon from '@/assets/dashboard/games.svg';
import libraryIcon from '@/assets/dashboard/library.svg';
import makeIcon from '@/assets/dashboard/make.svg';
import shopIcon from '@/assets/dashboard/shop.svg';
import storiesIcon from '@/assets/dashboard/stories.svg';

/** The dashboard's own page. */
export const dashboard = '/dashboard' as const;

/** Where the dashboard's tabs lead, in order; `short` names them on a phone. */
export const places = [
  { href: dashboard, icon: storiesIcon, title: 'Stories', short: 'Stories' },
  { href: '/library', icon: libraryIcon, title: 'Library', short: 'Library' },
  { href: '/make', icon: makeIcon, title: 'Make a story', short: 'Make' },
  { href: '/shop', icon: shopIcon, title: 'Star shop', short: 'Shop' },
  { href: '/avatar', icon: characterIcon, title: 'My character', short: 'Me' },
  { href: '/crew', icon: companionsIcon, title: 'Companions', short: 'Friends' },
  { href: '/arcade', icon: gamesIcon, title: 'Games', short: 'Games' },
] as const;
