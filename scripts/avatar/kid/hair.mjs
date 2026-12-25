// Hairstyles, drawn around the girl's head; the boy's head is the same size
// and moves them over. Hair is drawn the way a hairdresser sees it: one mass
// with a cut edge, whose strands all run back to the crown.
import { cast, group, inside, sample, shape, shine, stroke } from './pen.mjs';

const role = 'hair';
/** Where hair grows from, a little to the right because the head is turned. */
export const crown = [222, 6];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const toward = (p, c, d) => mix(p, c, d / (Math.hypot(p[0] - c[0], p[1] - c[1]) || 1));

/** The hair over the skull, from in front of the left ear, over the top, to the right temple. */
const skull = (grow = 5, low = 0) => [
  [118 - grow, 128 + low],
  [106 - grow, 96],
  [106 - grow, 56 - grow * 0.4],
  [127 - grow, 18 - grow],
  [168, -6 - grow],
  [214, -13 - grow],
  [258, -1 - grow],
  [288 + grow, 31 - grow * 0.4],
  [299 + grow * 0.7, 74],
  [299 + grow * 0.4, 100],
];

/**
 * A cut edge: tips in order, and between each two a notch that runs `deep`
 * towards the root. `[x, y, deep of the notch after it, bend]`.
 */
function edge(tips, root, { deep = 24, bend = 0.12 } = {}) {
  const line = [];
  const notches = [];
  tips.forEach(([x, y, d = deep, b = bend], i) => {
    line.push([x, y, 1]);
    const next = tips[i + 1];
    if (!next) return;
    const mid = mix([x, y], next, 0.5);
    const notch = toward(mid, root, d);
    const bow = (tip, k) => {
      const [dx, dy] = [tip[0] - notch[0], tip[1] - notch[1]];
      return [notch[0] + dx * 0.5 - dy * k, notch[1] + dy * 0.5 + dx * k];
    };
    line.push(bow([x, y], b), [...notch, 1], bow(next, next[3] ?? bend));
    notches.push(notch);
  });
  return { line, notches };
}

/** The strands: from each notch back towards the crown, with a sliver of shade beside it. */
const parts = (notches, root, { long = 0.55, curve = 0.1, w = 1.7, dark = 0.2 } = {}) =>
  notches.map((n, i) => {
    const reach = long * (i % 2 ? 0.72 : 1);
    const [dx, dy] = [root[0] - n[0], root[1] - n[1]];
    const at = (t, off = 0) => [
      n[0] + dx * t * reach - dy * curve * Math.sin(t * Math.PI) * reach + off,
      n[1] + dy * t * reach + dx * curve * Math.sin(t * Math.PI) * reach,
    ];
    return [
      cast([[...at(0), 1], at(0.35, 1), [...at(0.85), 1], at(0.35, 8)], { opacity: dark, blur: 0 }),
      stroke([at(0), at(0.35), at(0.7), at(1)], w, { from: 0.9, to: 0 }),
    ];
  });

/** Light bending round the head: one long soft gleam and one short. */
const gleam = (k = 1) => [
  stroke(
    [
      [117, 84],
      [124, 58],
      [143, 36],
      [172, 21],
      [196, 17],
    ],
    12,
    { from: 0, to: 0, color: '#FFF2D6', opacity: 0.34 * k },
  ),
  stroke(
    [
      [123, 96],
      [130, 70],
      [146, 50],
      [166, 38],
    ],
    4,
    { from: 0, to: 0, color: '#FFF2D6', opacity: 0.26 * k },
  ),
  stroke(
    [
      [250, 17],
      [270, 28],
      [284, 48],
      [289, 68],
    ],
    8,
    { from: 0, to: 0, color: '#FFF2D6', opacity: 0.3 * k },
  ),
];

/** Fine strands over the skull, all from the crown. */
const flow = (root) =>
  [
    [112, 104, 0.2],
    [120, 60, 0.18],
    [148, 26, 0.14],
    [186, 6, 0.06],
    [262, 14, -0.08],
    [290, 48, -0.16],
  ].map(([x, y, b], i) => {
    const [dx, dy] = [x - root[0], y - root[1]];
    const at = (t) => [
      root[0] + dx * t + dy * b * Math.sin(t * Math.PI),
      root[1] + dy * t - dx * b * Math.sin(t * Math.PI),
    ];
    return stroke([at(0.14), at(0.4), at(0.65), at(i % 2 ? 0.8 : 0.92)], 1.4, {
      from: 0,
      to: 0,
      opacity: 0.55,
    });
  });

/** The hair in front: skull and fringe in one piece. Tips run from the right temple to the left ear. */
function top(tips, o = {}) {
  const { grow = 5, low = 0, root = crown, crest, shineOn = 1, ...more } = o;
  const cut = edge(tips, root, more);
  const outer = crest ?? skull(grow, low);
  const line = [...outer, ...cut.line];
  return [
    // The fringe's shadow on the forehead.
    inside(
      [
        [284, 74],
        [290, 112],
        [286, 140],
        [240, 180],
        [150, 172],
        [134, 120],
        [140, 50],
        [250, 40],
      ],
      [
        cast(
          line.map(([x, y, c]) => [x + 2, y + 6, c]),
          { opacity: 0.26, blur: 1 },
        ),
      ],
    ),
    shape(line, { role, size: 9, line: 1.75 }),
    inside(line, [flow(root), parts(cut.notches, root, more), gleam(shineOn)]),
  ];
}

/** Hair behind the head, in shade: down the left, along the cut tips, up the right. */
function back(left, tips, right, o = {}) {
  const root = o.root ?? [205, 60];
  const cut = edge(tips, o.lift ?? [205, -160], { deep: 34, bend: 0.05, ...o });
  const line = [[190, 10], ...left, ...cut.line, ...right, [240, 10]];
  return [
    shape(line, { role, size: 9, line: 1.75 }),
    inside(line, [
      cast(
        [
          [60, -30, 1],
          [340, -30, 1],
          [318, 170],
          [270, 232],
          [205, 250],
          [130, 236],
          [84, 176],
        ],
        { opacity: 0.34, blur: 8 },
      ),
      parts(cut.notches, root, { long: 0.62, curve: o.wave ?? 0.05, dark: 0.24, w: 1.8 }),
    ]),
  ];
}

/** One long lock in front of the shoulder or ear, its root hidden under the top hair. */
function tress(spine, w, o = {}) {
  const n = 24;
  const s = sample(spine, n);
  const [l, r] = [[], []];
  s.forEach((p, i) => {
    const [a, b] = [s[Math.max(0, i - 1)], s[Math.min(n, i + 1)]];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const q = Math.hypot(dx, dy) || 1;
    const t = i / n;
    const k =
      w * (t < 0.45 ? 0.72 + 0.28 * Math.sin((t / 0.45) * 1.57) : 1 - ((t - 0.45) / 0.55) ** 1.8);
    if (i % 3) return;
    l.push([p[0] + (dy / q) * k, p[1] - (dx / q) * k]);
    if (k > 0.5) r.unshift([p[0] - (dy / q) * k, p[1] + (dx / q) * k]);
  });
  l[l.length - 1] = [...l[l.length - 1].slice(0, 2), 1];
  const line = [...l, ...r];
  return [
    shape(line, { role, size: Math.min(6, w * 0.5), line: 1.75, ...o }),
    inside(line, [
      stroke(
        s.filter((_, i) => i % 4 === 0).map(([x, y]) => [x + w * 0.2, y]),
        1.4,
        { from: 0, to: 0, opacity: 0.8 },
      ),
    ]),
  ];
}

/** A bun: a round of hair wound on itself. */
function bun(x, y, r) {
  const ring = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r * 0.93];
  });
  const arc = (k, from, to, w, off = 0) =>
    stroke(
      Array.from({ length: 6 }, (_, i) => {
        const a = from + ((to - from) * i) / 5;
        return [x + off * r + Math.cos(a) * r * k, y + Math.sin(a) * r * k * 0.93];
      }),
      w,
      { from: 0.1, to: 0 },
    );
  return [
    shape(ring, { role, size: r * 0.3, line: 1.75 }),
    inside(ring, [
      arc(0.72, 0.4, 3.3, 1.7, 0.05),
      arc(0.62, 3.4, 5.8, 1.6, -0.06),
      arc(0.34, 0.2, 3.4, 1.5),
      stroke(
        [
          [x - r * 0.72, y - r * 0.08],
          [x - r * 0.52, y - r * 0.54],
          [x - r * 0.02, y - r * 0.74],
        ],
        r * 0.24,
        { from: 0, to: 0, color: '#FFF2D6', opacity: 0.4 },
      ),
    ]),
  ];
}

/** A ringlet: a ribbon of hair wound round and round, narrowing to its end. */
function ringlet(x, y, w, turns, step = 17, lean = 0) {
  const [l, r, wind] = [[], [], []];
  for (let i = 0; i < turns; i++) {
    const s = w * (1 - (i / turns) * 0.5);
    const cx = x + lean * i;
    const cy = y + i * step;
    r.push([cx + s * 0.78, cy - step * 0.1], [cx + s, cy + step * 0.42]);
    l.unshift([cx - s, cy + step * 0.92], [cx - s * 0.78, cy + step * 0.42]);
    if (i)
      wind.push([
        [cx + s * 0.84, cy - step * 0.12],
        [cx + s * 0.2, cy + step * 0.3],
        [cx - s * 0.84, cy + step * 0.36],
      ]);
  }
  const end = [x + lean * turns + w * 0.12, y + turns * step + 3, 1];
  const line = [[x - w * 0.6, y - 8], [x + w * 0.4, y - 10], ...r, end, ...l];
  return [
    shape(line, { role, size: w * 0.4, line: 1.75 }),
    inside(
      line,
      wind.map((c) => [
        cast([...c, ...[...c].reverse().map(([a, b]) => [a, b + 6])], { opacity: 0.22, blur: 1 }),
        stroke(c, 1.8, { from: 0.8, to: 0.15 }),
        shine(
          [
            [c[1][0] - w * 0.5, c[1][1] - 8],
            [c[1][0] + w * 0.1, c[1][1] - 9],
            [c[1][0] + w * 0.05, c[1][1] - 5.5],
            [c[1][0] - w * 0.45, c[1][1] - 4.5],
          ],
          0.3,
        ),
      ]),
    ),
  ];
}

/** The same small shuffle every time, so a drawing never changes by itself. */
const chance = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

/** Natural curls: a full round of springy coils, the outer ones first and each over the last. */
function curls(x, y, rx, ry, seed = 7) {
  const r = chance(seed);
  const coils = [];
  for (const [ring, size] of [
    [0.86, 15],
    [0.56, 14],
    [0.26, 13],
    [0, 13],
  ]) {
    const n = ring ? Math.round((ring * (rx + ry) * Math.PI) / (size * 1.35)) : 1;
    for (let i = 0; i < n; i++) {
      const a = (i / n + ring) * Math.PI * 2 + (r() - 0.5) * 0.12;
      const s = size * (0.9 + r() * 0.25);
      coils.push([
        x + Math.cos(a) * rx * ring,
        y + Math.sin(a) * ry * ring,
        s,
        r() * 6.28,
        i % 2 ? 1 : -1,
      ]);
    }
  }
  const blob = ([cx, cy, s, t]) =>
    Array.from({ length: 8 }, (_, j) => {
      const a = t + (j / 8) * Math.PI * 2;
      return [cx + Math.cos(a) * s * (j % 2 ? 1.02 : 0.94), cy + Math.sin(a) * s * 0.94];
    });
  return [
    group(
      coils.map((c) => shape(blob(c), { size: 3.4, light: 0.7 })),
      { role, line: 1.75, drop: 0.42 },
    ),
    coils.map(([cx, cy, s, t, way]) => {
      const spin = (from, to, k, off = 0) =>
        Array.from({ length: 7 }, (_, j) => {
          const a = t + way * (from + ((to - from) * j) / 6);
          const q = s * (k - j * 0.075);
          return [cx + off + Math.cos(a) * q, cy + off + Math.sin(a) * q * 0.94];
        });
      return [
        stroke(spin(0, 5.2, 0.86), 1.5, { from: 0.1, to: 0, opacity: 0.8 }),
        stroke(spin(2.6, 7.4, 0.66), 1.3, { from: 0.1, to: 0, opacity: 0.65 }),
        stroke(
          [
            [cx - s * 0.6, cy - s * 0.12],
            [cx - s * 0.42, cy - s * 0.48],
            [cx, cy - s * 0.62],
          ],
          s * 0.2,
          { from: 0, to: 0, color: '#FFF2D6', opacity: 0.4 },
        ),
      ];
    }),
  ];
}

/** A braid along a line, its strands folding over from each side. */
function braid(path, w) {
  const n = Math.round(
    sample(path, 40).reduce(
      (s, p, i, a) => (i ? s + Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) : 0),
      0,
    ) /
      (w * 0.85),
  );
  const s = sample(path, n);
  return group(
    s.slice(0, -1).map((p, i) => {
      const q = s[i + 1];
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const [ux, uy] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
      const k = i % 2 ? 1 : -1;
      const at = (a, b) => [p[0] + ux * a * w - uy * b * w * k, p[1] + uy * a * w + ux * b * w * k];
      return shape(
        [at(-0.5, 0.75), at(0.1, 1), at(0.95, 0.5), at(1.3, -0.45), at(0.7, -0.4), at(0, 0.05)],
        { size: 3 },
      );
    }),
    { role, line: 1.7, drop: 0.35 },
  );
}

/** Fringes, from the right temple to the left ear. */
const cut = {
  /** Parted on the right and swept across to the left. */
  swept: [
    [299, 130, 32, 0.1],
    [284, 100, 52, 0.26],
    [212, 92, 34, -0.2],
    [180, 106, 34, -0.2],
    [152, 128, 34, -0.2],
    [116, 168],
  ],
  /** Straight across, soft at the edge. */
  full: [
    [300, 134, 36],
    [284, 96, 14, 0.06],
    [266, 90, 13, 0.05],
    [246, 94, 15, 0.02],
    [226, 98, 14, 0],
    [205, 104, 17, -0.04],
    [184, 106, 15, -0.06],
    [164, 112, 17, -0.08],
    [146, 124, 34, -0.1],
    [117, 166],
  ],
  /** Parted, and open over the forehead like a curtain. */
  open: [
    [301, 146, 40, 0.1],
    [286, 106, 66, 0.3],
    [162, 104, 30, -0.3],
    [146, 130, 34, -0.2],
    [118, 176],
  ],
  messy: [
    [302, 138, 32],
    [290, 108, 26, 0.16],
    [270, 82, 18, 0.16],
    [250, 98, 26, 0.1],
    [222, 86, 18, -0.06],
    [204, 110, 26, -0.1],
    [176, 100, 18, -0.16],
    [156, 122, 26, -0.16],
    [138, 126, 24, -0.2],
    [110, 162],
  ],
};

/** Short hair at the nape. */
const nape = back(
  [
    [112, 60],
    [104, 120],
  ],
  [
    [110, 196],
    [132, 208],
    [158, 210],
    [186, 206],
    [226, 202],
    [258, 200],
    [280, 190],
    [296, 172],
  ],
  [
    [304, 110],
    [292, 50],
  ],
  { deep: 18 },
);

/** Spikes standing off the head, as the outline over the top; `[x, y, notch, bend]`. */
const crest = (tips, o) => edge(tips, [208, 78], { deep: 26, bend: 0.1, ...o }).line;

const waves = {
  left: [
    [112, 60],
    [92, 120],
    [74, 176],
    [70, 232],
  ],
  right: [
    [330, 220],
    [326, 172],
    [310, 112],
    [294, 50],
  ],
};
const long = (o = {}) =>
  back(
    waves.left,
    [
      [44, 286],
      [72, 316],
      [104, 338],
      [142, 346],
      [186, 340],
      [230, 342],
      [268, 338],
      [304, 318],
      [346, 280],
    ],
    waves.right,
    { deep: 40, bend: -0.12, wave: 0.12, ...o },
  );

export const styles = {
  'Long waves': { back: long(), front: top(cut.swept, { curve: -0.12 }) },
  'Wavy bob': {
    back: back(
      [
        [112, 60],
        [92, 112],
        [80, 160],
      ],
      [
        [72, 204],
        [104, 222],
        [138, 226],
        [178, 216],
        [236, 214],
        [272, 222],
        [302, 212],
        [328, 190],
      ],
      [
        [322, 148],
        [312, 100],
        [294, 46],
      ],
      { deep: 24, bend: -0.2, wave: 0.14 },
    ),
    front: [
      tress(
        [
          [116, 96],
          [106, 132],
          [98, 166],
          [110, 200],
        ],
        15,
      ),
      top(cut.swept, { grow: 8, curve: -0.12 }),
    ],
  },
  'Bun and curls': {
    back: [bun(176, -30, 34), ringlet(116, 142, 18, 5, 23), ringlet(296, 132, 14, 5, 20)],
    front: top(cut.open, { grow: 3, curve: -0.14 }),
  },
  'Top bun': { back: [nape, bun(206, -38, 38)], front: top(cut.full, { grow: 3 }) },
  'Half up': {
    back: [long(), bun(190, -30, 30)],
    front: top(cut.open, { grow: 4, curve: -0.14 }),
  },
  'Space buns': {
    back: [bun(128, -8, 34), bun(278, -14, 29)],
    front: top(cut.full, { grow: 2 }),
  },
  'Bob and bun': {
    back: [
      bun(204, -34, 30),
      back(
        [
          [110, 60],
          [96, 120],
          [92, 170],
        ],
        [
          [98, 214],
          [130, 220],
          [166, 220],
          [206, 216],
          [246, 216],
          [282, 208],
          [308, 194],
        ],
        [
          [314, 150],
          [308, 100],
          [294, 46],
        ],
        { deep: 12, bend: 0.12 },
      ),
    ],
    front: [
      tress(
        [
          [114, 96],
          [106, 132],
          [102, 166],
          [112, 204],
        ],
        13,
      ),
      top(cut.full, { grow: 6 }),
    ],
  },
  'Tucked back': {
    back: long({ wave: 0.04, bend: 0.04 }),
    front: top(
      [
        [299, 120, 30, 0.1],
        [286, 92, 58, 0.3],
        [164, 82, 22, -0.3],
        [146, 108, 20, -0.2],
        [120, 140],
      ],
      { grow: 3, curve: -0.16 },
    ),
  },
  'Long and straight': {
    back: back(
      [
        [110, 60],
        [96, 130],
        [88, 220],
        [82, 300],
      ],
      [
        [78, 356],
        [104, 368],
        [132, 362],
        [160, 372],
        [196, 368],
        [232, 372],
        [262, 364],
        [290, 366],
        [318, 346],
      ],
      [
        [318, 290],
        [314, 200],
        [308, 110],
        [294, 46],
      ],
      { deep: 30, bend: 0.03, wave: 0.01 },
    ),
    front: [
      tress(
        [
          [116, 90],
          [108, 150],
          [106, 210],
          [112, 292],
        ],
        14,
      ),
      top(
        [
          [300, 150, 50],
          [286, 96, 14, 0.04],
          [270, 88, 12, 0.03],
          [252, 93, 13, 0.02],
          [234, 95, 12, 0],
          [216, 101, 14, -0.02],
          [198, 101, 13, -0.03],
          [180, 107, 14, -0.04],
          [162, 109, 14, -0.05],
          [146, 122, 40, -0.06],
          [122, 176],
        ],
        { grow: 5, shineOn: 1.4, long: 0.68, curve: -0.05 },
      ),
    ],
  },
  'Long pigtails': {
    back: [
      back(
        [
          [100, 96],
          [76, 128],
          [48, 184],
          [34, 250],
        ],
        [
          [12, 318],
          [44, 346],
          [74, 372],
          [96, 344],
        ],
        [
          [106, 270],
          [116, 200],
          [122, 130],
          [118, 100],
        ],
        { deep: 40, bend: -0.12, root: [104, 116], wave: 0.06 },
      ),
      back(
        [
          [294, 92],
          [294, 130],
          [306, 200],
          [318, 262],
        ],
        [
          [326, 330],
          [350, 352],
          [376, 326],
          [402, 296],
        ],
        [
          [380, 236],
          [364, 172],
          [338, 114],
          [312, 88],
        ],
        { deep: 38, bend: 0.12, root: [306, 100], wave: -0.06 },
      ),
    ],
    front: [
      tress(
        [
          [130, 104],
          [124, 150],
          [122, 180],
          [132, 214],
        ],
        8,
      ),
      top(cut.open, { grow: 2, curve: -0.14 }),
    ],
    /** Where the hair is gathered: flowers and ribbons go here. */
    ties: [
      [103, 116],
      [305, 98],
    ],
  },
  Flowing: {
    back: back(
      [
        [112, 60],
        [84, 124],
        [54, 190],
        [44, 262],
        [18, 318],
      ],
      [
        [-2, 372],
        [40, 392],
        [82, 414],
        [132, 408],
        [184, 420],
        [236, 408],
        [288, 416],
        [332, 392],
        [376, 356],
      ],
      [
        [352, 300],
        [348, 236],
        [330, 170],
        [312, 110],
        [294, 46],
      ],
      { deep: 56, bend: -0.16, wave: 0.12 },
    ),
    front: [
      tress(
        [
          [118, 96],
          [104, 160],
          [110, 224],
          [90, 300],
        ],
        13,
      ),
      top(cut.swept, { grow: 6, curve: -0.12 }),
    ],
  },
  Ringlets: {
    back: [
      back(
        [
          [112, 60],
          [100, 120],
          [100, 180],
        ],
        [
          [108, 236],
          [150, 246],
          [206, 240],
          [262, 244],
          [298, 226],
        ],
        [
          [308, 170],
          [306, 110],
          [294, 46],
        ],
        { deep: 12, bend: 0.1 },
      ),
      ringlet(146, 178, 21, 6, 24),
      ringlet(272, 174, 19, 6, 24),
      ringlet(116, 78, 27, 9, 27, -3),
      ringlet(292, 72, 26, 9, 26, 3),
    ],
    front: [ringlet(122, 122, 16, 7, 23, -1), top(cut.full, { grow: 5 })],
  },
  'Curly puffs': {
    back: [curls(84, 92, 62, 74, 11), curls(332, 78, 54, 68, 5)],
    front: [
      top(
        [
          [299, 112, 20, 0.1],
          [286, 80, 44, 0.26],
          [150, 88, 14, -0.2],
          [122, 134],
        ],
        { grow: 0, shineOn: 0.6, curve: 0.04, w: 1.4 },
      ),
      braid(
        [
          [126, 128],
          [136, 96],
          [156, 66],
          [196, 46],
          [240, 42],
          [274, 58],
          [293, 94],
        ],
        11,
      ),
    ],
    ties: [
      [112, 62],
      [298, 40],
    ],
  },
  'Soft layers': {
    back: back(
      [
        [112, 60],
        [90, 120],
        [78, 176],
      ],
      [
        [52, 218],
        [84, 236],
        [110, 262],
        [148, 262],
        [192, 256],
        [240, 256],
        [278, 256],
        [306, 236],
        [342, 214],
      ],
      [
        [324, 168],
        [312, 106],
        [294, 46],
      ],
      { deep: 30, bend: -0.14, wave: 0.1 },
    ),
    front: [
      tress(
        [
          [114, 94],
          [102, 138],
          [96, 176],
          [80, 212],
        ],
        15,
      ),
      top(cut.messy, { grow: 6 }),
    ],
  },
  Messy: {
    back: nape,
    front: top(cut.messy, {
      crest: [
        [112, 138],
        ...crest(
          [
            [74, 122, 28],
            [66, 76, 32],
            [82, 20, 32],
            [122, -26, 36],
            [184, -52, 36],
            [250, -44, 32, 0.08],
            [300, -8, 30, -0.12],
            [328, 52, 28, -0.12],
          ],
          { bend: 0.16 },
        ),
        [306, 104],
      ],
    }),
  },
  'Middle part': {
    back: nape,
    front: top(
      [
        [306, 158, 44, 0.1],
        [290, 116, 78, 0.3],
        [152, 124, 28, -0.32],
        [132, 146, 28, -0.2],
        [108, 178],
      ],
      { grow: 9, low: 14, curve: -0.14 },
    ),
  },
  'Soft fringe': { back: nape, front: top(cut.full, { grow: 9, shineOn: 1.25 }) },
  'Top knot': {
    back: [nape, bun(208, -32, 28)],
    front: top(
      [
        [299, 114, 26, 0.1],
        [284, 82, 46, 0.26],
        [160, 76, 18, -0.28],
        [142, 104, 18, -0.2],
        [118, 144],
      ],
      { grow: 1, curve: -0.12 },
    ),
  },
  'Swept back': {
    back: nape,
    front: top(
      [
        [300, 118, 22, 0.1],
        [284, 76, 40, 0.2],
        [168, 72, 16, -0.24],
        [144, 104, 18, -0.2],
        [116, 150],
      ],
      {
        crest: [
          [110, 128],
          ...crest(
            [
              [76, 106, 20],
              [66, 60, 24],
              [82, 12, 26],
              [118, -28, 28],
              [170, -52, 26],
              [226, -52, 20],
            ],
            { bend: 0.24 },
          ),
          [274, -14],
          [300, 34],
          [304, 80],
        ],
        root: [150, -30],
        curve: 0.08,
        long: 0.8,
      },
    ),
  },
  'Loose waves': {
    back: back(
      [
        [108, 60],
        [88, 120],
        [84, 164],
      ],
      [
        [78, 206],
        [108, 220],
        [140, 222],
        [186, 214],
        [240, 212],
        [274, 214],
        [304, 202],
        [328, 180],
      ],
      [
        [318, 140],
        [310, 96],
        [294, 46],
      ],
      { deep: 24, bend: -0.2, wave: 0.12 },
    ),
    front: [
      tress(
        [
          [112, 92],
          [98, 124],
          [102, 152],
          [88, 184],
        ],
        15,
      ),
      top(cut.swept, { grow: 10, curve: -0.12 }),
    ],
  },
  'Choppy layers': {
    back: back(
      [
        [108, 60],
        [92, 120],
        [92, 160],
      ],
      [
        [76, 204],
        [104, 214],
        [122, 234],
        [150, 222],
        [186, 226],
        [236, 220],
        [268, 226],
        [294, 206],
        [324, 188],
      ],
      [
        [312, 140],
        [308, 96],
        [294, 46],
      ],
      { deep: 32, bend: 0.06 },
    ),
    front: top(
      [
        [310, 164, 46],
        [294, 118, 34, 0.14],
        [272, 84, 20, 0.14],
        [250, 104, 34, 0.08],
        [226, 94, 24, -0.02],
        [204, 122, 38, -0.08],
        [178, 104, 22, -0.14],
        [156, 128, 32, -0.14],
        [138, 126, 30, -0.18],
        [122, 164, 34, -0.12],
        [92, 176],
      ],
      {
        crest: [
          [92, 146],
          ...crest(
            [
              [68, 124, 30],
              [68, 74, 36],
              [84, 14, 36],
              [138, -40, 38],
              [214, -54, 34, 0.06],
              [276, -34, 34, -0.12],
              [322, 14, 34, -0.12],
              [334, 78, 26, -0.1],
            ],
            { bend: 0.2 },
          ),
          [312, 124],
        ],
      },
    ),
  },
  'Big spikes': {
    back: back(
      [
        [96, 80],
        [84, 130],
      ],
      [
        [52, 186],
        [92, 196],
        [104, 226],
        [140, 212],
        [186, 214],
        [240, 210],
        [280, 218],
        [302, 192],
        [340, 176],
      ],
      [
        [322, 126],
        [306, 70],
      ],
      { deep: 30, bend: 0.04 },
    ),
    front: top(
      [
        [306, 146, 36],
        [290, 108, 28, 0.12],
        [268, 82, 24, 0.12],
        [246, 104, 38, 0.06],
        [216, 88, 24, -0.04],
        [192, 116, 40, -0.08],
        [164, 102, 26, -0.14],
        [142, 130, 32, -0.14],
        [112, 160],
      ],
      {
        crest: [
          [98, 138],
          ...crest(
            [
              [44, 134, 48],
              [22, 74, 54, 0.16],
              [46, 26, 40],
              [54, -34, 62, 0.16],
              [112, -52, 44],
              [146, -96, 66, 0.12],
              [196, -70, 40, 0.02],
              [246, -100, 64, -0.08],
              [284, -52, 44, -0.08],
              [340, -46, 60, -0.12],
              [350, 14, 42, -0.1],
              [384, 60, 54, -0.12],
              [346, 104, 34, -0.1],
            ],
            { bend: 0.12 },
          ),
          [312, 116],
        ],
        long: 0.5,
      },
    ),
  },
  'Short and soft': {
    back: nape,
    front: top(
      [
        [300, 122, 26],
        [286, 90, 16, 0.12],
        [264, 78, 16, 0.1],
        [240, 86, 18, 0.04],
        [214, 86, 18, -0.04],
        [188, 96, 18, -0.1],
        [164, 100, 18, -0.12],
        [146, 118, 24, -0.14],
        [114, 150],
      ],
      {
        crest: [
          [112, 130],
          ...crest(
            [
              [84, 116, 22],
              [82, 62, 24],
              [106, 8, 26],
              [160, -30, 26],
              [226, -36, 24, 0.04],
              [282, -14, 24, -0.12],
              [314, 34, 22, -0.12],
              [318, 82, 16, -0.1],
            ],
            { bend: 0.14 },
          ),
          [302, 100],
        ],
      },
    ),
  },
};

export const stylesOf = {
  girl: [
    'Long waves',
    'Wavy bob',
    'Bun and curls',
    'Top bun',
    'Half up',
    'Space buns',
    'Bob and bun',
    'Tucked back',
    'Long and straight',
    'Long pigtails',
    'Curly puffs',
    'Flowing',
    'Ringlets',
    'Soft layers',
  ],
  boy: [
    'Messy',
    'Middle part',
    'Soft fringe',
    'Top knot',
    'Swept back',
    'Loose waves',
    'Choppy layers',
    'Big spikes',
    'Short and soft',
  ],
};
/** How far the boy's head is from the girl's. */
export const headAt = { girl: [0, 0], boy: [-29, 59] };
