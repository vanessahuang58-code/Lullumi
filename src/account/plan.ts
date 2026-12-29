/** What a family has: Lullumi for free, or paid. */
export type Plan = 'free' | 'paid';

/** Everyone's is free until a paid plan can be bought. */
export const currentPlan = (): Plan => 'free';
