// What each answer's picture shows at a story's choice moments: the child doing
// the answer, drawn with the cover toolkit (scripts/covers) on a 600x800 card.
// Keyed by story id, then one [first answer, second answer] pair per choice moment,
// in the order of the story's `choices`. Specs are cover specs (see compose.mjs).

const yellow = '#f2c430';

export const choiceSpecs = {
  'night-the-stars-fell-down': [
    [
      // In a pocket: the little star peeks out of the child's pocket, glowing.
      {
        sky: 'night',
        ground: 'garden',
        moon: [480, 120, 40],
        subjects: [
          { kind: 'child', x: 300, y: 470, s: 1.25, pose: 'down', pajamas: true, mouth: 'smile' },
        ],
        front: [{ kind: 'star', x: 345, y: 600, s: 0.34 }],
        props: ['sparkles'],
      },
      // In cupped hands: the child holds the little star close.
      {
        sky: 'night',
        ground: 'garden',
        moon: [110, 120, 40],
        subjects: [
          { kind: 'child', x: 300, y: 470, s: 1.25, pose: 'hug', pajamas: true, mouth: 'open' },
        ],
        front: [{ kind: 'star', x: 300, y: 545, s: 0.3 }],
        props: ['sparkles'],
      },
    ],
    [
      // A wave: the child waves up at two owls in a tree.
      {
        sky: 'night',
        ground: 'forest',
        moon: [480, 110, 38],
        backdrop: [{ kind: 'tree', x: 440, y: 330, s: 0.95 }],
        subjects: [
          { kind: 'child', x: 210, y: 520, s: 1.1, pose: 'wave', pajamas: true, mouth: 'open' },
          { kind: 'owl', x: 420, y: 250, s: 0.5, float: true },
          { kind: 'owl', x: 500, y: 300, s: 0.4, float: true },
        ],
        props: ['stars'],
      },
      // A soft hoot: the child hoots softly, an owl hoots back.
      {
        sky: 'night',
        ground: 'forest',
        moon: [110, 110, 38],
        subjects: [
          { kind: 'owl', x: 410, y: 380, s: 0.85, float: true },
          { kind: 'child', x: 190, y: 540, s: 1.0, pose: 'down', pajamas: true, mouth: 'o' },
        ],
        props: ['notes'],
      },
    ],
  ],
  'collected-clouds': [
    [
      // A raincoat: the child zipped up in a sunny yellow raincoat in the rain.
      {
        sky: 'dusk',
        ground: 'meadow',
        outfit: yellow,
        subjects: [
          { kind: 'child', x: 300, y: 480, s: 1.25, pose: 'up', mouth: 'open' },
          { kind: 'cloudFriend', x: 300, y: 150, s: 0.55, float: true, color: '#b8bcd8' },
        ],
        props: ['rain'],
      },
      // An umbrella: the child under a big umbrella, pitter-patter.
      {
        sky: 'dusk',
        ground: 'meadow',
        subjects: [
          { kind: 'child', x: 300, y: 520, s: 1.1, pose: 'wave', mouth: 'smile' },
          { kind: 'umbrella', x: 190, y: 383, s: 0.9, float: true, color: '#7a5ce8' },
        ],
        props: ['rain'],
      },
    ],
    [
      // A big hug: the child hugs the storm cloud.
      {
        sky: 'day',
        ground: 'clouds',
        subjects: [
          { kind: 'cloudFriend', x: 300, y: 400, s: 1.05, float: true, color: '#c8cce0' },
          { kind: 'child', x: 300, y: 560, s: 1.0, pose: 'hug', mouth: 'smile' },
        ],
        props: ['sparkles'],
      },
      // A silly song: the child sings, the cloud almost smiles.
      {
        sky: 'day',
        ground: 'clouds',
        subjects: [
          { kind: 'child', x: 220, y: 540, s: 1.05, pose: 'up', mouth: 'open' },
          { kind: 'cloudFriend', x: 430, y: 260, s: 0.7, float: true, color: '#c8cce0' },
        ],
        props: ['notes'],
      },
    ],
  ],
};
