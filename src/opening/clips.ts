// Written by scripts/opening/film.py. Never edit by hand.

/** How many moments a sheet has in a row. */
export const columns = 6;

/** The first moment of each clip in kid-moves.webp, and how many it has. */
export const kidClips = {
  idle: [0, 1],
  turn: [1, 4],
  run: [5, 12],
  bounce: [17, 15],
  launch: [32, 6],
  fly: [38, 4],
  arrive: [42, 9],
} as const;

/** The same for the kid and the star together, in pair-moves.webp. */
export const pairClips = { twirl: [0, 24], raise: [24, 2], wave: [26, 10] } as const;

/** How many moments star-moves.webp has of the star turning around once. */
export const starTurns = 24;
