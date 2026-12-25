// Clothes, cut to the shared body and drawn around the foot of the neck.
// `top` and `bottom` are colours the child picks. Every sleeve follows the
// arm, so the same clothes fit an arm that hangs and one that holds a cup.
import { arm, bareArm, both, side } from './body.mjs';
import { band, cast, group, inside, sample, shape, shine, stroke } from './pen.mjs';

/** The arm on the left, bent to hold something beside the body: shoulder to wrist. */
export const bent = [
  [-31, 17],
  [-45, 40],
  [-55, 62],
  [-54, 74],
  [-43, 71],
];
const spines = (up) => [side(1, arm), up ? bent : side(-1, arm)];

const cream = '#FFF4DF';
const gold = 'url(#gold)';

export const star = (x, y, r, o = {}) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5 + (o.turn ?? 0.12);
    const q = i % 2 ? r * 0.52 : r;
    pts.push([x + Math.cos(a) * q, y + Math.sin(a) * q]);
  }
  return shape(pts, { fill: gold, size: r * 0.22, line: 1.6, ...o });
};

/** A sleeve down an arm, `to` how much of it is covered. */
const sleeve = (spine, w0, w1, to = 1, o = {}) => {
  const s = sample(spine, 40).slice(0, Math.round(40 * to) + 1);
  const b = band(
    s,
    (t) =>
      (w0 + (w1 - w0) * t + Math.sin(t * Math.PI) * (o.puff ?? 0)) *
      Math.min(1, 0.62 + (t * to) / 0.32),
    30,
  );
  return { ...shape(b.d, { size: 4.5 }), band: b, edge: 0.16, role: 'top', light: 0.4, ...o };
};
/** The cuff at a sleeve's end. */
const cuff = (spine, to, w, h = 7, o = {}) => {
  const s = sample(spine, 40);
  const i = Math.min(40, Math.round(40 * to));
  const [p, q] = [s[Math.max(0, i - 4)], s[i]];
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  const [ux, uy] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
  const at = (a, b) => [q[0] + ux * a - uy * b, q[1] + uy * a + ux * b];
  return [
    shape(
      [
        at(-h, w),
        at(-h / 2, w + 1.4),
        at(0, w),
        at(1.6, 0),
        at(0, -w),
        at(-h / 2, -w - 1.4),
        at(-h, -w),
        at(-h + 1.6, 0),
      ],
      {
        role: 'top',
        size: 2.6,
        line: 1.6,
        ...o,
      },
    ),
    ...(o.rib === false
      ? []
      : [-0.5, 0, 0.5].map((k) =>
          stroke([at(-h * 0.7, w * k), at(-h * 0.1, w * k)], 0.9, { opacity: 0.45 }),
        )),
  ];
};
/** Folds where cloth bends. */
const folds = (lines, w = 1.3) =>
  lines.map((l) => stroke(l, w, { from: 0.2, to: 0, opacity: 0.75 }));
const elbow = (up) => [
  folds([
    [
      [38, 60],
      [44, 62],
      [48, 60],
    ],
    [
      [41, 66],
      [46, 67],
      [50, 65],
    ],
  ]),
  up
    ? folds([
        [
          [-46, 60],
          [-50, 64],
          [-51, 69],
        ],
        [
          [-44, 63],
          [-46, 66],
          [-46, 69],
        ],
      ])
    : folds([
        [
          [-38, 60],
          [-44, 62],
          [-48, 60],
        ],
        [
          [-41, 66],
          [-46, 67],
          [-50, 65],
        ],
      ]),
];

/** A shirt's body; `hem` is how low it goes, `wide` how loose it is there, `neck` how open. */
const trunk = ({ hem = 92, wide = 35, neck = 14, dip = 8, waist = 33 } = {}) => [
  [-neck, 0.5],
  [-30, 7],
  [-38, 15],
  [-35, 44],
  [-waist, 66],
  [-wide, hem, 1],
  [-wide * 0.5, hem + 3],
  [0, hem + 4],
  [wide * 0.5, hem + 3],
  [wide, hem, 1],
  [waist, 66],
  [35, 44],
  [38, 15],
  [30, 7],
  [neck, 0.5, 1],
  [neck * 0.6, dip * 0.75 + 3],
  [0, dip + 3],
  [-neck * 0.6, dip * 0.75 + 3],
];
/** The band round a neckline. */
const collar = (neck = 14, dip = 8, w = 4, o = {}) =>
  shape(
    [
      [-neck - 0.5, -1.5],
      [-neck * 0.62, dip * 0.72],
      [0, dip],
      [neck * 0.62, dip * 0.72],
      [neck + 0.5, -1.5],
      [neck + w, 1],
      [neck * 0.8, dip * 0.8 + w],
      [0, dip + w + 0.6],
      [-neck * 0.8, dip * 0.8 + w],
      [-neck - w, 1],
    ],
    { role: 'top', size: 2, line: 1.6, ...o },
  );
/** Shadow under the arms and creases at the waist. */
const drape = (line) =>
  inside(line, [
    ...[-1, 1].map((s) =>
      cast(
        [
          [s * 36, 20],
          [s * 27, 40],
          [s * 28, 66],
          [s * 40, 90],
        ],
        { opacity: 0.18, blur: 2 },
      ),
    ),
    folds([
      [
        [-33, 74],
        [-25, 77],
        [-18, 75],
      ],
      [
        [33, 70],
        [24, 74],
        [17, 73],
      ],
      [
        [31, 82],
        [24, 84],
        [20, 82],
      ],
    ]),
  ]);

const pants = ({ to = 232, w = 13, cuffs = false } = {}) => [
  group(
    both((s) =>
      shape(
        side(s, [
          [-3, 80, 1],
          [33, 80, 1],
          [38, 116],
          ...(to > 170 ? [[27 + w, 165]] : []),
          [27.5 + w - (to > 170 ? 0 : 4), to, 1],
          [27.5, to + 2],
          [27.5 - w, to, 1],
          ...(to > 170 ? [[25 - w, 165]] : []),
          [3, 116],
        ]),
        { size: 6 },
      ),
    ),
    { role: 'bottom', drop: 0.3 },
  ),
  both((s) =>
    folds([
      side(s, [
        [6, 110],
        [14, 114],
        [22, 112],
      ]),
      ...(to > 170
        ? [
            side(s, [
              [16, 168],
              [23, 171],
              [31, 168],
            ]),
            side(s, [
              [36, 178],
              [30, 181],
              [25, 180],
            ]),
          ]
        : []),
      side(s, [
        [27, to - 14],
        [27, to - 6],
        [26, to],
      ]),
    ]),
  ),
  cuffs &&
    both((s) =>
      shape(
        side(s, [
          [26.5 - w, to - 9, 1],
          [28.5 + w, to - 9, 1],
          [29 + w, to + 1, 1],
          [27.5, to + 3],
          [26 - w, to + 1, 1],
        ]),
        { role: 'bottom', size: 3, light: 1.6 },
      ),
    ),
];
const shorts = () => pants({ to: 142, w: 17 });

/** A skirt with soft pleats that swing out from the waist. */
const skirt = ({ from = 70, hem = 132, wide = 60, role = 'bottom', waist = 31, lace } = {}) => {
  const n = 7;
  const edge = Array.from({ length: n * 2 + 1 }, (_, i) => {
    const t = i / (n * 2);
    const x = wide - 2 * wide * t;
    return [x, hem + Math.sin(t * Math.PI) * 9 + (i % 2 ? 2.5 : -1.5)];
  });
  const line = [
    [-waist, from, 1],
    [0, from + 3],
    [waist, from, 1],
    [waist + (wide - waist) * 0.5, from + (hem - from) * 0.4],
    ...edge,
    [-waist - (wide - waist) * 0.5, from + (hem - from) * 0.4],
  ];
  return [
    lace &&
      shape(
        [
          [-wide * 0.9, hem - 14],
          [wide * 0.9, hem - 14],
          ...edge.map(([x, y], i) => [x * 0.97, y + (i % 2 ? 9 : 5)]),
        ],
        { fill: cream, size: 3, line: 1.7 },
      ),
    shape(line, { role, size: 7 }),
    inside(
      line,
      edge
        .filter((_, i) => i % 2 === 0 && i && i < n * 2)
        .map(([x, y], i) => [
          cast(
            [
              [x, y + 4, 1],
              [x * 0.82, from + (hem - from) * 0.5],
              [x * 0.6, from + 8, 1],
              [x * 0.86 + 6, from + (hem - from) * 0.55],
              [x + 9, y + 4, 1],
            ],
            { opacity: 0.2, blur: 0 },
          ),
          stroke(
            [
              [x, y],
              [x * 0.84, from + (hem - from) * 0.55],
              [x * 0.62, from + (i % 2 ? 22 : 10)],
            ],
            1.5,
            { from: 0.8, to: 0 },
          ),
        ]),
    ),
  ];
};

/** A hood, resting behind the neck and round the collar. */
const hoodBack = shape(
  [
    [-16, -16],
    [-32, -13],
    [-41, -1],
    [-37, 12],
    [-20, 14],
    [0, 13],
    [20, 14],
    [37, 12],
    [41, -1],
    [32, -13],
    [16, -16],
    [0, -14],
  ],
  { role: 'top', size: 5, shade: 1.6 },
);
const hoodFront = [
  ...both((s) =>
    shape(
      side(s, [
        [12, -8],
        [27, -7],
        [38, 2],
        [34, 14],
        [20, 21],
        [5, 25],
        [-1, 22],
        [9, 14],
        [14, 4],
      ]),
      { role: 'top', size: 4 },
    ),
  ),
  ...both((s) =>
    folds([
      side(s, [
        [31, -1],
        [27, 9],
        [15, 17],
      ]),
    ]),
  ),
];
const strings = both((s) => [
  stroke(
    side(s, [
      [6, 23],
      [7.4, 32],
      [6.4, 42],
    ]),
    3.4,
    { from: 1, to: 1 },
  ),
  stroke(
    side(s, [
      [6, 23],
      [7.4, 32],
      [6.4, 42],
    ]),
    1.7,
    { from: 1, to: 1, color: cream },
  ),
]);
const pouch = [
  shape(
    [
      [-19, 66, 1],
      [19, 66, 1],
      [28, 84],
      [28, 92, 1],
      [-28, 92, 1],
      [-28, 84],
    ],
    { role: 'top', size: 3, line: 1.6 },
  ),
];
const rib = (hem = 92, w = 34, role = 'top') => [
  shape(
    [
      [-w, hem - 7, 1],
      [0, hem - 4],
      [w, hem - 7, 1],
      [w - 0.5, hem + 2, 1],
      [0, hem + 5],
      [-w + 0.5, hem + 2, 1],
    ],
    { role, size: 2.6, line: 1.6 },
  ),
  ...[-0.78, -0.52, -0.26, 0, 0.26, 0.52, 0.78].map((k) =>
    stroke(
      [
        [w * k, hem - 4 + (1 - k * k) * 2.4],
        [w * k, hem + 1 + (1 - k * k) * 2.4],
      ],
      0.9,
      { opacity: 0.45 },
    ),
  ),
];
const zip = (from = 20, to = 92) => [
  stroke(
    [
      [0, from],
      [0.5, (from + to) / 2],
      [0, to],
    ],
    3.6,
    { from: 1, to: 1 },
  ),
  stroke(
    [
      [0, from],
      [0.5, (from + to) / 2],
      [0, to],
    ],
    1.8,
    { from: 1, to: 1, color: '#EBD9B4' },
  ),
  shape(
    [
      [-2.4, from, 1],
      [2.4, from, 1],
      [2, from + 8],
      [-2, from + 8],
    ],
    { fill: gold, size: 1, line: 1.3 },
  ),
];
const buttons = (x, ys) =>
  ys.map((y) => [shape(ring(x, y, 2.9), { fill: gold, size: 1, line: 1.4 })]);
export const ring = (x, y, r, ry = r, n = 10) =>
  Array.from({ length: n }, (_, i) => [
    x + Math.cos((i / n) * 6.2832) * r,
    y + Math.sin((i / n) * 6.2832) * ry,
  ]);

/** Shirt and sleeves in one, with one outline. */
const shirt = (up, t, w0, w1, to, o = {}) => {
  const line = trunk(t);
  return [
    group([shape(line, { size: 6 }), ...spines(up).map((s) => sleeve(s, w0, w1, to, o))], {
      role: o.role ?? 'top',
      drop: 0.34,
    }),
    drape(line),
  ];
};
const inner = (fill = cream) => [
  shape(trunk({ hem: 90 }), { fill, size: 5 }),
  collar(13, 7, 3.6, { role: undefined, fill }),
];
/** The two front panels of an open jacket. */
const panels = (open = 13, hem = 90) =>
  both((s) =>
    shape(
      side(s, [
        [14, -1],
        [30, 6],
        [39, 15],
        [36.5, 44],
        [36, 66],
        [38, hem, 1],
        [open + 6, hem + 4],
        [open, hem + 3, 1],
        [open - 1, 60],
        [open, 30],
        [10, 10, 1],
      ]),
      { size: 5 },
    ),
  );
const jacket = (up, { w0 = 11.5, w1 = 10.5, open = 13, hem = 90, to = 0.98 } = {}) =>
  group([...panels(open, hem), ...spines(up).map((s) => sleeve(s, w0, w1, to))], {
    role: 'top',
    drop: 0.34,
  });
const lapels = (o = {}) =>
  both((s) =>
    shape(
      side(s, [
        [11, -4, 1],
        [20, -1],
        [28, 9, 1],
        [21, 14],
        [15, 28, 1],
        [10, 12],
      ]),
      { role: 'top', size: 3, line: 1.6, ...o },
    ),
  );
const bow = (x, y, s, o = { fill: '#E36B7D' }) => [
  ...both((k) =>
    shape(
      [
        [x + k * 1 * s, y + 1 * s],
        [x + k * 6 * s, y + 9 * s],
        [x + k * 10 * s, y + 15 * s, 1],
        [x + k * 5 * s, y + 13 * s],
        [x - k * 1 * s, y + 4 * s],
      ],
      { size: 2, line: 1.6, ...o },
    ),
  ),
  ...both((k) =>
    shape(
      [
        [x, y - 1.4 * s],
        [x + k * 7 * s, y - 7 * s],
        [x + k * 13 * s, y - 5 * s],
        [x + k * 13.4 * s, y + 4 * s],
        [x + k * 7 * s, y + 5.4 * s],
        [x, y + 2 * s],
      ],
      { size: 2.4 * s, line: 1.7, ...o },
    ),
  ),
  ...both((k) =>
    stroke(
      [
        [x + k * 2.6 * s, y],
        [x + k * 6 * s, y - 1.6 * s],
        [x + k * 9 * s, y - 1.4 * s],
      ],
      1.2,
      { from: 0.6, to: 0 },
    ),
  ),
  shape(ring(x, y + 0.4 * s, 3 * s, 3.4 * s), { size: 1.2 * s, line: 1.6, ...o }),
];
/** Bare arms, for short sleeves. */
const arms = (up) => [
  bareArm(1),
  up ? shape(band(bent, (t) => 8.5 - t * 2.5).d, { size: 4, role: 'skin' }) : bareArm(-1),
];
/** Outfits whose arms are bare. */
export const bare = ['Star blouse', 'Star dress', 'Overalls', 'Rose princess dress', 'Star tee'];
const straps = (role = 'bottom') =>
  both((s) => [
    shape(
      side(s, [
        [15, 3],
        [24, 6],
        [20, 26],
        [17, 42, 1],
        [9, 42, 1],
        [12, 24],
      ]),
      { role, size: 2.6, line: 1.6 },
    ),
  ]);
const bib = (role = 'bottom') => [
  shape(
    [
      [-20, 38, 1],
      [0, 40],
      [20, 38, 1],
      [23, 60],
      [34, 72],
      [36, 90, 1],
      [-36, 90, 1],
      [-34, 72],
      [-23, 60],
    ],
    { role, size: 5 },
  ),
  stroke(
    [
      [-17, 42],
      [0, 43.6],
      [17, 42],
    ],
    1,
    { from: 1, to: 1, color: cream, opacity: 0.7 },
  ),
];

/** A round-petalled rose. */
const rosette = (x, y, r, fill = '#F28FB0') => [
  shape(
    ring(x, y, r, r, 12).map(([a, b], i) =>
      i % 2 ? [a, b] : [x + (a - x) * 0.86, y + (b - y) * 0.86],
    ),
    { fill, size: r * 0.3, line: 1.4 },
  ),
  stroke(
    Array.from({ length: 8 }, (_, i) => [
      x + Math.cos(i * 0.95) * r * (0.68 - i * 0.075),
      y + Math.sin(i * 0.95) * r * (0.68 - i * 0.075),
    ]),
    1.3,
    { from: 0.8, to: 0.3 },
  ),
];
/** A frill along a line: cloth gathered at the top, waving below. */
const frill = (line, drop, o = {}) => {
  const n = 10;
  const top = sample(line, n);
  const edge = Array.from({ length: n * 2 + 1 }, (_, i) => {
    const [x, y] = sample(line, n * 2)[i];
    return [x * 1.04, y + drop + (i % 2 ? 2.4 : -1)];
  });
  return [
    shape([...top.map((q, i) => (i % n ? q : [...q, 1])), ...edge.reverse()], {
      size: 3,
      line: 1.6,
      ...o,
    }),
    ...top.slice(1, -1).map(([x, y], i) =>
      stroke(
        [
          [x, y + 1],
          [x * 1.02, y + drop * 0.7],
        ],
        1.1,
        { from: 0.8, to: 0, opacity: i % 2 ? 0.6 : 0.4 },
      ),
    ),
  ];
};
/** A band round the waist. */
const sash = (y, h, o = {}) =>
  shape(
    [
      [-33, y, 1],
      [0, y + 3],
      [33, y, 1],
      [33, y + h, 1],
      [0, y + h + 3],
      [-33, y + h, 1],
    ],
    { role: 'bottom', size: 2.6, ...o },
  );
/** A sailor's wide collar with a stripe, open to a point. */
const sailor = [
  both((s) => {
    const line = side(s, [
      [8, -5, 1],
      [22, -3],
      [37, 6, 1],
      [36, 22, 1],
      [22, 26],
      [8, 31],
      [0, 34, 1],
      [6, 20],
    ]);
    return [
      shape(line, { role: 'bottom', size: 4 }),
      inside(line, [
        stroke(
          side(s, [
            [33, 5],
            [32.4, 18.6],
            [21, 22],
            [8, 27],
            [0, 30],
          ]),
          1.8,
          { from: 1, to: 1, color: cream },
        ),
      ]),
    ];
  }),
];
const dragonfly = (x, y, k, deg) => ({
  move: `translate(${x} ${y}) rotate(${deg}) scale(${k})`,
  marks: [
    both((s) => [
      shape(
        side(s, [
          [0.6, -3],
          [8, -8],
          [14, -6.4],
          [12, -2.6],
          [4, -1],
        ]),
        { fill: '#CFEAF6', size: 1.6, line: 1.1 },
      ),
      shape(
        side(s, [
          [0.6, -0.6],
          [8, 0.2],
          [11.4, 3.6],
          [7, 4.6],
          [2, 1.6],
        ]),
        { fill: '#BFE0F2', size: 1.4, line: 1.1 },
      ),
    ]),
    shape(
      [
        [-1.6, -5],
        [0, -6.6],
        [1.6, -5],
        [1.1, 4],
        [0, 13],
        [-1.1, 4],
      ],
      { fill: '#3E7FA8', size: 0.8, line: 1.1 },
    ),
  ],
});

/** Every outfit: `up` is whether the left arm is bent. */
export const outfits = {
  girl: {
    'Star blouse': (up) => [
      arms(up),
      skirt(),
      shirt(up, { hem: 84, wide: 34 }, 12, 15, 0.42, { puff: 4 }),
      spines(up).map((s) => cuff(s, 0.42, 12, 6, { rib: false })),
      both((s) =>
        shape(
          side(s, [
            [2, 7, 1],
            [12, -3],
            [22, 2],
            [25, 13],
            [14, 18],
          ]),
          { fill: cream, size: 3, line: 1.6 },
        ),
      ),
      bow(0, 13, 0.8),
      star(0, 52, 11),
    ],
    'Star dress': (up) => [
      arms(up),
      skirt({ role: 'top', lace: true }),
      shirt(up, { hem: 74, wide: 32, waist: 31 }, 12, 15, 0.36, { puff: 5 }),
      spines(up).map((s) => cuff(s, 0.36, 12.4, 6, { rib: false, role: undefined, fill: cream })),
      collar(14, 9, 4, { role: undefined, fill: cream }),
      shape(
        [
          [-33, 68, 1],
          [0, 71],
          [33, 68, 1],
          [33, 77, 1],
          [0, 80],
          [-33, 77, 1],
        ],
        { role: 'bottom', size: 2.6 },
      ),
      star(0, 74, 9),
    ],
    'Star sweater': (up) => [
      skirt({ from: 80, hem: 126, wide: 52 }),
      shirt(up, { hem: 90, wide: 37 }, 13, 11, 0.94, { puff: 1.5 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.98, 9)),
      rib(90, 36),
      collar(14, 7, 5.5),
      star(0, 48, 14),
    ],
    'Star jacket': (up) => [
      skirt({ from: 78, hem: 128, wide: 54 }),
      inner(),
      star(0, 46, 8, { line: 1.4 }),
      jacket(up),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.99, 9.6)),
      lapels(),
      both((s) => star(s * 26, 34, 5, { line: 1.3 })),
    ],
    Overalls: (up) => [
      arms(up),
      shorts(),
      shirt(up, { hem: 80 }, 12, 13.5, 0.42, { puff: 1 }),
      collar(14, 8, 3.6),
      straps(),
      bib(),
      both((s) => buttons(s * 14.5, [43])),
      star(0, 58, 7, { line: 1.4 }),
    ],
    'Layered tee': (up) => [
      pants({ w: 12 }),
      shirt(up, { hem: 84 }, 10, 8.6, 0.97, { role: undefined, fill: cream }),
      spines(up).map((s) =>
        [0.5, 0.64, 0.78].map((k) =>
          cuff(s, k, 9.4, 4.5, { role: 'bottom', rib: false, line: 1.3 }),
        ),
      ),
      shirt(up, { hem: 90, wide: 36 }, 13, 14.5, 0.4, { puff: 1 }),
      collar(14, 8, 3.6),
      star(0, 50, 12),
    ],
    'Zip hoodie': (up) => [
      hoodBack,
      pants({ w: 12, cuffs: true }),
      shirt(up, { hem: 90, wide: 37 }, 12.5, 11, 0.94, { puff: 1.5 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.98, 9)),
      pouch,
      rib(90, 36),
      zip(22, 92),
      hoodFront,
      strings,
    ],
    Pinafore: (up) => [
      shirt(up, { hem: 80 }, 11.5, 11, 0.92, { role: undefined, fill: cream, puff: 3 }),
      spines(up).map((s) => cuff(s, 0.97, 8.4, 6, { role: undefined, fill: cream })),
      skirt({ role: 'top', from: 66, hem: 134, wide: 58 }),
      straps('top'),
      shape(
        [
          [-20, 36, 1],
          [0, 38],
          [20, 36, 1],
          [26, 56],
          [32, 70, 1],
          [0, 73],
          [-32, 70, 1],
          [-26, 56],
        ],
        { role: 'top', size: 5 },
      ),
      both((s) => buttons(s * 14.5, [41])),
      both((s) =>
        shape(
          side(s, [
            [1, 8, 1],
            [11, -3],
            [22, 2],
            [22, 13],
            [10, 17],
          ]),
          { fill: cream, size: 3, line: 1.6 },
        ),
      ),
      bow(0, 13, 0.7, { role: 'bottom' }),
    ],
    'Rose princess dress': (up) => [
      arms(up),
      skirt({ role: 'bottom', from: 66, hem: 205, wide: 76, waist: 30 }),
      frill(
        [
          [-60, 150],
          [-34, 160],
          [0, 163],
          [34, 160],
          [60, 150],
        ],
        16,
        { fill: '#FFF1F3' },
      ),
      frill(
        [
          [-40, 104],
          [-20, 113],
          [0, 115],
          [20, 113],
          [40, 104],
        ],
        13,
        { fill: '#FFF1F3' },
      ),
      ...[
        [-44, 155, 6.6],
        [0, 163, 7.6],
        [44, 155, 6.6],
        [-24, 111, 5.6],
        [24, 111, 5.6],
      ].map((q) => rosette(...q)),
      shirt(up, { hem: 72, wide: 31, waist: 30, neck: 17, dip: 10 }, 13, 16, 0.34, { puff: 6 }),
      spines(up).map((s) =>
        cuff(s, 0.34, 12.4, 5, { rib: false, role: undefined, fill: '#FFF1F3' }),
      ),
      frill(
        [
          [-22, 3],
          [-12, 11],
          [0, 14],
          [12, 11],
          [22, 3],
        ],
        7,
        { fill: '#FFF1F3' },
      ),
      sash(66, 8),
      rosette(0, 72, 8, '#EE6F97'),
    ],
    'Sailor top': (up) => [
      skirt({ from: 76, hem: 130, wide: 56 }),
      shirt(up, { hem: 86, wide: 35, neck: 12, dip: 12 }, 11.5, 11, 0.94, { puff: 2 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.98, 9, 8, { role: 'bottom', rib: false })),
      sailor,
      bow(0, 33, 1.1, { fill: '#F6C65B' }),
    ],
    'Ruffle top': (up) => [
      pants({ w: 12.5, cuffs: true }),
      shirt(up, { hem: 88, wide: 35 }, 12, 12, 0.9, { puff: 3 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.96, 10.4, 7, { rib: false })),
      frill(
        [
          [-31, 72],
          [-16, 77],
          [0, 79],
          [16, 77],
          [31, 72],
        ],
        15,
        { role: 'top' },
      ),
      frill(
        [
          [-24, 4],
          [-13, 16],
          [0, 20],
          [13, 16],
          [24, 4],
        ],
        12,
        { role: 'top' },
      ),
      collar(14, 8, 3.6, { light: 1.6 }),
      bow(0, 24, 0.7, { fill: '#FFF1F3' }),
    ],
    'Dragonfly kimono': (up) => [
      skirt({ role: 'top', from: 68, hem: 150, wide: 50, waist: 32 }),
      shirt(up, { hem: 78, wide: 33, neck: 13, dip: 14 }, 12, 19, 0.86),
      spines(up).map((s) => cuff(s, 0.86, 18, 5, { rib: false, role: 'bottom' })),
      shape(
        [
          [-16, -4, 1],
          [-9, -5, 1],
          [4, 30],
          [18, 66, 1],
          [8, 67, 1],
          [-6, 34],
        ],
        { fill: cream, size: 2.4, line: 1.6 },
      ),
      shape(
        [
          [16, -4, 1],
          [9, -5, 1],
          [-4, 30],
          [-18, 66, 1],
          [-8, 67, 1],
          [6, 34],
        ],
        { role: 'bottom', size: 2.4, line: 1.6 },
      ),
      shape(
        [
          [-34, 58, 1],
          [0, 61],
          [34, 58, 1],
          [34.5, 78, 1],
          [0, 82],
          [-34.5, 78, 1],
        ],
        { role: 'bottom', size: 4 },
      ),
      stroke(
        [
          [-34, 68],
          [0, 71.4],
          [34, 68],
        ],
        3.4,
        { from: 1, to: 1, color: '#F6C65B' },
      ),
      bow(0, 69, 0.66, { fill: '#F6C65B' }),
      dragonfly(26, 36, 0.62, 28),
      dragonfly(-24, 112, 0.9, -24),
      dragonfly(22, 128, 0.74, 30),
      dragonfly(24, 96, 0.56, -12),
    ],
    'Sunny gem top': (up) => [
      skirt({ from: 76, hem: 128, wide: 54 }),
      shirt(up, { hem: 86, wide: 35 }, 12, 12, 0.92, { puff: 2.4 }),
      elbow(up),
      spines(up).map((s) =>
        cuff(s, 0.97, 9.6, 8, { role: undefined, fill: '#5FA777', rib: false }),
      ),
      both((s) =>
        shape(
          side(s, [
            [1, 10, 1],
            [10, -4],
            [24, 0],
            [32, 13, 1],
            [18, 20],
            [4, 23],
          ]),
          { fill: '#5FA777', size: 3, line: 1.6 },
        ),
      ),
      shape(
        [
          [0, 12, 1],
          [6, 19, 1],
          [0, 28, 1],
          [-6, 19, 1],
        ],
        { fill: '#5AA9E6', size: 2, line: 1.6 },
      ),
      shine(
        [
          [-3.4, 19],
          [-0.6, 15.4],
          [-0.6, 20],
        ],
        0.9,
      ),
    ],
    'Cozy hoodie': (up) => [
      hoodBack,
      pants({ w: 12 }),
      shirt(up, { hem: 112, wide: 44, waist: 41 }, 16, 15, 0.96, { puff: 2 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.99, 11.4, 8)),
      shape(
        [
          [-22, 78, 1],
          [22, 78, 1],
          [33, 98],
          [33, 106, 1],
          [-33, 106, 1],
          [-33, 98],
        ],
        { role: 'top', size: 3, line: 1.6 },
      ),
      rib(112, 43),
      star(0, 54, 12),
      hoodFront,
      strings,
    ],
  },
  boy: {
    'Star hoodie': (up) => [
      hoodBack,
      pants(),
      shirt(up, { hem: 90, wide: 38, waist: 36 }, 13, 11.5, 0.94, { puff: 1.5 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.98, 9.4)),
      pouch,
      rib(90, 37),
      star(0, 50, 11),
      hoodFront,
      strings,
    ],
    'Patch jacket': (up) => [
      pants({ cuffs: true }),
      inner(),
      jacket(up),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.99, 9.6)),
      lapels(),
      star(25, 40, 6, { line: 1.4 }),
      shape(ring(-26, 40, 6), { fill: '#6FA8D8', size: 2, line: 1.4 }),
      shape(
        [
          [18, 70, 1],
          [32, 70, 1],
          [32, 82, 1],
          [18, 82, 1],
        ],
        { role: 'top', size: 2, line: 1.5 },
      ),
    ],
    'Pocket hoodie': (up) => [
      hoodBack,
      shorts(),
      shirt(up, { hem: 90, wide: 38, waist: 36 }, 13, 11.5, 0.94, { puff: 1.5 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.98, 9.4)),
      pouch,
      rib(90, 37),
      hoodFront,
      strings,
    ],
    'Open jacket': (up) => [
      pants(),
      inner(),
      star(0, 46, 8, { line: 1.4 }),
      jacket(up, { open: 15, hem: 86 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.99, 9.6)),
      both((s) =>
        shape(
          side(s, [
            [10, -7],
            [18, -5],
            [22, 6],
            [16, 16],
            [10, 8],
          ]),
          { role: 'top', size: 3, line: 1.6 },
        ),
      ),
    ],
    'Star sweater': (up) => [
      pants(),
      shirt(up, { hem: 90, wide: 37, waist: 35 }, 13, 11, 0.94, { puff: 1 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.98, 9)),
      rib(90, 36),
      collar(14, 7, 5.5),
      star(0, 48, 14),
    ],
    'Zip hoodie': (up) => [
      hoodBack,
      pants({ cuffs: true }),
      shirt(up, { hem: 90, wide: 38, waist: 36 }, 13, 11.5, 0.94, { puff: 1.5 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.98, 9.4)),
      pouch,
      rib(90, 37),
      zip(22, 92),
      hoodFront,
      strings,
    ],
    'Button jacket': (up) => [
      pants(),
      shirt(up, { hem: 92, wide: 38, waist: 36 }, 12, 10.5, 0.97),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.99, 9.4, 7, { rib: false })),
      stroke(
        [
          [5, 14],
          [5.6, 54],
          [5, 95],
        ],
        1.8,
        { from: 0.6, to: 0.6 },
      ),
      buttons(-1, [30, 48, 66, 84]),
      both((s) =>
        shape(
          side(s, [
            [16, 40, 1],
            [30, 40, 1],
            [30, 53],
            [23, 57],
            [16, 53],
          ]),
          { role: 'top', size: 2, line: 1.5 },
        ),
      ),
      lapels({ light: 1.6 }),
    ],
    'Star tee': (up) => [
      arms(up),
      pants(),
      shirt(up, { hem: 90, wide: 37, waist: 35 }, 13, 15, 0.42),
      group(
        spines(up).map((s) => sleeve(s, 13, 15.4, 0.42)),
        { role: 'bottom', drop: 0.3 },
      ),
      spines(up).map((s) => cuff(s, 0.42, 14, 4.5, { role: 'bottom', rib: false })),
      collar(14, 8, 4.4, { role: 'bottom' }),
      star(0, 50, 17),
    ],
    'Explorer outfit': (up) => [
      shorts(),
      shirt(up, { hem: 92, wide: 38, waist: 36, dip: 12 }, 12.5, 11.5, 0.9, { puff: 1 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.95, 10.4, 9, { rib: false })),
      stroke(
        [
          [0, 18],
          [0.6, 54],
          [0, 95],
        ],
        1.8,
        { from: 0.6, to: 0.6 },
      ),
      buttons(0, [34, 50, 66]),
      both((s) => [
        shape(
          side(s, [
            [13, 36, 1],
            [31, 36, 1],
            [31, 54],
            [22, 57],
            [13, 54],
          ]),
          { role: 'top', size: 2.4, line: 1.5 },
        ),
        shape(
          side(s, [
            [12, 34, 1],
            [32, 34, 1],
            [31, 42],
            [22, 45],
            [13, 42],
          ]),
          { role: 'top', size: 2, line: 1.5, light: 1.6 },
        ),
      ]),
      shape(
        [
          [-37, 77, 1],
          [0, 80],
          [37, 77, 1],
          [37.4, 85, 1],
          [0, 88],
          [-37.4, 85, 1],
        ],
        { fill: '#8A5A3C', size: 2.4, line: 1.6 },
      ),
      shape(
        [
          [-6, 77.6, 1],
          [6, 77.6, 1],
          [6, 89, 1],
          [-6, 89, 1],
        ],
        { fill: gold, size: 1.6, line: 1.5 },
      ),
      shape(
        [
          [-18, -2],
          [-10, 8],
          [0, 12],
          [10, 8],
          [18, -2],
          [24, 4],
          [12, 18],
          [3, 23],
          [6, 34, 1],
          [0, 30],
          [-6, 35, 1],
          [-3, 23],
          [-12, 18],
          [-24, 4],
        ],
        { fill: '#D9604F', size: 3, line: 1.6 },
      ),
      shape(ring(0, 21, 4), { fill: '#D9604F', size: 1.4, line: 1.4 }),
    ],
    'Cozy hoodie': (up) => [
      hoodBack,
      pants({ cuffs: true }),
      shirt(up, { hem: 112, wide: 44, waist: 41 }, 16, 15, 0.96, { puff: 2 }),
      elbow(up),
      spines(up).map((s) => cuff(s, 0.99, 11.4, 8)),
      shape(
        [
          [-22, 78, 1],
          [22, 78, 1],
          [33, 98],
          [33, 106, 1],
          [-33, 106, 1],
          [-33, 98],
        ],
        { role: 'top', size: 3, line: 1.6 },
      ),
      rib(112, 43),
      star(0, 54, 12),
      hoodFront,
      strings,
    ],
  },
};

/** Shoes: a canvas high-top and a strapped shoe, seen from the front. */
export const shoes = {
  sneaker: both((s) => [
    shape(
      side(s, [
        [14.5, 250, 1],
        [39.5, 250, 1],
        [41, 268],
        [44.5, 282],
        [43, 294, 1],
        [13, 294, 1],
        [11.5, 282],
        [14, 268],
      ]),
      { role: 'shoes', size: 5 },
    ),
    shape(
      side(s, [
        [20, 249, 1],
        [34, 249, 1],
        [34, 272],
        [27, 276],
        [20, 272],
      ]),
      { fill: cream, size: 2.4, line: 1.5 },
    ),
    ...[256, 262.5, 269].map((y) =>
      stroke(
        side(s, [
          [18.5, y - 1],
          [27, y + 1],
          [35.5, y - 1],
        ]),
        2.2,
        { from: 0.8, to: 0.8, opacity: 0.85 },
      ),
    ),
    shape(
      side(s, [
        [13, 285],
        [20, 278],
        [28, 276.5],
        [36, 278],
        [43, 285],
        [44, 292, 1],
        [12, 292, 1],
      ]),
      { fill: cream, size: 3, line: 1.7 },
    ),
    shape(
      side(s, [
        [11, 291, 1],
        [45, 291, 1],
        [45, 297],
        [28, 300],
        [11, 297],
      ]),
      { fill: '#FFFBF2', size: 2, line: 1.6 },
    ),
  ]),
  strap: both((s) => [
    shape(
      side(s, [
        [15, 268],
        [21, 277],
        [33, 277],
        [38.5, 268],
        [44, 281],
        [44, 292],
        [28, 297],
        [12, 292],
        [11, 281],
      ]),
      { role: 'shoes', size: 5 },
    ),
    shape(
      side(s, [
        [14, 265],
        [27, 268.5],
        [40, 265],
        [40, 271],
        [27, 274.5],
        [14, 271],
      ]),
      { role: 'shoes', size: 2, line: 1.6 },
    ),
    shape(side(s, ring(37, 269.5, 2.6)), { fill: gold, size: 1, line: 1.3 }),
    shine(
      side(s, [
        [17, 284],
        [24, 281],
        [31, 282],
        [24, 284.6],
      ]),
      0.5,
    ),
    shape(
      side(s, [
        [11, 291],
        [28, 295],
        [45, 291],
        [44.6, 296],
        [28, 299.5],
        [11.4, 296],
      ]),
      { fill: '#5B4038', size: 1.4, line: 1.6 },
    ),
  ]),
};

/** The colours each outfit comes in, until others are picked: top, then bottom. */
export const colors = {
  girl: {
    'Star blouse': ['#FBE9D2', '#4B57A5'],
    'Star dress': ['#8FA6E8', '#8FA6E8'],
    'Star sweater': ['#F3B8C4', '#5B62AE'],
    'Star jacket': ['#6F8FCB', '#8A6BB0'],
    Overalls: ['#F6C9A6', '#6F8FCB'],
    'Layered tee': ['#F4C95A', '#5A4E8C'],
    'Zip hoodie': ['#9C8ADF', '#4B57A5'],
    Pinafore: ['#FBE9D2', '#C4627F'],
    'Rose princess dress': ['#F7B6CC', '#F7B6CC'],
    'Sailor top': ['#FFF6EA', '#4F69B8'],
    'Ruffle top': ['#F6AFC6', '#7A8CCB'],
    'Dragonfly kimono': ['#BFDDF0', '#5B6FB5'],
    'Sunny gem top': ['#F9D262', '#5B8F6B'],
    'Cozy hoodie': ['#C9B3F0', '#5A5488'],
  },
  boy: {
    'Star hoodie': ['#4F5DB0', '#59506E'],
    'Patch jacket': ['#5A8F7B', '#4A4660'],
    'Pocket hoodie': ['#E58A62', '#4B5590'],
    'Open jacket': ['#C4574F', '#4A5488'],
    'Star sweater': ['#F0B45C', '#4F5A94'],
    'Zip hoodie': ['#6FA3B8', '#574E72'],
    'Button jacket': ['#6F8FCB', '#5B4E68'],
    'Star tee': ['#FFF8EC', '#4F69B8'],
    'Explorer outfit': ['#6E9B62', '#A98B5E'],
    'Cozy hoodie': ['#7F9BD6', '#4F4A70'],
  },
};
export const shoeColors = { girl: '#7A5AA8', boy: '#D9604F' };
