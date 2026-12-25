// Things to wear and hold. What goes on the head is drawn around the girl's
// head; what goes on the neck or in the hand, around the foot of the neck.
// Each names its layers: `behind` the hair, `under` the front hair, `over` it.
import { both, grip, hands } from './body.mjs';
import { ring, star } from './clothes.mjs';
import { band, bounds, cast, inside, raw, sample, shape, shine, stroke } from './pen.mjs';

const gold = 'url(#gold)';
const turn = (marks, deg, x, y, s = 1) => ({
  move: `translate(${x} ${y}) rotate(${deg}) scale(${s})`,
  marks,
});
/** A line with its own ink outline, such as wire, cord or a strap. */
const wire = (pts, w, color, o = {}) => [
  stroke(pts, w + Math.min(2.4, w), { from: 1, to: 1 }),
  stroke(pts, w, { from: 1, to: 1, color }),
  o.shine !== false &&
    stroke(
      pts.map(([x, y]) => [x - w * 0.16, y - w * 0.18]),
      w * 0.34,
      { from: 0.4, to: 0.4, color: '#fff', opacity: 0.5 },
    ),
];
const oval = (x, y, rx, ry, deg = 0, n = 16) => {
  const a = (deg * Math.PI) / 180;
  return ring(0, 0, rx, ry, n).map(([p, q]) => [
    x + p * Math.cos(a) - q * Math.sin(a),
    y + p * Math.sin(a) + q * Math.cos(a),
  ]);
};

/** A ribbon bow, tied: two loops with their insides showing, a knot, two tails. */
export const ribbon = (fill, tails = true) => [
  tails &&
    both((s) => [
      shape(
        [
          [s * 2, 3],
          [s * 11, 13],
          [s * 17, 28, 1],
          [s * 11.5, 26.5, 1],
          [s * 7, 31, 1],
          [s * 4, 17],
          [s * -1, 6],
        ],
        { fill, size: 3, line: 1.6 },
      ),
      stroke(
        [
          [s * 3, 6],
          [s * 8, 16],
          [s * 10, 24],
        ],
        1.1,
        { from: 0.6, to: 0, opacity: 0.7 },
      ),
    ]),
  both((s) => {
    const loop = [
      [s * 1, -4],
      [s * 13, -15],
      [s * 26, -16],
      [s * 31, -5],
      [s * 28, 8],
      [s * 16, 11],
      [s * 1, 4],
    ];
    return [
      shape(loop, { fill, size: 5, line: 2 }),
      inside(loop, [
        cast(
          [
            [s * 14, -5],
            [s * 24, -9],
            [s * 28, -3],
            [s * 24, 4],
            [s * 14, 3],
          ],
          { opacity: 0.4, blur: 1 },
        ),
        stroke(
          [
            [s * 3, -1],
            [s * 10, -4.5],
            [s * 18, -6],
          ],
          1.5,
          { from: 0.9, to: 0 },
        ),
        stroke(
          [
            [s * 3, 2],
            [s * 9, 4],
            [s * 16, 4.4],
          ],
          1.3,
          { from: 0.9, to: 0 },
        ),
        shine(
          [
            [s * 11, -11.5],
            [s * 20, -13.8],
            [s * 25, -12.5],
            [s * 18, -10.6],
          ],
          0.5,
        ),
      ]),
    ];
  }),
  shape(
    [
      [-5, -5.5],
      [0, -6.6],
      [5, -5.5],
      [6, 0],
      [5, 5.4],
      [0, 6.6],
      [-5, 5.4],
      [-6, 0],
    ],
    { fill, size: 2.6, line: 1.6 },
  ),
  stroke(
    [
      [-1.6, -3.6],
      [-0.8, 0],
      [-1.8, 3.6],
    ],
    1,
    { opacity: 0.6 },
  ),
];

/** Glasses. The lenses sit round each eye, the bridge rests on the nose, and an arm goes back over the ear. */
const glasses = ({ rim = '#C98F3C', w = 3, near, far, lens = '#DDEBFF', tint = 0.1, box }) => {
  const n = near ?? oval(183, 137, 36, 33, -6);
  const f = far ?? oval(263, 121, 22.5, 31, -5);
  const at = box ?? { left: [148, 131], in: [218, 128], out: [241, 125], right: [285, 116] };
  return {
    under: wire([at.left, [138, 132], [127, 137], [122, 146]], w, rim, { shine: false }),
    over: [
      ...[n, f].map((l) => [shape(l, { fill: lens, line: 0, shade: 0, light: 0, veil: tint })]),
      wire(
        [at.in, [(at.in[0] + at.out[0]) / 2, Math.min(at.in[1], at.out[1]) - 5], at.out],
        w,
        rim,
      ),
      ...[n, f].map((l) => wire([...l, l[0], l[1]], w, rim)),
      // A slanted glint across each lens.
      ...[n, f].map((l) => {
        const [x0, y0, x1, y1] = bounds(shape(l).d);
        const [w0, h0] = [x1 - x0, y1 - y0];
        const at = (a, b) => [x0 + w0 * a, y0 + h0 * b, 1];
        return inside(l, [
          shine([at(0.3, 0), at(0.52, 0), at(0.16, 0.62), at(0, 0.5)], 0.3),
          shine([at(0.6, 0), at(0.67, 0), at(0.28, 0.72), at(0.22, 0.68)], 0.3),
        ]);
      }),
    ],
  };
};

/** A wide hat, pushed down on the head and tilted: brim behind, brim in front, crown between. */
const hat = ({
  color = '#E9C88E',
  band: trim = '#E4708A',
  wide = 150,
  weave = true,
  knot = [118, 44],
  tall = 0,
}) => {
  const deg = -7;
  const c = [203, 46];
  const brim = oval(c[0], c[1], wide, 35, deg, 24);
  const dome = [
    [101, 62],
    [103, 16 - tall * 0.4],
    [122, -30 - tall],
    [164, -56 - tall],
    [214, -61 - tall],
    [260, -47 - tall],
    [289, -14 - tall * 0.7],
    [301, 34],
    [280, 62],
    [200, 78],
    [130, 76],
  ];
  // The brim's front edge, and where the crown meets it.
  const seam = (k, y = 0) => {
    const a = (deg * Math.PI) / 180;
    return Array.from({ length: 13 }, (_, i) => {
      const t = Math.PI - (i / 12) * Math.PI;
      const [p, q] = [Math.cos(t) * 100.5, Math.sin(t) * 20 * k + y];
      return [
        c[0] - 1 + p * Math.cos(a) - q * Math.sin(a),
        c[1] - 6 + p * Math.sin(a) + q * Math.cos(a),
      ];
    });
  };
  const ringOf = (k) => oval(c[0], c[1], wide * k, 35 * k, deg, 24);
  return {
    tuck: true,
    behind: [
      shape(brim, { fill: color, size: 8, shade: 1.6, light: 0 }),
      inside(brim, [
        cast(oval(c[0], c[1] + 6, wide * 0.94, 30, deg, 24), { opacity: 0.35, blur: 4 }),
      ]),
    ],
    over: [
      // The brim's shadow falls on the hair and forehead.
      cast(
        oval(c[0] - 2, c[1] + 11, 98, 36, deg, 20).map(([x, y]) => [x, Math.max(y, 48)]),
        { opacity: 0.34, blur: 3 },
      ),
      shape(brim, { fill: color, size: 7 }),
      inside(brim, [
        weave &&
          [0.94, 0.86, 0.78, 0.7].map((k) => {
            const r = ringOf(k);
            return stroke([...r, r[0]], 1.1, { from: 1, to: 1, opacity: 0.22 });
          }),
        cast(oval(c[0] + 4, c[1] + 2, 108, 25, deg, 20), { opacity: 0.34, blur: 3 }),
      ]),
      (() => {
        const low = seam(1);
        const line = [
          ...low.map(([x, y], i) => (i === 0 || i === 12 ? [x, y, 1] : [x, y])),
          ...dome.slice(1, 8).reverse(),
        ];
        const strip = [
          ...seam(1).map(([x, y], i) => (i === 0 || i === 12 ? [x, y, 1] : [x, y])),
          ...seam(1, -21)
            .reverse()
            .map(([x, y], i) => (i === 0 || i === 12 ? [x, y, 1] : [x, y])),
        ];
        return [
          shape(line, { fill: color, size: 13 }),
          inside(line, [
            weave &&
              [24, 38, 52, 66, 80, 92].map((y) =>
                stroke(seam(1 - y * 0.004, -y), 1.1, { from: 0.4, to: 0.4, opacity: 0.22 }),
              ),
            stroke(
              [
                [126, 2 - tall],
                [142, -28 - tall],
                [172, -46 - tall],
              ],
              11,
              { from: 0, to: 0, color: '#FFF2D6', opacity: 0.42 },
            ),
            cast(seam(1, -17).concat(seam(1, -26).reverse()), { opacity: 0.28, blur: 2 }),
            shape(strip, { fill: trim, size: 4, line: 1.6 }),
          ]),
          shape(line, {
            d: undefined,
            fill: 'none',
            size: 0,
            line: 0,
            shade: 0,
            light: 0,
            ...{ d: shape(line).d },
          }),
        ];
      })(),
      knot && turn(ribbon(trim), -22, knot[0], knot[1], 1.15),
    ],
  };
};

/** A necklace: it comes from behind the neck, over the collar bones, and the charm hangs in the middle. */
const chain = (bead, low = 21) => {
  const line = [
    [-8.6, -9],
    [-9.6, -3],
    [-12, 4],
    [-9, low * 0.68],
    [0, low],
    [9, low * 0.68],
    [12, 4],
    [9.6, -3],
    [8.6, -9],
  ];
  return [
    stroke(
      line.map(([x, y]) => [x + 0.6, y + 2.4]),
      2.6,
      { from: 0.5, to: 0.5, color: '#3B1D4F', opacity: 0.32 },
    ),
    ...bead(line),
  ];
};

/** A hand round a cup, seen from the front: four fingers across it, the palm behind, the wrist following the arm. */
const wrapped = (reach = 0) => {
  const finger = (y, x, r, tilt) => {
    const at = (a, b) => [a, y + b + (a + 14) * tilt];
    return [
      shape(
        [
          at(-15.5, -r * 0.9),
          at(-8, -r * 1.08),
          at(x - 5, -r),
          at(x, -r * 0.72),
          at(x + 1.8, 0.1),
          at(x, r * 0.8),
          at(x - 5, r),
          at(-8, r),
          at(-15.5, r * 0.9),
          at(-18, 0),
        ],
        { role: 'skin', size: 2.2, line: 1.6 },
      ),
      // A short nail, and the crease where the finger bends.
      stroke(
        [
          at(x - 3, -r * 0.5),
          at(x - 0.4, -r * 0.42),
          at(x + 0.4, 0.2),
          at(x - 0.6, r * 0.42),
          at(x - 3, r * 0.44),
        ],
        0.9,
        { from: 0.6, to: 0.4, opacity: 0.5 },
      ),
      stroke([at(-6, -r * 0.7), at(-5.2, -r * 0.1)], 0.9, { opacity: 0.5 }),
    ];
  };
  return [
    // The back of the hand, running into the wrist.
    shape(
      [
        [-13, -12],
        [-18.5, -10],
        [-22, -3],
        [-22.5, 5],
        [-21.5, 12],
        [-18, 17.5],
        [-9, 16],
        [-7, 0],
      ],
      { role: 'skin', size: 3, line: 1.6 },
    ),
    finger(11.6, 1.6 + reach, 3.1, -0.1),
    finger(5.6, 6 + reach, 3.4, -0.1),
    finger(-0.8, 7.4 + reach, 3.5, -0.1),
    finger(-7.2, 5.4 + reach, 3.4, -0.1),
    // The knuckles belong to the hand: no line between.
    shape(
      [
        [-13, -10],
        [-17.6, -8.4],
        [-20.6, -2],
        [-20.8, 5],
        [-19.6, 11],
        [-15, 13.4],
        [-12.6, 6],
        [-12.2, -3],
      ],
      { role: 'skin', line: 0, shade: 0, light: 0 },
    ),
    ...[-4.2, 2.2, 8.4].map((y) =>
      stroke(
        [
          [-9, y - 0.6],
          [-13, y + 0.1],
          [-16, y + 1.2],
        ],
        1.4,
        { from: 0.8, to: 0 },
      ),
    ),
  ];
};

/** Bubble tea: a clear cup, a lid, a straw, and pearls at the bottom. */
const bubbleTea = (() => {
  const cup = [
    [-14.5, -20, 1],
    [14.5, -20, 1],
    [12.6, 4],
    [10.8, 24],
    [7, 27.4],
    [0, 28.2],
    [-7, 27.4],
    [-10.8, 24],
    [-12.6, 4],
  ];
  const pearls = [
    [-7.4, 23],
    [-0.6, 24.4],
    [6.4, 23],
    [-9, 16.2],
    [-2.8, 17.6],
    [3.4, 17.2],
    [9, 15.8],
    [-6, 10.4],
    [0.4, 10.8],
    [6.4, 9.6],
    [-9.6, 5.4],
    [-2.4, 4.6],
    [9.6, 3.6],
  ];
  return [
    wire(
      [
        [2, -18],
        [6, -36],
        [9.6, -52],
      ],
      4.4,
      '#8E5FC4',
    ),
    shape(cup, { fill: '#EFC59B', size: 4, line: 2 }),
    inside(cup, [
      cast(
        [
          [-20, -8],
          [0, -5],
          [20, -9],
          [20, -30],
          [-20, -30],
        ],
        { color: '#FFF6E8', opacity: 0.85, blur: 1 },
      ),
      cast(
        [
          [-20, 6],
          [0, 0],
          [20, 5],
          [20, 40],
          [-20, 40],
        ],
        { color: '#A25B6E', opacity: 0.4, blur: 3 },
      ),
      ...pearls.map(([x, y]) => [
        shape(ring(x, y, 3.5), { fill: '#4B2467', size: 1.4, line: 0.9 }),
        shine(ring(x - 1.1, y - 1.3, 1, 0.8, 6), 0.95),
      ]),
      shine(
        [
          [-11.4, -15],
          [-9, -15],
          [-7.4, 8],
          [-6.6, 20],
          [-8.6, 20],
          [-10.2, 4],
        ],
        0.5,
      ),
      stroke(
        [
          [11, -14],
          [10, 2],
          [8.4, 18],
        ],
        1.6,
        { from: 0, to: 0, color: '#fff', opacity: 0.7 },
      ),
    ]),
    shape(
      [
        [-13, -22, 1],
        [-10.6, -30],
        [0, -33.4],
        [10.6, -30],
        [13, -22, 1],
      ],
      { fill: '#EAF3FF', size: 3, line: 1.6 },
    ),
    shape(oval(3.6, -31, 4, 1.8, -8, 8), { fill: '#6B4B94', size: 0.6, line: 1.2 }),
    wire(
      [
        [3.6, -31],
        [6.6, -42],
        [9.6, -54],
      ],
      4.4,
      '#8E5FC4',
    ),
    shape(
      [
        [-16.2, -24, 1],
        [16.2, -24, 1],
        [16.6, -20.4],
        [15.6, -18, 1],
        [-15.6, -18, 1],
        [-16.6, -20.4],
      ],
      { fill: '#F8FBFF', size: 1.8, line: 1.7 },
    ),
  ];
})();

/** A little satchel, hanging by its handle from a closed hand. */
const satchel = (() => {
  const sack = [
    [-25, 30],
    [0, 27.5],
    [25, 30],
    [31, 46],
    [31, 66],
    [22, 76],
    [0, 78.5],
    [-22, 76],
    [-31, 66],
    [-31, 46],
  ];
  const flap = [
    [-25.5, 29.6],
    [0, 27],
    [25.5, 29.6],
    [30.6, 44],
    [21, 55],
    [0, 60.5],
    [-21, 55],
    [-30.6, 44],
  ];
  return [
    wire(
      [
        [-17, 33],
        [-17, 16],
        [-12.5, 3],
        [0, -1.6],
        [12.5, 3],
        [17, 16],
        [17, 33],
      ],
      4.6,
      '#B9586F',
    ),
    shape(sack, { fill: '#F2A0B4', size: 7 }),
    inside(sack, [
      cast(
        flap.map(([x, y]) => [x, y + 4]),
        { opacity: 0.32, blur: 2 },
      ),
    ]),
    shape(flap, { fill: '#F7B7C6', size: 5 }),
    stroke(
      flap
        .slice(3, 8)
        .concat([flap[0]])
        .map(([x, y]) => [x * 0.89, 41 + (y - 41) * 0.8]),
      1,
      { from: 0.8, to: 0.8, color: '#FFF4DF', opacity: 0.9 },
    ),
    both((s) => shape(ring(s * 17, 33.5, 3), { fill: gold, size: 1, line: 1.4 })),
    star(0, 58, 9.5),
    shine(
      [
        [-22, 36],
        [-14, 33],
        [-4, 32],
        [-13, 36.5],
        [-21, 42],
      ],
      0.5,
    ),
  ];
})();

/** A thick knitted scarf: wound round the neck, bunched under the chin, one end hanging. */
const scarf = (fill) => {
  const tail = [
    [6, 12],
    [20, 10],
    [25, 34],
    [26, 62, 1],
    [9, 64, 1],
    [8, 36],
  ];
  const low = [
    [-31, -4],
    [-20, -9],
    [0, -6],
    [20, -9],
    [31, -4],
    [33, 7],
    [22, 18],
    [0, 23],
    [-22, 18],
    [-33, 7],
  ];
  const high = [
    [-27, -20],
    [-10, -24],
    [10, -24],
    [27, -20],
    [32, -9],
    [24, 1],
    [6, 7],
    [-14, 5],
    [-30, -3],
    [-32, -12],
  ];
  const knit = (line, xs, y0, y1, lean) =>
    inside(
      line,
      xs.map((x) =>
        stroke(
          [
            [x * 0.86, y0 + Math.abs(x) * -0.05],
            [x + lean, (y0 + y1) / 2],
            [x * 0.9 + lean * 2, y1 - Math.abs(x) * 0.12],
          ],
          1.4,
          { from: 0.2, to: 0.2, opacity: 0.55 },
        ),
      ),
    );
  const xs = [-28, -22, -16, -10, -4, 2, 8, 14, 20, 26];
  return [
    shape(tail, { fill, size: 4 }),
    inside(tail, [
      ...[11, 15, 19, 23].map((x) =>
        stroke(
          [
            [x - 1, 10],
            [x + 1, 36],
            [x + 1, 62],
          ],
          1.3,
          { from: 0.4, to: 0.4, opacity: 0.5 },
        ),
      ),
      cast(
        low.map(([x, y]) => [x, y + 6]),
        { opacity: 0.4, blur: 2 },
      ),
    ]),
    ...[11, 15, 19, 23].map((x) =>
      wire(
        [
          [x, 63],
          [x + 0.6, 68],
          [x, 72],
        ],
        1.8,
        fill,
        { shine: false },
      ),
    ),
    shape(low, { fill, size: 6 }),
    knit(low, xs, -6, 22, 2),
    inside(low, [
      cast(
        high.map(([x, y]) => [x, y + 6]),
        { opacity: 0.4, blur: 2 },
      ),
    ]),
    shape(high, { fill, size: 6 }),
    knit(high, xs, -23, 5, -2),
  ];
};

const beads = (line, n, r, fill) => {
  const at = (t) => {
    const k = t * (line.length - 1);
    const i = Math.min(line.length - 2, Math.floor(k));
    return [0, 1].map((c) => line[i][c] + (line[i + 1][c] - line[i][c]) * (k - i));
  };
  return Array.from({ length: n }, (_, i) => {
    const [x, y] = at(i / (n - 1));
    return [
      shape(ring(x, y, r, r, 8), { fill, size: r * 0.4, line: 1.1 }),
      shine(ring(x - r * 0.3, y - r * 0.35, r * 0.28, r * 0.24, 6), 0.9),
    ];
  });
};

/** Flowers, gems and other small things that several pieces are made of. */
const heart = (x, y, r, o = {}) =>
  shape(
    [
      [x, y + r * 0.95, 1],
      [x - r * 0.75, y + r * 0.25],
      [x - r, y - r * 0.35],
      [x - r * 0.55, y - r * 0.82],
      [x, y - r * 0.4, 1],
      [x + r * 0.55, y - r * 0.82],
      [x + r, y - r * 0.35],
      [x + r * 0.75, y + r * 0.25],
    ],
    { size: r * 0.3, line: 1.5, ...o },
  );
const gem = (x, y, r, fill, ry = r) => [
  shape(ring(x, y, r, ry, 8), { fill, size: r * 0.4, line: 1.2 }),
  shine(ring(x - r * 0.3, y - ry * 0.36, r * 0.32, ry * 0.26, 6), 0.9),
];
const flower = (x, y, r, fill, heartFill = '#FFD86B', petals = 5, spin = 0) => {
  const at = (a, k) => [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k];
  return [
    ...Array.from({ length: petals }, (_, i) => {
      const a = spin + (i / petals) * Math.PI * 2;
      const w = 2.3 / petals;
      return [
        shape(
          [
            at(a, 0.12),
            at(a - w, 0.72),
            at(a - w * 0.42, 1.02),
            at(a, 0.93),
            at(a + w * 0.42, 1.02),
            at(a + w, 0.72),
          ],
          {
            fill,
            size: r * 0.2,
            line: 1.4,
          },
        ),
        stroke([at(a, 0.3), at(a + 0.03, 0.5), at(a, 0.7)], 1, { from: 0.8, to: 0, opacity: 0.4 }),
      ];
    }),
    shape(ring(x, y, r * 0.27, r * 0.27, 8), { fill: heartFill, size: r * 0.09, line: 1.2 }),
  ];
};
const rose = (x, y, r, fill) => {
  const petal = (a, k, w) => {
    const at = (b, q) => [x + Math.cos(b) * r * q, y + Math.sin(b) * r * q * 0.94];
    return shape(
      [
        at(a - w, k * 0.55),
        at(a - w * 0.8, k),
        at(a, k * 1.08),
        at(a + w * 0.8, k),
        at(a + w, k * 0.55),
      ],
      {
        fill,
        size: r * 0.2,
        line: 1.4,
      },
    );
  };
  return [
    ...[0.3, 1.55, 2.8, 4.1, 5.3].map((a) => petal(a, 1, 0.8)),
    ...[0.9, 3, 5.1].map((a) => petal(a, 0.72, 1.1)),
    shape(ring(x, y, r * 0.42, r * 0.4, 8), { fill, size: r * 0.14, line: 1.3 }),
    stroke(
      Array.from({ length: 8 }, (_, i) => [
        x + Math.cos(i * 0.85) * r * (0.33 - i * 0.035),
        y + Math.sin(i * 0.85) * r * (0.31 - i * 0.035),
      ]),
      1.4,
      { from: 0.8, to: 0.2 },
    ),
  ];
};
const leaf = (x, y, l, deg, fill = '#6FA873') =>
  turn(
    [
      shape(
        [
          [0, 0, 1],
          [l * 0.35, -l * 0.27],
          [l * 0.75, -l * 0.18],
          [l, 0, 1],
          [l * 0.7, l * 0.2],
          [l * 0.3, l * 0.22],
        ],
        { fill, size: l * 0.12, line: 1.4 },
      ),
      stroke(
        [
          [l * 0.08, 0],
          [l * 0.5, -l * 0.02],
          [l * 0.88, 0],
        ],
        1,
        { from: 0.6, to: 0, opacity: 0.6 },
      ),
    ],
    deg,
    x,
    y,
  );

/**
 * A band over the top of the head: its middle rests on the crown of the hair,
 * its ends go down behind the ears and are lost in the hair. `lift` moves it
 * back from the forehead.
 */
const over = (lift = 0) => [
  [107 - lift * 0.1, 92],
  [112, 62 - lift * 0.5],
  [138, 34 - lift],
  [174, 18 - lift],
  [212, 13 - lift],
  [250, 19 - lift],
  [280, 38 - lift * 0.7],
  [296, 72],
];
/** `at(t)` along a line: a point, and the way out from the head there. */
const along = (line) => {
  const s = sample(line, 60);
  return (t) => {
    const i = Math.min(59, Math.max(1, Math.round(t * 60)));
    const [a, b] = [s[i - 1], s[i + 1] ?? s[i]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return { x: s[i][0], y: s[i][1], nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l };
  };
};
const strap = (line, w, o, k = 0.35) => {
  const b = band(line, (t) => w * (k + (1 - k) * Math.sin(Math.PI * t) ** 0.5), 30);
  return [dropOf(b.d, 4), shape(b.d, { size: w * 0.6, line: 1.6, ...o })];
};
/** What a thing on the hair drops on it. */
const dropOf = (d, y = 4) => ({
  move: `translate(1 ${y})`,
  marks: [cast(d, { opacity: 0.34, blur: 2 })],
});
const headband = (fill, w, extra, lift) => {
  const line = over(lift);
  return { over: [strap(line, w, { fill }), extra?.(along(line))] };
};

/** A sparkle: four long points. */
const sparkle = (x, y, r, fill = '#FFF1C4') =>
  raw(
    `<path d="M${x} ${y - r}Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y}Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r}Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y}Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z" fill="${fill}"/>`,
  );

/** A crown that goes round the head: its far side shows inside, its band bends round the front. */
const crownPiece = () => {
  const deg = -6;
  const c = [204, 6];
  const rim = (k, y) =>
    Array.from({ length: 15 }, (_, i) => {
      const t = Math.PI - (i / 14) * Math.PI;
      const [p, q] = [Math.cos(t) * 74, Math.sin(t) * 17 * k + y];
      const a = (deg * Math.PI) / 180;
      return [c[0] + p * Math.cos(a) - q * Math.sin(a), c[1] + p * Math.sin(a) + q * Math.cos(a)];
    });
  const low = rim(1, 0);
  const points = rim(1, -20);
  const zig = [];
  for (let i = 0; i < 14; i += 2) {
    const [a, b] = [points[i], points[i + 2]];
    const m = points[i + 1];
    const high = [26, 34, 42, 48, 42, 34, 26][i / 2];
    if (!i) zig.push([a[0], a[1] - 6, 1]);
    zig.push(
      [m[0] - (204 - m[0]) * 0.08, m[1] - high + 6, 1],
      [b[0], b[1] + (i === 12 ? -6 : 3), 1],
    );
  }
  const front = [...low.map((p, i) => (i === 0 || i === 14 ? [...p, 1] : p)), ...zig.reverse()];
  const inner = rim(-1, -16);
  return {
    behind: [
      shape([...inner.map((p) => [p[0], p[1] - 16]), ...rim(-1, 0).reverse()], {
        fill: '#C98A35',
        size: 5,
        shade: 2,
      }),
    ],
    over: [
      dropOf(shape(front).d, 5),
      shape(front, { fill: gold, size: 6 }),
      inside(front, [
        stroke(rim(1, -13), 1.4, { from: 1, to: 1, opacity: 0.45 }),
        stroke(rim(1, -4), 1.2, { from: 1, to: 1, opacity: 0.35 }),
      ]),
      ...[2, 5, 7, 9, 12].map((i) => {
        const [x, y] = rim(1, -8.5)[i];
        return gem(x, y, i === 7 ? 6.4 : 4.6, i === 7 ? '#E3608A' : i % 2 ? '#7FB4F0' : '#B78AE8');
      }),
      ...zig.filter((_, i) => i % 2).map(([x, y]) => gem(x, y - 2, 3.6, '#FFF3D8')),
    ],
  };
};
const tiara = () => {
  const line = over(4);
  const at = along(line);
  const peaks = [
    [0.3, 12],
    [0.4, 19],
    [0.5, 30],
    [0.6, 19],
    [0.7, 12],
  ];
  const swirl = (t0, t1, h) => {
    const [a, b] = [at(t0), at(t1)];
    const m = at((t0 + t1) / 2);
    return wire(
      [
        [a.x, a.y],
        [m.x + m.nx * h * 0.9 - (b.x - a.x) * 0.24, m.y + m.ny * h * 0.72],
        [m.x + m.nx * h, m.y + m.ny * h],
        [m.x + m.nx * h * 0.9 + (b.x - a.x) * 0.24, m.y + m.ny * h * 0.72],
        [b.x, b.y],
      ],
      2.6,
      '#F1DFA8',
    );
  };
  return {
    over: [
      ...peaks.map(([t, h]) => swirl(t - 0.065, t + 0.065, h)),
      strap(line, 4, { fill: '#F3E3B2' }),
      ...peaks.map(([t, h]) => {
        const p = at(t);
        return [
          gem(
            p.x + p.nx * h,
            p.y + p.ny * h,
            t === 0.5 ? 5.4 : 3.8,
            t === 0.5 ? '#8CC4F5' : '#FFF6EC',
            t === 0.5 ? 7 : 4.4,
          ),
          gem(p.x + p.nx * h * 0.42, p.y + p.ny * h * 0.42, 2.7, '#F5A8C6'),
        ];
      }),
      ...[0.22, 0.3, 0.38, 0.46, 0.54, 0.62, 0.7, 0.78].map((t) => {
        const p = at(t);
        return gem(p.x, p.y, 2.2, '#FFFFFF');
      }),
    ],
  };
};

/** Something set on the hair at the left of the head, turned with its curve. */
const clip = (marks, x = 124, y = 38, deg = -34, s = 1) => ({
  over: [
    turn(cast(ring(1.5, 5, 17, 13), { opacity: 0.36, blur: 3 }), deg, x, y, s),
    turn(marks, deg, x, y, s),
  ],
});
const butterfly = [
  both((s) => [
    shape(
      [
        [0, -1],
        [s * 7, -14],
        [s * 19, -18],
        [s * 22, -8],
        [s * 14, 1],
        [s * 2, 3],
      ],
      { fill: '#8FA9F2', size: 4, line: 1.6 },
    ),
    shape(
      [
        [0, 2],
        [s * 10, 2],
        [s * 16, 9],
        [s * 11, 17],
        [s * 4, 13],
      ],
      { fill: '#C49BEF', size: 3, line: 1.6 },
    ),
    shape(ring(s * 14, -10, 3.2), { fill: '#FFE6A8', size: 1, line: 0 }),
  ]),
  shape(
    [
      [-2, -8],
      [2, -8],
      [2.6, 4],
      [0, 12],
      [-2.6, 4],
    ],
    { fill: '#5B3E6E', size: 1, line: 1.3 },
  ),
  both((s) =>
    stroke(
      [
        [s * 0.6, -8],
        [s * 3, -14],
        [s * 6, -17],
      ],
      1.5,
      { from: 0.8, to: 0.5 },
    ),
  ),
];
const feather = (l, fill, tip) => [
  shape(
    [
      [0, 0, 1],
      [-l * 0.16, -l * 0.3],
      [-l * 0.15, -l * 0.7],
      [l * 0.03, -l, 1],
      [l * 0.17, -l * 0.66],
      [l * 0.14, -l * 0.28],
    ],
    { fill, size: l * 0.1, line: 1.5 },
  ),
  tip &&
    inside(
      [
        [0, 0],
        [-l * 0.16, -l * 0.3],
        [-l * 0.15, -l * 0.7],
        [l * 0.03, -l],
        [l * 0.17, -l * 0.66],
        [l * 0.14, -l * 0.28],
      ],
      [
        cast(
          [
            [-l, -l * 0.72],
            [l, -l * 0.62],
            [l, -l * 1.2],
            [-l, -l * 1.2],
          ],
          { color: tip, opacity: 0.8, blur: 1 },
        ),
      ],
    ),
  stroke(
    [
      [0, 0],
      [l * 0.01, -l * 0.5],
      [l * 0.03, -l * 0.92],
    ],
    1.4,
    { from: 1, to: 0 },
  ),
  ...[0.3, 0.46, 0.62].map((k) =>
    stroke(
      [
        [0, -l * k],
        [l * 0.07, -l * (k + 0.07)],
        [l * 0.12, -l * (k + 0.1)],
      ],
      1,
      { from: 0.6, to: 0, opacity: 0.6 },
    ),
  ),
];

/** Caps hug the skull: the crown follows the hair, and a peak or fold goes over the forehead. */
const hug = (grow, low) => [
  [97 - grow, low + 12, 1],
  [96 - grow, 40],
  [112 - grow, 2],
  [152, -26 - grow],
  [206, -34 - grow],
  [260, -21 - grow],
  [295 + grow, 14],
  [305 + grow, low - 14, 1],
];
/** The lower edge of a cap, bending round the forehead. */
const brow = (low, sag = 10) => [
  [305, low - 14],
  [276, low - 4 + sag * 0.4],
  [240, low + sag * 0.7],
  [200, low + sag + 3],
  [158, low + sag + 5],
  [122, low + sag + 3],
  [97, low + 12],
];
const seams = (tops) => tops.map((l) => stroke(l, 1.3, { from: 0.8, to: 0.3, opacity: 0.55 }));
const starCap = (() => {
  const line = [...hug(4, 46), ...brow(46, 4).slice(1, -1)];
  const peak = [
    [98, 58, 1],
    [140, 60],
    [196, 58],
    [250, 47],
    [262, 50, 1],
    [252, 74],
    [206, 92],
    [150, 98],
    [104, 88],
    [84, 72],
  ];
  return {
    tuck: true,
    over: [
      cast(
        [
          [100, 70],
          [180, 76],
          [270, 58],
          [262, 84],
          [200, 104],
          [120, 108],
        ],
        { opacity: 0.34, blur: 4 },
      ),
      shape(line, { fill: '#46549E', size: 12 }),
      inside(line, [
        seams([
          [
            [205, -32],
            [186, 0],
            [184, 52],
          ],
          [
            [207, -32],
            [252, 0],
            [272, 44],
          ],
          [
            [203, -32],
            [132, -4],
            [112, 54],
          ],
        ]),
        stroke(
          [
            [122, 24],
            [134, -4],
            [160, -18],
          ],
          9,
          { from: 0, to: 0, color: '#FFF2D6', opacity: 0.34 },
        ),
      ]),
      shape(ring(206, -37, 6, 4), { fill: '#F3C35B', size: 2, line: 1.5 }),
      star(226, 16, 17, { line: 1.7 }),
      shape(peak, { fill: '#F3B94F', size: 7 }),
      stroke(
        [
          [98, 74],
          [150, 86],
          [206, 80],
          [250, 62],
        ],
        1.1,
        { from: 0.6, to: 0.4, opacity: 0.5 },
      ),
    ],
  };
})();
const beanie = (() => {
  const line = [...hug(8, 44), ...brow(44, 8).slice(1, -1)];
  const fold = [
    [86, 40, 1],
    [120, 46],
    [160, 47],
    [204, 43],
    [250, 31],
    [313, 6, 1],
    [316, 24],
    [310, 40, 1],
    [276, 54],
    [240, 66],
    [200, 74],
    [156, 77],
    [118, 75],
    [88, 69, 1],
    [84, 54],
  ];
  return {
    tuck: true,
    over: [
      cast(
        [
          [96, 72],
          [180, 84],
          [300, 46],
          [296, 70],
          [200, 96],
          [106, 90],
        ],
        { opacity: 0.34, blur: 4 },
      ),
      shape(
        Array.from({ length: 28 }, (_, i) => {
          const a = (i / 28) * Math.PI * 2;
          const k = i % 2 ? 19 : 21.6;
          return [206 + Math.cos(a) * k, -56 + Math.sin(a) * k];
        }),
        { fill: '#FFF1DC', size: 6 },
      ),
      shape(line, { fill: '#6F63B8', size: 12 }),
      inside(
        line,
        [-90, -62, -34, -6, 22, 50, 78].map((x) =>
          stroke(
            [
              [206 + x * 0.12, -44],
              [206 + x * 0.95, -6],
              [203 + x * 1.32, 60],
            ],
            1.5,
            { from: 0.3, to: 0.8, opacity: 0.45 },
          ),
        ),
      ),
      shape(fold, { fill: '#8D80D6', size: 6 }),
      inside(
        fold,
        Array.from({ length: 19 }, (_, i) => {
          const x = 96 + i * 11.6;
          const y = 58 - ((x - 96) / 210) ** 2 * 34;
          return stroke(
            [
              [x, y - 18],
              [x + 1, y],
              [x, y + 18],
            ],
            1.3,
            { from: 0.7, to: 0.7, opacity: 0.4 },
          );
        }),
      ),
      star(176, 58, 11, { line: 1.6 }),
    ],
  };
})();
/** A soft, wide cap with a short peak. */
const puffyCap = (fill, peakFill, extra) => {
  const puff = [
    [94, 52],
    [74, 26],
    [82, -14],
    [122, -46],
    [184, -60],
    [248, -52],
    [300, -24],
    [322, 14],
    [306, 40],
    [240, 60],
    [150, 70],
  ];
  const peak = [
    [104, 64, 1],
    [150, 70],
    [204, 66],
    [252, 52, 1],
    [250, 72],
    [206, 92],
    [152, 98],
    [112, 88],
  ];
  return {
    tuck: true,
    over: [
      cast(
        [
          [104, 76],
          [180, 86],
          [262, 62],
          [250, 88],
          [190, 106],
          [120, 104],
        ],
        { opacity: 0.34, blur: 4 },
      ),
      shape(puff, { fill, size: 14 }),
      inside(puff, [
        seams([
          [
            [206, -58],
            [160, -20],
            [128, 60],
          ],
          [
            [206, -58],
            [214, 0],
            [206, 62],
          ],
          [
            [206, -58],
            [262, -20],
            [284, 42],
          ],
        ]),
        stroke(
          [
            [100, 0],
            [124, -28],
            [164, -42],
          ],
          11,
          { from: 0, to: 0, color: '#FFF2D6', opacity: 0.38 },
        ),
      ]),
      shape(ring(206, -60, 8, 5), { fill, size: 2, line: 1.5 }),
      shape(
        [
          [99, 58],
          [104, 55],
          [150, 62],
          [206, 58],
          [252, 45],
          [259, 45],
          [257, 54],
          [206, 70],
          [150, 75],
          [106, 69],
          [100, 65],
        ],
        { fill: peakFill, size: 3, line: 1.6 },
      ),
      shape(peak, { fill: peakFill, size: 6 }),
      extra,
    ],
  };
};
const topHat = {
  ...hat({ color: '#2F2A3C', band: '#A7455A', weave: false, knot: null, wide: 124 }),
};
topHat.over = [
  ...topHat.over.slice(0, 3),
  (() => {
    const a = -0.122;
    const at = (p, q) => [
      203 + p * Math.cos(a) - q * Math.sin(a),
      41 + p * Math.sin(a) + q * Math.cos(a),
    ];
    const arc = (w, y, h) =>
      Array.from({ length: 11 }, (_, i) => {
        const t = Math.PI - (i / 10) * Math.PI;
        return at(Math.cos(t) * w, y + Math.sin(t) * h);
      });
    const ends = (l) => l.map((p, i) => (i === 0 || i === l.length - 1 ? [...p, 1] : p));
    const tube = [...ends(arc(92, 0, 18)), ...ends(arc(101, -112, 0.01).reverse())];
    return [
      shape(tube, { fill: '#2F2A3C', size: 13 }),
      shape(oval(...at(0, -112), 101, 15, -7, 20), { fill: '#443D55', size: 5 }),
      inside(tube, [
        stroke([at(-74, -92), at(-70, -52), at(-68, -20)], 13, {
          from: 0,
          to: 0,
          color: '#FFF2D6',
          opacity: 0.26,
        }),
        shape([...ends(arc(110, 2, 18)), ...ends(arc(110, -24, 18).reverse())], {
          fill: '#A7455A',
          size: 4,
          line: 1.7,
        }),
      ]),
      shape(tube, { fill: 'none', line: 1.7, shade: 0, light: 0 }),
      star(...at(-40, 4), 9),
    ];
  })(),
];
const bonnet = (() => {
  const dome = [...hug(9, 40), ...brow(40, 6).slice(1, -1)];
  const line = [
    [84, 62],
    [102, 58],
    [140, 57],
    [186, 53],
    [232, 42],
    [274, 25],
    [298, 11],
    [308, 2],
  ];
  const at = along(line);
  const n = 11;
  const low = [];
  const high = [];
  for (let i = 0; i < n; i++) {
    const p = (t, k) => {
      const q = at(Math.min(1, Math.max(0, t)));
      return [q.x - q.nx * k, q.y - q.ny * k];
    };
    const t = i / n;
    low.push([...p(t, 17), 1], p(t + 0.22 / n, 25), p(t + 0.5 / n, 28), p(t + 0.78 / n, 25));
    high.unshift(p(t + 0.5 / n, -11), [...p(t, -6), 1]);
  }
  const frill = [...low, ...high];
  return {
    tuck: true,
    over: [
      dropOf(shape(frill).d, 6),
      shape(dome, { fill: '#FFF1EC', size: 12 }),
      inside(dome, [
        [96, 134, 178, 224, 268].map((x) =>
          stroke(
            [
              [206 + (x - 184) * 0.2, -40],
              [206 + (x - 184) * 0.86, -4],
              [x, 56],
            ],
            1.3,
            { from: 0, to: 0.8, opacity: 0.4 },
          ),
        ),
        stroke(
          [
            [112, 18],
            [130, -10],
            [160, -24],
          ],
          10,
          { from: 0, to: 0, color: '#FFFFFF', opacity: 0.7 },
        ),
      ]),
      shape(frill, { fill: '#FFF6F1', size: 5 }),
      inside(
        frill,
        Array.from({ length: n * 2 }, (_, i) => {
          const q = at((i + 0.5) / (n * 2));
          return stroke(
            [
              [q.x, q.y],
              [q.x - q.nx * 10, q.y - q.ny * 10],
              [q.x - q.nx * 19, q.y - q.ny * 19],
            ],
            1.2,
            { from: 0.9, to: 0, opacity: 0.45 },
          );
        }),
      ),
      strap(line, 5, { fill: '#E8839F' }, 0.9),
      turn(ribbon('#E8839F'), -8, 124, 60, 0.95),
    ],
  };
})();

const ears = {
  bunny: [
    [
      [132, 26],
      [104, -30],
      [98, -84],
      [118, -110],
      [140, -84],
      [150, -34],
      [160, 8],
    ],
    [
      [232, 6],
      [240, -44],
      [262, -94],
      [288, -108],
      [298, -82],
      [286, -34],
      [264, 12],
    ],
  ],
  kitty: [
    [
      [116, 44],
      [98, 2],
      [92, -36, 1],
      [128, -26],
      [162, 4],
    ],
    [
      [246, -2],
      [272, -32],
      [306, -44, 1],
      [306, -8],
      [292, 32],
    ],
  ],
};
const earBand = (kind, fill, soft) => ({
  over: [
    strap(over(8), 4.4, { fill: '#5B4A78' }),
    ears[kind].map((line) => {
      const [x0, y0, x1, y1] = bounds(shape(line).d);
      const c = [(x0 + x1) / 2, (y0 + y1) / 2 + 8];
      return [
        shape(line, { fill, size: 8 }),
        shape(
          line.map(([x, y, k]) => [c[0] + (x - c[0]) * 0.56, c[1] + (y - c[1]) * 0.68, k]),
          { fill: soft, size: 4, line: 1.2 },
        ),
      ];
    }),
  ],
});
const headphones = {
  behind: [],
  over: [
    strap(
      [
        [100, 118],
        [94, 60],
        [118, 2],
        [164, -26],
        [212, -31],
        [262, -16],
        [299, 22],
        [308, 84],
      ],
      7,
      { fill: '#7C6BD0' },
      1,
    ),
    shape(
      [
        [92, 108],
        [104, 98],
        [122, 104],
        [130, 130],
        [128, 160],
        [114, 174],
        [98, 168],
        [90, 140],
      ],
      { fill: '#54479C', size: 6 },
    ),
    shape(
      [
        [88, 114],
        [100, 108],
        [110, 118],
        [114, 140],
        [108, 162],
        [96, 166],
        [86, 150],
        [83, 130],
      ],
      { fill: '#8E7DE4', size: 6 },
    ),
    star(98, 138, 10, { line: 1.5 }),
    shape(
      [
        [298, 76],
        [310, 76],
        [318, 96],
        [314, 124],
        [304, 134],
        [298, 118],
      ],
      { fill: '#54479C', size: 5 },
    ),
  ],
};

const squareGlasses = () =>
  glasses({
    rim: '#1F1B2A',
    w: 3.6,
    lens: '#231B33',
    tint: 0.86,
    near: [
      [220, 107, 1],
      [220.5, 128],
      [215, 150],
      [198, 158],
      [170, 161],
      [153, 156],
      [146, 140],
      [145, 117, 1],
      [180, 109],
    ],
    far: [
      [287, 93, 1],
      [288, 116],
      [283, 137],
      [271, 143],
      [255, 147],
      [246, 143],
      [241, 127],
      [240, 102, 1],
      [262, 96],
    ],
    box: { left: [146, 124], in: [220, 116], out: [241, 112], right: [287, 100] },
  });
const heartLens = (cx, cy, rx, ry) => {
  const p = (a, b) => [cx + a * rx, cy + b * ry];
  return [
    p(0, 1),
    p(-0.62, 0.45),
    p(-1, -0.12),
    p(-0.86, -0.72),
    p(-0.4, -0.92),
    p(0, -0.52),
    p(0.4, -0.92),
    p(0.86, -0.72),
    p(1, -0.12),
    p(0.62, 0.45),
    p(0, 1),
  ].slice(0, -1);
};

const lobe = [134, 176];
const earring = (marks) => ({
  over: [
    wire(
      [
        [lobe[0], lobe[1] - 3],
        [lobe[0] - 0.6, lobe[1] + 1],
        [lobe[0], lobe[1] + 5],
      ],
      1.2,
      '#F0B94F',
      { shine: false },
    ),
    turn(marks, 0, lobe[0], lobe[1]),
  ],
});

/** Lightning in the hair: soft glowing threads, in two sets that take turns. */
const bolt = (pts, w = 2.4) => {
  const d = `M${pts.map((p) => p.join(' ')).join('L')}`;
  return raw(
    `<path d="${d}" fill="none" stroke="#6FC7FF" stroke-width="${w * 4.6}" stroke-linejoin="round" stroke-linecap="round" opacity=".42" filter="url(#b4)"/><path d="${d}" fill="none" stroke="#8FD8FF" stroke-width="${w * 1.9}" stroke-linejoin="round" stroke-linecap="round" opacity=".8" filter="url(#b1)"/><path d="${d}" fill="none" stroke="#F4FCFF" stroke-width="${w * 0.8}" stroke-linejoin="round" stroke-linecap="round"/>`,
  );
};
const electric = [
  [
    bolt([
      [96, 108],
      [112, 88],
      [104, 74],
      [126, 50],
      [120, 36],
      [146, 14],
      [142, 0],
      [160, -22],
    ]),
    bolt(
      [
        [126, 50],
        [140, 54],
        [150, 42],
        [164, 46],
      ],
      1.5,
    ),
    bolt([
      [262, -14],
      [256, 4],
      [272, 14],
      [270, 30],
      [290, 44],
      [286, 60],
      [306, 80],
    ]),
    bolt(
      [
        [272, 14],
        [284, 6],
        [294, 10],
      ],
      1.4,
    ),
  ],
  [
    bolt([
      [182, -34],
      [190, -14],
      [178, -2],
      [198, 14],
      [192, 28],
      [210, 44],
    ]),
    bolt(
      [
        [198, 14],
        [214, 10],
        [224, 20],
      ],
      1.5,
    ),
    bolt([
      [84, 70],
      [100, 58],
      [98, 40],
      [114, 26],
      [112, 8],
    ]),
    bolt([
      [236, -22],
      [244, -4],
      [234, 8],
      [250, 24],
      [248, 38],
    ]),
  ],
];

/** On the head, in the girl's head coordinates. */
export const onHead = {
  'Star cap': starCap,
  'Star beanie': beanie,
  'Gold crown': crownPiece(),
  'Sparkly tiara': tiara(),
  'Flower crown': headband('#7FA86E', 3.4, (at) =>
    [0.14, 0.24, 0.34, 0.45, 0.56, 0.67, 0.77, 0.87].map((t, i) => {
      const p = at(t);
      return [
        leaf(p.x, p.y, 17, -100 + t * 120 + (i % 2 ? 60 : -50)),
        flower(
          p.x,
          p.y,
          [10, 12.5, 11, 14, 12, 13, 11, 10][i],
          ['#F7A9C0', '#FFF2DF', '#C9A8F0', '#F58FAE', '#FFE0A6', '#F7A9C0', '#FFF2DF', '#C9A8F0'][
            i
          ],
          i % 2 ? '#F0A24E' : '#FFD86B',
          5,
          i,
        ),
      ];
    }),
  ),
  'Bunny ears': earBand('bunny', '#FFF4EA', '#F7BBCB'),
  'Kitty ears': earBand('kitty', '#4A3D58', '#F2A9BE'),
  Headphones: headphones,
  'Star clip': clip(star(0, 0, 18, { turn: 0.3 })),
  Bow: clip(ribbon('#EE7C97'), 128, 24, -34, 1.1),
  'Heart clip': clip(heart(0, 0, 16, { fill: '#EF6F8E' })),
  'Butterfly clip': clip(butterfly, 126, 34, -28, 1.15),
  'Little ribbons': {
    over: [
      turn(cast(ring(0, 5, 20, 10), { opacity: 0.34, blur: 2 }), -46, 112, 60, 0.8),
      turn(ribbon('#F2849F'), -46, 112, 58, 0.72),
      turn(ribbon('#F2849F'), 44, 292, 34, 0.62),
    ],
  },
  'Flower clip': clip(
    [
      leaf(-6, 8, 18, 130),
      leaf(8, 8, 18, 30),
      flower(0, 0, 19, '#F9AFC6', '#FFD86B', 5, 0.4),
      flower(17, 15, 9, '#FFF2DF', '#F0A24E', 5, 1),
    ],
    122,
    46,
    -20,
  ),
  'Pink flowers': {
    over: [
      ...[
        [104, 116, 17, 0.2],
        [118, 98, 12, 1.1],
        [98, 97, 10, 0.7],
        [302, 92, 13, 0.5],
        [293, 76, 9.5, 1.4],
      ].map(([x, y, r, a]) => [
        leaf(x, y, r * 1.35, a * 90 + 90),
        flower(x, y, r, '#F793B4', '#FFE08A', 5, a),
      ]),
    ],
  },
  'Rose headband': headband('#F48FB6', 6.4, (at) => [
    ...Array.from({ length: 26 }, (_, i) => {
      const p = at(0.1 + (i / 25) * 0.8);
      const k = ((i * 7) % 5) - 2;
      return sparkle(
        p.x + p.nx * k * 1.5,
        p.y + p.ny * k * 1.5,
        i % 3 ? 1.9 : 3.2,
        i % 2 ? '#FFFFFF' : '#FFE3F0',
      );
    }),
    (() => {
      const p = at(0.24);
      return [
        leaf(p.x - 4, p.y + 8, 18, 120),
        leaf(p.x + 8, p.y - 4, 18, -20),
        rose(p.x, p.y, 17, '#E8557F'),
      ];
    })(),
  ]),
  'Gold feathers': clip(
    [
      turn(feather(46, '#F6D58B', '#D9933E'), 22, 0, 0),
      turn(feather(38, '#FFE9B8', '#E0A24C'), 58, 0, 0),
      gem(0, 0, 7, '#7FB4F0'),
    ],
    112,
    66,
    -12,
  ),
  'Sun hat': hat({ tall: -16 }),
  'Ribbon hat': hat({
    color: '#37323F',
    band: '#F3C654',
    weave: false,
    knot: [292, 30],
    wide: 140,
    tall: -16,
  }),
  'Frilly bonnet': bonnet,
  'Soft cap': puffyCap('#FFF1EE', '#F3D3E4', [
    turn(
      [
        shape(oval(-24, 0, 21, 17, 0), { fill: '#F5A184', line: 0, size: 6, veil: 0.85 }),
        shape(oval(24, -3, 19, 16, 0), { fill: '#F5A184', line: 0, size: 6, veil: 0.85 }),
        wire([...oval(-24, 0, 21, 17, 0), [-3, 0]], 2.4, '#F2C66A'),
        wire([...oval(24, -3, 19, 16, 0), [43, -3]], 2.4, '#F2C66A'),
        wire(
          [
            [-4, -3],
            [0, -7],
            [5, -5],
          ],
          2.4,
          '#F2C66A',
        ),
        shine(
          [
            [-36, -8],
            [-27, -12],
            [-31, 6],
            [-39, 4],
          ],
          0.5,
        ),
        shine(
          [
            [14, -10],
            [22, -14],
            [19, 3],
            [11, 1],
          ],
          0.5,
        ),
      ],
      -8,
      192,
      18,
      1.15,
    ),
  ]),
  'Straw hat': hat({ band: '#4A3A34', knot: null, tall: -20, wide: 138 }),
  'Top hat': topHat,
  'Puffy cap': puffyCap('#C9704F', '#8E4636', star(262, 12, 13)),
  'Sporty headband': {
    over: [
      cast(
        [
          [108, 92],
          [180, 98],
          [296, 66],
          [292, 78],
          [190, 106],
          [112, 100],
        ],
        { opacity: 0.3, blur: 2 },
      ),
      ...(() => {
        const line = [
          [100, 70, 1],
          [140, 76],
          [190, 74],
          [246, 60],
          [291, 44],
          [297, 45],
          [298, 59],
          [294, 65],
          [250, 82],
          [192, 96],
          [142, 97],
          [101, 90, 1],
        ];
        return [
          shape(line, { fill: '#D9534F', size: 5 }),
          inside(line, [
            stroke(
              [
                [100, 77],
                [142, 83],
                [190, 81],
                [248, 67],
                [304, 47],
              ],
              2.2,
              { from: 1, to: 1, color: '#FFF4DF' },
            ),
            stroke(
              [
                [100, 84],
                [142, 90],
                [192, 88],
                [250, 74],
                [304, 54],
              ],
              2.2,
              { from: 1, to: 1, color: '#FFF4DF' },
            ),
          ]),
        ];
      })(),
    ],
  },
  Glasses: glasses({}),
  'Heart sunglasses': glasses({
    rim: '#E8557F',
    w: 3.4,
    lens: '#F48FB0',
    tint: 0.55,
    near: heartLens(182, 138, 38, 35),
    far: heartLens(264, 122, 24, 32),
    box: { left: [146, 130], in: [218, 130], out: [241, 126], right: [287, 116] },
  }),
  'Square sunglasses': squareGlasses(),
  'Round sunglasses': glasses({
    rim: '#2B2536',
    w: 3,
    lens: '#2B2038',
    tint: 0.84,
    near: oval(183, 137, 34, 31.5, -6),
    far: oval(263, 121, 21.5, 29.5, -5),
  }),
  Monocle: {
    over: [
      shape(oval(262, 121, 23, 31, -5), {
        fill: '#DDEBFF',
        line: 0,
        shade: 0,
        light: 0,
        veil: 0.14,
      }),
      wire(
        [
          [280, 144],
          [286, 160],
          [282, 178],
          [270, 192],
        ],
        1.3,
        '#E9B44C',
        { shine: false },
      ),
      wire(
        [...oval(262, 121, 23, 31, -5), ...oval(262, 121, 23, 31, -5).slice(0, 2)],
        3.2,
        '#E9B44C',
      ),
      inside(oval(262, 121, 23, 31, -5), [
        shine(
          [
            [250, 92, 1],
            [262, 90, 1],
            [246, 128, 1],
            [239, 122, 1],
          ],
          0.4,
        ),
      ]),
    ],
  },
  'Star earrings': earring([star(0, 13, 8, { line: 1.4 })]),
  'Hoop earrings': {
    over: [
      wire(
        [...oval(133, 187, 8.5, 11, 6, 14), ...oval(133, 187, 8.5, 11, 6, 14).slice(0, 2)],
        2.2,
        '#F0B94F',
      ),
    ],
  },
  'Flower earrings': earring([
    flower(0, 11, 7.5, '#F793B4', '#FFE08A', 5, 0.3),
    turn(feather(16, '#F793B4'), 180, 0, 15),
    turn(feather(14, '#F7A9C0'), 206, 0, 15),
    turn(feather(14, '#F7A9C0'), 154, 0, 15),
  ]),
  'Electric hair': { pulse: electric },
  'Gold stars': {
    pulse: [
      [
        star(66, 20, 8, { line: 1.3 }),
        star(330, -14, 10, { line: 1.3 }),
        star(352, 122, 6.5, { line: 1.2 }),
        star(56, 176, 7, { line: 1.2 }),
        sparkle(92, -34, 9),
        sparkle(340, 60, 8),
        sparkle(60, 106, 7),
      ],
      [
        star(118, -52, 7, { line: 1.2 }),
        star(44, 74, 6, { line: 1.2 }),
        star(366, 40, 7, { line: 1.2 }),
        sparkle(286, -54, 9),
        sparkle(46, 142, 8),
        sparkle(350, 164, 9),
        sparkle(200, -68, 7),
      ],
    ],
  },
};
/** Around the neck, over the clothes. `back` goes behind the body, and `behind` behind the hair too. */
export const onNeck = {
  'Star necklace': {
    front: chain((line) => [wire(line, 1.5, '#F2BE55', { shine: false }), star(0, 25.5, 7)]),
  },
  'Bow tie': { front: [{ move: 'translate(0 8) scale(.62)', marks: ribbon('#D9534F', false) }] },
  'Pearl necklace': { front: chain((line) => beads(line, 15, 2.5, '#FFF3EA'), 17) },
  'Gold chain': { front: chain((line) => beads(line, 21, 1.9, '#F2BE55'), 25) },
  Scarf: { front: scarf('#E98A66') },
  'Red scarf': { front: scarf('#C8434A') },
  'Big bow': {
    front: [
      {
        move: 'translate(0 17) scale(.95)',
        marks: [cast(ring(0, 6, 28, 12), { opacity: 0.3, blur: 2 }), ribbon('#F2849F')],
      },
    ],
  },
  'Star cape': {
    behind: [
      shape(
        [
          [-16, -6],
          [-40, 10],
          [-56, 70],
          [-78, 150],
          [-86, 214, 1],
          [-58, 226],
          [-30, 216],
          [0, 228],
          [30, 216],
          [58, 226],
          [86, 214, 1],
          [78, 150],
          [56, 70],
          [40, 10],
          [16, -6],
        ],
        { fill: '#47408F', size: 10 },
      ),
      ...[
        [-66, 160, 7],
        [-58, 200, 5],
        [64, 176, 7],
        [54, 132, 5],
        [70, 206, 4.4],
        [-50, 120, 4.6],
      ].map(([x, y, r]) => star(x, y, r, { line: 1.1 })),
      both((s) =>
        stroke(
          [
            [s * 34, 20],
            [s * 50, 110],
            [s * 60, 214],
          ],
          1.8,
          { from: 0, to: 0.8, opacity: 0.6 },
        ),
      ),
    ],
    front: [
      both((s) =>
        shape(
          [
            [s * 3, 9],
            [s * 13, -5],
            [s * 27, 2],
            [s * 40, 13],
            [s * 38, 24],
            [s * 22, 17],
            [s * 8, 17],
          ],
          { fill: '#47408F', size: 4 },
        ),
      ),
      star(0, 13, 7.5),
    ],
  },
  'Little wings': {
    back: both((s) => [
      shape(
        [
          [s * 16, 30],
          [s * 40, -2],
          [s * 78, -18],
          [s * 108, -8],
          [s * 100, 8, 1],
          [s * 104, 22],
          [s * 90, 26, 1],
          [s * 90, 42],
          [s * 74, 42, 1],
          [s * 68, 58],
          [s * 50, 54, 1],
          [s * 34, 62],
          [s * 18, 54],
        ],
        { fill: '#FFF8F2', size: 8 },
      ),
      ...[
        [
          [s * 98, 8],
          [s * 72, 12],
          [s * 46, 24],
        ],
        [
          [s * 88, 26],
          [s * 66, 28],
          [s * 44, 36],
        ],
        [
          [s * 72, 42],
          [s * 56, 42],
          [s * 40, 46],
        ],
      ].map((l) => stroke(l, 1.4, { from: 0.8, to: 0, opacity: 0.6 })),
    ]),
  },
  Backpack: {
    behind: [
      shape(
        [
          [-34, 4],
          [0, -2],
          [34, 4],
          [48, 24],
          [50, 78],
          [40, 92],
          [-40, 92],
          [-50, 78],
          [-48, 24],
        ],
        { fill: '#C9704F', size: 8 },
      ),
      both((s) =>
        shape(
          [
            [s * 44, 44],
            [s * 58, 46],
            [s * 60, 78],
            [s * 46, 84],
          ],
          { fill: '#E08A5E', size: 4 },
        ),
      ),
    ],
    front: [
      both((s) => [
        shape(
          [
            [s * 18, 3],
            [s * 27, 5],
            [s * 30, 24],
            [s * 32, 42],
            [s * 37.5, 58, 1],
            [s * 37, 67, 1],
            [s * 28, 54],
            [s * 23, 28],
          ],
          { fill: '#C9704F', size: 3, line: 1.6 },
        ),
        shape(
          [
            [s * 21.6, 28, 1],
            [s * 32, 27, 1],
            [s * 33, 33, 1],
            [s * 22.6, 34, 1],
          ],
          { fill: gold, size: 1, line: 1.2 },
        ),
      ]),
    ],
  },
};

const iceCream = [
  shape(
    [
      [-9.5, -4, 1],
      [9.5, -4, 1],
      [1.6, 30],
      [-1.6, 30],
    ],
    { fill: '#E2A35C', size: 4 },
  ),
  inside(
    [
      [-9.5, -4, 1],
      [9.5, -4, 1],
      [1.6, 30],
      [-1.6, 30],
    ],
    [
      ...[-14, -6, 2, 10].map((x) =>
        stroke(
          [
            [x, -6],
            [x + 7, 12],
            [x + 14, 30],
          ],
          1.1,
          { from: 1, to: 1, opacity: 0.5 },
        ),
      ),
      ...[-14, -6, 2, 10].map((x) =>
        stroke(
          [
            [-x, -6],
            [-x - 7, 12],
            [-x - 14, 30],
          ],
          1.1,
          { from: 1, to: 1, opacity: 0.5 },
        ),
      ),
    ],
  ),
  shape(
    [
      [-12, -8],
      [0, -10],
      [12, -8],
      [12.4, -3],
      [0, 0],
      [-12.4, -3],
    ],
    { fill: '#EDB570', size: 2, line: 1.5 },
  ),
  ...[
    [0, -13, 15, 8],
    [0.6, -22, 11.6, 7.6],
    [0, -30.5, 8, 6.6],
  ].map(([x, y, rx, ry]) =>
    shape(
      ring(x, y, rx, ry, 11).map(([a, b], i) => [a, b + (i % 2 ? 1 : -0.6)]),
      { fill: '#FFF8E8', size: 3.6, line: 1.6 },
    ),
  ),
  shape(
    [
      [-4, -33],
      [-1, -40],
      [3.6, -43, 1],
      [4.6, -37],
      [4, -32],
    ],
    { fill: '#FFF8E8', size: 2, line: 1.6 },
  ),
  shape(
    [
      [-5, -32],
      [0, -36],
      [5, -32],
      [4, -29],
      [-4, -29],
    ],
    { fill: '#FFF8E8', line: 0, shade: 0, light: 0 },
  ),
  ...[
    [-9, -14, 20, '#F0628A'],
    [-3, -11, -40, '#5BB7E8'],
    [5, -14, 60, '#F6B93B'],
    [10, -12, -20, '#7ACB7A'],
    [-6, -22, -30, '#A77BE0'],
    [1, -20, 30, '#F0628A'],
    [7, -23, -60, '#5BB7E8'],
    [-3, -30, 50, '#F6B93B'],
    [3.6, -29, -20, '#7ACB7A'],
    [1.4, -36, 10, '#F0628A'],
  ].map(([x, y, a, c]) =>
    raw(
      `<rect x="-2.3" y="-.85" width="4.6" height="1.7" rx=".85" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`,
    ),
  ),
];
const wand = [
  turn(
    [
      wire(
        [
          [0, 30],
          [0, 0],
          [0, -26],
        ],
        3.4,
        '#C9A2F0',
      ),
      ...both((s) => [
        shape(
          [
            [s * 1, -24],
            [s * 6, -14],
            [s * 9, -2, 1],
            [s * 4.6, -5],
          ],
          { fill: '#F793B4', size: 2, line: 1.4 },
        ),
      ]),
      star(0, -37, 14.5, { turn: 0 }),
      gem(0, -36.5, 3.4, '#F793B4'),
      shape(ring(0, 31, 3.2), { fill: gold, size: 1, line: 1.3 }),
    ],
    8,
    0,
    0,
  ),
  sparkle(17, -52, 6),
  sparkle(-18, -44, 4.6),
  sparkle(20, -30, 4),
];
const suitcase = [
  wire(
    [
      [-13, 25],
      [-13, 5],
      [-9, -1.4],
      [0, -2.6],
      [9, -1.4],
      [13, 5],
      [13, 25],
    ],
    4.4,
    '#7A4A34',
  ),
  shape(
    [
      [-37, 24],
      [0, 22.6],
      [37, 24],
      [40, 30],
      [40, 76],
      [36, 81],
      [0, 82],
      [-36, 81],
      [-40, 76],
      [-40, 30],
    ],
    { fill: '#B9764C', size: 8 },
  ),
  both((s) =>
    shape(
      [
        [s * 18, 22.6, 1],
        [s * 26, 22.8, 1],
        [s * 26, 82, 1],
        [s * 18, 82, 1],
      ],
      { fill: '#7A4A34', size: 2, line: 1.5 },
    ),
  ),
  both((s) =>
    shape(
      [
        [s * 17.4, 36, 1],
        [s * 26.6, 36, 1],
        [s * 26.6, 44, 1],
        [s * 17.4, 44, 1],
      ],
      { fill: gold, size: 1.4, line: 1.4 },
    ),
  ),
  star(0, 54, 10),
  shine(
    [
      [-34, 30],
      [-30, 28],
      [-31, 56],
      [-34, 60],
    ],
    0.4,
  ),
];
/** A handheld game, its screen towards us, held at its edge: thumb in front, fingers behind. */
const game = [
  shape(
    [
      [-20, -13],
      [0, -14],
      [20, -13],
      [24, -6],
      [24, 8],
      [20, 14],
      [0, 14.6],
      [-20, 14],
      [-24, 8],
      [-24, -6],
    ],
    { fill: '#6FC1D8', size: 4 },
  ),
  shape(
    [
      [-12.5, -9, 1],
      [12.5, -9, 1],
      [12.5, 9, 1],
      [-12.5, 9, 1],
    ],
    { fill: '#2C2A52', size: 2, line: 1.5 },
  ),
  star(-3, 1, 5, { line: 0.9 }),
  raw(
    '<circle cx="6" cy="-4" r="1.2" fill="#FFE9AE"/><circle cx="8" cy="4" r=".9" fill="#FFE9AE"/><circle cx="-8" cy="-5" r=".9" fill="#FFE9AE"/>',
  ),
  shape(ring(18, -3.4, 2.1), { fill: '#F0628A', size: 0.8, line: 1 }),
  shape(ring(18, 4, 2.1), { fill: '#F6C65B', size: 0.8, line: 1 }),
  shine(
    [
      [-10.6, -7.4],
      [-3, -7.4],
      [-9.6, 4],
      [-10.8, 4],
    ],
    0.24,
  ),
];
const edgeBack = shape(
  [
    [-17, -10],
    [-27, -8],
    [-31, 0],
    [-31, 10],
    [-26, 17],
    [-14, 18],
    [-10, 0],
  ],
  { role: 'skin', size: 3, line: 1.6 },
);
const edgeThumb = [
  shape(
    [
      [-29, 6],
      [-27, -3],
      [-22, -7.4],
      [-16.6, -7.2],
      [-14.6, -4],
      [-17, -0.6],
      [-20.4, 2.4],
      [-21.6, 9],
      [-25, 13],
    ],
    { role: 'skin', size: 2, line: 1.6 },
  ),
  shape(
    [
      [-30, 3],
      [-26.4, 1.4],
      [-22.6, 8],
      [-25, 14],
      [-29.6, 13],
    ],
    { role: 'skin', line: 0, shade: 0, light: 0 },
  ),
  stroke(
    [
      [-18.6, -6],
      [-16.2, -5.6],
      [-16, -3.6],
    ],
    0.9,
    { opacity: 0.5 },
  ),
];
const at = (x, y, marks) => ({ move: `translate(${x} ${y})`, marks });
/** In the hand on the left. `up`: the arm is bent. `marks` have the hand among them; `alone` is the thing by itself. */
const carried = (thing) => {
  const alone = at(grip[0] + 1.5, grip[1] + 3, thing);
  return { alone, marks: [alone, hands(true, 'near')] };
};
const upright = (thing, x, y, hand, handY) => {
  const alone = at(x, y, thing);
  return { up: true, alone, marks: [alone, at(-25, handY, hand)] };
};
export const held = {
  'Little purse': carried(satchel),
  Suitcase: carried(suitcase),
  'Bubble tea': upright(bubbleTea, -25, 58, wrapped(), 60),
  'Ice cream': upright(iceCream, -32, 50, wrapped(-6), 62),
  'Magic wand': upright(wand, -34, 60, wrapped(-9), 61),
  'Handheld game': {
    up: true,
    alone: at(-17, 60, game),
    marks: [at(-17, 60, edgeBack), at(-17, 60, game), at(-17, 60, edgeThumb)],
  },
};
