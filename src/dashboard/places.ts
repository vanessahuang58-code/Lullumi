import characterIcon from '@/assets/dashboard/character.svg';
import companionsIcon from '@/assets/dashboard/companions.svg';
import companionsInk from '@/assets/dashboard/companions-day.svg';
import gamesIcon from '@/assets/dashboard/games.svg';
import gamesInk from '@/assets/dashboard/games-day.svg';
import libraryIcon from '@/assets/dashboard/library.svg';
import libraryInk from '@/assets/dashboard/library-day.svg';
import makeIcon from '@/assets/dashboard/make.svg';
import makeInk from '@/assets/dashboard/make-day.svg';
import moon from '@/assets/dashboard/moon.svg';
import shopIcon from '@/assets/dashboard/shop.svg';
import shopInk from '@/assets/dashboard/shop-day.svg';
import storiesIcon from '@/assets/dashboard/stories.svg';
import sun from '@/assets/dashboard/sun.svg';
import crewCloud from '@/assets/dashboard/clouds/crew.webp';
import dayCloud from '@/assets/dashboard/clouds/day.webp';
import gamesCloud from '@/assets/dashboard/clouds/games.webp';
import libraryCloud from '@/assets/dashboard/clouds/library.webp';
import makeCloud from '@/assets/dashboard/clouds/make.webp';
import nightCloud from '@/assets/dashboard/clouds/night.webp';
import shopCloud from '@/assets/dashboard/clouds/shop.webp';
import crewGalaxy from '@/assets/dashboard/galaxies/crew.webp';
import dayGalaxy from '@/assets/dashboard/galaxies/asleep.webp';
import gamesGalaxy from '@/assets/dashboard/galaxies/games.webp';
import libraryGalaxy from '@/assets/dashboard/galaxies/library.webp';
import makeGalaxy from '@/assets/dashboard/galaxies/make.webp';
import nightGalaxy from '@/assets/dashboard/galaxies/night.webp';
import shopGalaxy from '@/assets/dashboard/galaxies/shop.webp';
import type { TimeOfDay } from '@/modes/time';

/** The dashboard's own page. */
export const dashboard = '/dashboard' as const;
/** The companion stories as planets to fly through. */
export const storyMap = '/stories' as const;

/** Where the story map's tabs lead, in order; `short` names them on a phone. */
export const places = [
  { href: storyMap, icon: storiesIcon, title: 'Stories', short: 'Stories' },
  { href: '/library', icon: libraryIcon, title: 'Library', short: 'Library' },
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
  readonly icon: Readonly<Record<TimeOfDay, number>>;
  readonly shape: Readonly<Record<TimeOfDay, number>>;
  /** The light round its name at night. */
  readonly glow: string;
  /** Open only at this time of day; asleep the rest of it. */
  readonly only?: TimeOfDay;
}

/** The two that take turns: the one awake now has the top of the arch. */
export const timePlaces: Readonly<Record<TimeOfDay, Floating>> = {
  night: {
    title: 'Nighttime',
    href: { pathname: '/library', params: { mood: 'bedtime' } },
    icon: { night: moon, day: moon },
    shape: { night: nightGalaxy, day: nightCloud },
    glow: '#5aa0ff',
    only: 'night',
  },
  day: {
    title: 'Daytime',
    href: { pathname: '/library', params: { mood: 'daytime' } },
    icon: { night: sun, day: sun },
    shape: { night: dayGalaxy, day: dayCloud },
    glow: '#8d8ac0',
    only: 'day',
  },
};

/** The places that are always open. */
export const openPlaces = {
  library: {
    title: 'Library',
    href: '/library',
    icon: { night: libraryIcon, day: libraryInk },
    shape: { night: libraryGalaxy, day: libraryCloud },
    glow: '#8f80ff',
  },
  make: {
    title: 'Make a Story',
    href: '/make',
    icon: { night: makeIcon, day: makeInk },
    shape: { night: makeGalaxy, day: makeCloud },
    glow: '#ff6cc8',
  },
  games: {
    title: 'Games',
    href: '/arcade',
    icon: { night: gamesIcon, day: gamesInk },
    shape: { night: gamesGalaxy, day: gamesCloud },
    glow: '#38e0c0',
  },
  shop: {
    title: 'Star Shop',
    href: '/shop',
    icon: { night: shopIcon, day: shopInk },
    shape: { night: shopGalaxy, day: shopCloud },
    glow: '#ffb52e',
  },
  companions: {
    title: 'Companions',
    href: storyMap,
    icon: { night: companionsIcon, day: companionsInk },
    shape: { night: crewGalaxy, day: crewCloud },
    glow: '#c070ff',
  },
} satisfies Record<string, Floating>;
