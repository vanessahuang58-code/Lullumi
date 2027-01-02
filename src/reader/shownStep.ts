import { createContext, use } from 'react';

/** Where a book's step stands: on the screen, under or on the page that turns away from it, or out of sight. */
export type Standing = 'shown' | 'leaving' | 'away';

/** How the book's step around this stands; `shown` outside a book. */
export const StepStanding = createContext<Standing>('shown');

/** A step that isn't shown stops listening and reading, even while its page still turns. */
export const useStepIsShown = () => use(StepStanding) === 'shown';

/** A step out of sight holds still. */
export const useStepIsInSight = () => use(StepStanding) !== 'away';
