// Shorthands for cover specs: a subject, the child, a companion at the side,
// and Luna the star pup (a grey wolf pup with a gold star on her head).
export const S = (kind, x, y, s = 1, o = {}) => ({ kind, x, y, s, ...o });
export const kid = (x = 115, y = 585, s = 0.6, o = {}) => ({ kind: 'child', x, y, s, ...o });
export const pal = (kind, x = 490, y = 615, s = 0.45, o = {}) => ({ kind, x, y, s, ...o });
export const luna = (x, y, s, o = {}) =>
  S('wolf', x, y, s, { color: '#9ea3b0', belly: '#eef0f4', extras: ['headstar'], ...o });
