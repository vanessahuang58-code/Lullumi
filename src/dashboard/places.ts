import characterIcon from '@/assets/dashboard/character.svg';
import companionsIcon from '@/assets/dashboard/companions.svg';
import gamesIcon from '@/assets/dashboard/games.svg';
import gamesLit from '@/assets/dashboard/games-night.svg';
import gamesInk from '@/assets/dashboard/games-day.svg';
import libraryIcon from '@/assets/dashboard/library.svg';
import libraryLit from '@/assets/dashboard/library-night.svg';
import libraryInk from '@/assets/dashboard/library-day.svg';
import lumiverseLit from '@/assets/dashboard/lumiverse-night.svg';
import lumiverseInk from '@/assets/dashboard/lumiverse-day.svg';
import makeIcon from '@/assets/dashboard/make.svg';
import makeLit from '@/assets/dashboard/make-night.svg';
import makeInk from '@/assets/dashboard/make-day.svg';
import shopIcon from '@/assets/dashboard/shop.svg';
import shopLit from '@/assets/dashboard/shop-night.svg';
import shopInk from '@/assets/dashboard/shop-day.svg';
import storiesIcon from '@/assets/dashboard/stories.svg';
import crewCloud from '@/assets/dashboard/clouds/crew.webp';
import gamesCloud from '@/assets/dashboard/clouds/games.webp';
import libraryCloud from '@/assets/dashboard/clouds/library.webp';
import makeCloud from '@/assets/dashboard/clouds/make.webp';
import shopCloud from '@/assets/dashboard/clouds/shop.webp';
import crewGalaxy from '@/assets/dashboard/galaxies/crew.webp';
import gamesGalaxy from '@/assets/dashboard/galaxies/games.webp';
import libraryGalaxy from '@/assets/dashboard/galaxies/library.webp';
import makeGalaxy from '@/assets/dashboard/galaxies/make.webp';
import shopGalaxy from '@/assets/dashboard/galaxies/shop.webp';
import type { TimeOfDay } from '@/modes/time';

/** The dashboard's own page. */
export const dashboard = '/dashboard' as const;
/** The Lumiverse: the companion stories as planets to fly through. */
export const storyMap = '/stories' as const;

/** The books of the time of day it is, with the child's own first. */
export const library = '/library' as const;

/** Where the story map's tabs lead, in order; `short` names them on a phone. */
export const places = [
  { href: storyMap, icon: storiesIcon, title: 'Stories', short: 'Stories' },
  { href: library, icon: libraryIcon, title: 'My Library', short: 'Library' },
  { href: '/make', icon: makeIcon, title: 'Make a story', short: 'Make' },
  { href: '/shop', icon: shopIcon, title: 'Star shop', short: 'Shop' },
  { href: '/avatar', icon: characterIcon, title: 'My character', short: 'Me' },
  { href: '/crew', icon: companionsIcon, title: 'Companions', short: 'Friends' },
  { href: '/arcade', icon: gamesIcon, title: 'Games', short: 'Games' },
] as const;

/** One floating place on the dashboard: a galaxy at night, a cloud by day. */
export interface Floating {
  readonly title: string;
  readonly href: React.ComponentProps<typeof import('expo-router').Link>['href'];
  /** Its symbol, bordered to stand out: dark at night, white by day. */
  readonly icon: Readonly<Record<TimeOfDay, number>>;
  readonly shape: Readonly<Record<TimeOfDay, number>>;
  /** The light round its name at night. */
  readonly glow: string;
}

/** The places that float over the child, in the order they stand along the arch. */
export const openPlaces = {
  make: {
    title: 'Make a Story',
    href: '/make',
    icon: { night: makeLit, day: makeInk },
    shape: { night: makeGalaxy, day: makeCloud },
    glow: '#ff6cc8',
  },
  games: {
    title: 'Games & Learning',
    href: '/arcade',
    icon: { night: gamesLit, day: gamesInk },
    shape: { night: gamesGalaxy, day: gamesCloud },
    glow: '#38e0c0',
  },
  /** At the top: daytime and nighttime books are inside (Vanessa, 12-28). */
  library: {
    title: 'My Library',
    href: library,
    icon: { night: libraryLit, day: libraryInk },
    shape: { night: libraryGalaxy, day: libraryCloud },
    glow: '#8f80ff',
  },
  shop: {
    title: 'Star Shop',
    href: '/shop',
    icon: { night: shopLit, day: shopInk },
    shape: { night: shopGalaxy, day: shopCloud },
    glow: '#ffb52e',
  },
  lumiverse: {
    title: 'Lumiverse Stories',
    href: storyMap,
    icon: { night: lumiverseLit, day: lumiverseInk },
    shape: { night: crewGalaxy, day: crewCloud },
    glow: '#c070ff',
  },
} satisfies Record<string, Floating>;
