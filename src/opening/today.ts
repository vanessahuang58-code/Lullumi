import { loadSaved, save } from '@/storage/device';
import { storageKey } from '@/storage/key';

// The opening plays once a day. What's saved is the day it last played, as `toDateString` has it.

const name = 'opening';

export const playedToday = () => loadSaved<string>(name) === new Date().toDateString();

export const rememberPlayed = () => save(name, new Date().toDateString());

/**
 * The opening's first moment is in every visitor's page. This hides it before anything shows for
 * someone who has seen it today or asks for less motion,
 * where waiting for the app would flash it.
 */
export const hidePlayedToday = {
  css:
    '.opening-played [data-testid="opening"]{display:none}' +
    '@media (prefers-reduced-motion:reduce){[data-testid="opening"]{display:none}}',
  script: `try{if(localStorage.getItem(${JSON.stringify(storageKey(name))})===JSON.stringify(new Date().toDateString()))document.documentElement.classList.add('opening-played')}catch{}`,
};
