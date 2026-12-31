import { createContext } from 'react';

/** Says a part is done, when it is drawn or can't be; nothing if it was dropped first. */
export type PartDone = (drawn: boolean) => void;

/** Tells whoever waits for the whole drawing that one of its parts has begun loading. */
export const Drawing = createContext<(() => PartDone) | undefined>(undefined);
