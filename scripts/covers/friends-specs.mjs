// Covers for the Meet the Lullumi Friends shelf: each companion big in the
// middle, with the child and a friend or two beside them. Same spec shape as
// specs.mjs.

const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });

/** The friends' looks, so every cover draws a companion the same way. */
const look = {
  cheddar: { kind: 'mouse', color: '#d8b98a', belly: '#fff1dc' },
};
const friend = (who, x, y, s, o = {}) => S(look[who].kind, x, y, s, { ...look[who], ...o });

export const friendsSpecs = {
  'cheddars-grand-plan-to-eat-the-moon': {
    sky: 'night',
    ground: 'moon',
    moon: [470, 130, 60],
    subjects: [
      friend('cheddar', 300, 450, 1.05, { mouth: 'open' }),
      S('cheese', 480, 630, 0.5),
      kid(115, 600, 0.55, { pose: 'up', hat: 'helmet' }),
    ],
    props: ['stars'],
  },
};
