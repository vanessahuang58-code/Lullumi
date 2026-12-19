// How each Lullumi friend is drawn on the True Stories and Learning Nook
// covers, so every shelf draws a friend the same way.
import { S } from './shorthands.mjs';

/** How each friend is drawn on True Stories and Learning Nook covers. */
export const look = {
  lumi: { kind: 'fox' },
  luna: {
    kind: 'pup',
    color: '#c9b8f2',
    belly: '#f4efff',
    extras: ['scarf'],
    scarfColor: '#ffd36a',
  },
  dream: { kind: 'bunny' },
  nova: { kind: 'cat', color: '#9aa3c9', belly: '#e6e9f6' },
  barnaby: { kind: 'bear', hat: 'nightcap' },
  cheddar: { kind: 'mouse', color: '#d8b98a', belly: '#fff1dc' },
  mochi: { kind: 'bear', color: '#f4f1ea', belly: '#ffffff', mask: '#2a2a33' },
  moth: { kind: 'moth' },
  homer: { kind: 'otter' },
  bramble: { kind: 'hedgehog' },
  hazel: { kind: 'owl' },
  merlin: { kind: 'eagle' },
  lulu: { kind: 'firefly' },
  tiny: { kind: 'dino', color: '#7fb08a' },
  nori: { kind: 'whale', color: '#b7c6d6', spout: false },
  stretch: { kind: 'giraffe' },
  rascal: { kind: 'raccoon' },
  sparky: { kind: 'dragon' },
  opal: { kind: 'unicorn' },
  rory: { kind: 'lion' },
  maple: { kind: 'redpanda' },
  mimi: { kind: 'turtle' },
  gumdrop: { kind: 'bear', color: '#a7a9ad', belly: '#e8e8ec' },
  braille: { kind: 'frog', color: '#f5a8c4', belly: '#ffe0ec', extras: [] },
};
export const friend = (who, x, y, s, o = {}) => S(look[who].kind, x, y, s, { ...look[who], ...o });
