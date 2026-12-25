// The body both kids share, drawn around the foot of the neck. The boy's is
// the same drawing, larger. Arms hang at the sides, so any outfit fits.
import { cast, inside, shape, stroke } from './pen.mjs';

const flip = (pts) => pts.map(([x, y, c]) => [-x, y, c]);
export const both = (draw) => [draw(1), draw(-1)];
export const side = (s, pts) => (s === 1 ? pts : flip(pts));

const torso = [
  [-9.5, -30],
  [-9.5, -6],
  [-14, 3],
  [-30, 8],
  [-36, 16],
  [-32, 45],
  [-30.5, 66],
  [-32, 92],
  [0, 104],
  [32, 92],
  [30.5, 66],
  [32, 45],
  [36, 16],
  [30, 8],
  [14, 3],
  [9.5, -6],
  [9.5, -30],
];
const leg = [
  [3, 88],
  [33, 84],
  [37, 120],
  [36, 165],
  [38.5, 200],
  [37, 240],
  [35, 275],
  [17, 275],
  [16, 235],
  [14.5, 200],
  [14, 165],
  [6, 120],
];
const sock = [
  [16, 224, 1],
  [38.2, 224, 1],
  [36.6, 250],
  [36, 278],
  [16, 278],
  [16.2, 250],
];

export const body = [
  both((s) => shape(side(s, leg), { role: 'skin', size: 6 })),
  both((s) => [
    shape(side(s, sock), { role: 'socks', size: 5, shade: 0.8 }),
    stroke(
      side(s, [
        [17, 229],
        [27, 231],
        [37, 229],
      ]),
      1,
    ),
  ]),
  shape(torso, { role: 'skin', size: 6 }),
  inside(torso, [
    // The chin's shadow, and the hollow of the collar bones.
    cast(
      [
        [-20, -40, 1],
        [20, -40, 1],
        [14, -6],
        [4, -9],
        [-12, -14],
      ],
      { opacity: 0.38, blur: 1 },
    ),
    stroke(
      [
        [-17, 9],
        [-10, 10.5],
        [-3.5, 13],
      ],
      1.1,
      { opacity: 0.6 },
    ),
    stroke(
      [
        [17, 9],
        [10, 10.5],
        [3.5, 13],
      ],
      1.1,
      { opacity: 0.6 },
    ),
  ]),
];

/** Where the arm bends, for sleeves to follow: shoulder, elbow, wrist. */
export const arm = [
  [31, 17],
  [43, 48],
  [52, 78],
  [59, 104],
];
/** The bare arm, for short sleeves, from `from` down. It runs into the hand with no line across the wrist. */
export const bareArm = (s, from = -20) =>
  inside(
    side(s, [
      [0, from, 1],
      [90, from, 1],
      [90, 101, 1],
      [0, 103, 1],
    ]),
    [
      shape(
        side(s, [
          [26, 14],
          [37, 14],
          [47, 40],
          [56, 72],
          [66.2, 102],
          [69, 122],
          [54, 126],
          [51.4, 103],
          [44, 78],
          [34, 50],
        ]),
        { role: 'skin', size: 4 },
      ),
    ],
  );

/** Where the hands are, from the foot of the neck: the wrist, and the middle of a closed fist. */
export const wrist = [59, 102];
export const grip = [-61.5, 119];

/**
 * A relaxed hand, hanging: the palm faces the leg, so the thumb is in front
 * and the fingers curl a little, each a bit shorter than the last.
 */
const restHand = [
  shape(
    [
      [-4.4, -4],
      [-8.5, 5],
      [-10, 13],
      [-9.6, 21],
      [-7.4, 28],
      [-4.2, 32.5],
      [-0.6, 33.2],
      [2.2, 30.5],
      [3.6, 25],
      [5.4, 18],
      [6.4, 9],
      [4.2, -4],
    ],
    { role: 'skin', size: 3.4, line: 1.6 },
  ),
  stroke(
    [
      [-6.4, 18],
      [-5.6, 25],
      [-3.4, 31],
    ],
    1.2,
    { to: 0.5 },
  ),
  stroke(
    [
      [-2.6, 18.5],
      [-2, 25],
      [-0.2, 31.5],
    ],
    1.2,
    { to: 0.5 },
  ),
  // The thumb, from the wrist down along the first finger.
  shape(
    [
      [5.5, 0],
      [8.6, 6],
      [9.6, 13],
      [8.4, 19.5],
      [5.8, 22],
      [3.4, 19.5],
      [3.2, 13.5],
      [2, 8],
    ],
    { role: 'skin', size: 2.4, line: 0 },
  ),
  stroke(
    [
      [5.6, 0],
      [8.8, 6],
      [9.8, 13],
      [8.6, 19.7],
      [5.8, 22.2],
      [3.2, 19.6],
      [2.9, 14],
      [1.6, 9.5],
    ],
    1.8,
    { from: 0.8, to: 0.1 },
  ),
];

/**
 * A hand closed around a handle: the four fingers wrap over it side by side,
 * and the thumb folds across the first finger, inside the fist.
 */
const fist = [
  shape(
    [
      [-4.4, -4],
      [-8.6, 3],
      [-11.4, 9],
      [-12.4, 15],
      [-11.8, 21.5],
      [-9.2, 24.6],
      [-6.2, 23.8, 1],
      [-3.4, 26.4],
      [-0.4, 24.8, 1],
      [2.4, 26.8],
      [5.2, 24.6, 1],
      [8, 25],
      [10.6, 21.8],
      [11.4, 15],
      [9.6, 8],
      [6.8, 2],
      [4.2, -4],
    ],
    { role: 'skin', size: 3.6, line: 1.6 },
  ),
  ...[
    [
      [-7, 13.4],
      [-7.2, 18.5],
      [-6.2, 23.6],
    ],
    [
      [-1.4, 12.6],
      [-1.4, 18.5],
      [-0.4, 24.6],
    ],
    [
      [4.2, 13.4],
      [4.6, 18.5],
      [5.2, 24.4],
    ],
  ].map((l) => stroke(l, 1.5, { from: 0.1, to: 0.8 })),
  // Knuckles.
  ...[-9.6, -4.2, 1.4].map((x, i) =>
    stroke(
      [
        [x - 1.6, 11.6 - (i === 1 ? 1 : 0)],
        [x, 10.6 - (i === 1 ? 1 : 0)],
        [x + 1.6, 11.6 - (i === 1 ? 1 : 0)],
      ],
      0.9,
      { opacity: 0.55 },
    ),
  ),
  // The thumb lies over the first finger.
  shape(
    [
      [7.4, 4],
      [10.4, 9],
      [10.6, 14.5],
      [8.4, 18.4],
      [4.6, 19.6],
      [2.2, 17.8],
      [3.4, 15.2],
      [5.6, 12.6],
      [5.4, 8],
    ],
    { role: 'skin', size: 2.2, line: 0 },
  ),
  stroke(
    [
      [10.6, 10.4],
      [10.8, 14.6],
      [8.5, 18.6],
      [4.6, 19.8],
      [2, 17.8],
      [3.3, 15],
      [5.5, 12.4],
      [5.6, 8.6],
    ],
    1.6,
    { from: 0.5, to: 0.1 },
  ),
];
const put = (marks, x, y, s) => ({
  move: `translate(${x} ${y}) scale(${s * 1.14} 1.14) rotate(6)`,
  marks,
});
/** Both hands relaxed, or with the one on the left closed around something. */
export const hands = (holds, which) => [
  which !== 'near' && put(restHand, wrist[0], wrist[1], -1),
  which !== 'far' && put(holds ? fist : restHand, -wrist[0], wrist[1], 1),
];
