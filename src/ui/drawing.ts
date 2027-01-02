import { createContext } from 'react';

/** Says a part is done: drawn, missing when its picture can't load, or dropped before either. */
export type PartDone = (how: 'drawn' | 'missing' | 'dropped') => void;

/** Tells whoever waits for the whole drawing that one of its parts has begun loading. */
export const Drawing = createContext<(() => PartDone) | undefined>(undefined);
