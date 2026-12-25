// Each kid's head: face, ear, eyes and brows, in the kid's own pixels.
import { cast, inside, ink, raw, shape, stroke } from './pen.mjs';

export const heads = {
  girl: {
    neck: [207.5, 205],
    scale: 1,
    face: [
      [283, 78],
      [289, 112],
      [285, 142],
      [270, 166],
      [243, 183],
      [209, 190],
      [175, 187],
      [150, 176],
      [138, 158],
      [130, 120],
      [140, 60],
      [200, 20],
      [262, 40],
    ],
    ear: [
      [146, 146],
      [134, 138],
      [120, 139],
      [112, 150],
      [114, 166],
      [126, 176],
      [142, 178],
      [152, 170],
    ],
    eyes: [
      { at: [181, 136], r: [29, 26], iris: [189, 137, 17, 22], turn: -8, near: true },
      { at: [262, 119], r: [18, 25], iris: [265, 120, 12, 21], turn: -6 },
    ],
    brows: [
      [
        [156, 100],
        [170, 92],
        [189, 91],
      ],
      [
        [240, 84],
        [250, 76],
        [264, 78],
      ],
    ],
    nose: [241, 146],
    blush: [
      [163, 163, 15, 10],
      [273, 150, 11, 9],
    ],
    lash: true,
  },
  boy: {
    neck: [174, 262],
    scale: 1.27,
    face: [
      [254, 140],
      [261, 172],
      [260, 200],
      [249, 224],
      [226, 241],
      [190, 248],
      [154, 247],
      [124, 240],
      [108, 222],
      [98, 180],
      [108, 110],
      [170, 72],
      [230, 88],
    ],
    ear: [
      [112, 204],
      [98, 194],
      [82, 196],
      [73, 208],
      [76, 226],
      [90, 237],
      [106, 239],
      [118, 230],
    ],
    eyes: [
      { at: [151, 193], r: [27, 25], iris: [159, 194, 17, 21.5], turn: -4, near: true },
      { at: [234, 183], r: [17.5, 23.5], iris: [236, 184, 12, 20], turn: -3 },
    ],
    brows: [
      [
        [124, 154],
        [142, 145],
        [168, 147],
      ],
      [
        [217, 145],
        [229, 136],
        [246, 139],
      ],
    ],
    nose: [211, 205],
    blush: [
      [140, 222, 16, 9],
      [249, 212, 11, 9],
    ],
  },
};

export const face = (k) => {
  const h = heads[k];
  const [ex, ey] = h.ear[2];
  return [
    shape(h.face, { role: 'skin', size: 9, shade: 0.75 }),
    shape(h.ear, { role: 'skin', size: 4 }),
    // The ear joins the cheek, so its line opens there.
    shape(
      [
        [ex + 18, ey + 5],
        [ex + 36, ey + 2],
        [ex + 40, ey + 34],
        [ex + 27, ey + 34],
        [ex + 24, ey + 20],
      ],
      { role: 'skin', line: 0, shade: 0, light: 0 },
    ),
    inside(h.ear, [
      cast(
        [
          [ex + 1, ey + 9],
          [ex + 9, ey + 5],
          [ex + 17, ey + 11],
          [ex + 18, ey + 24],
          [ex + 9, ey + 27],
          [ex + 7, ey + 18],
        ],
        { color: '#B24A4A', opacity: 0.3, blur: 1 },
      ),
    ]),
    stroke(
      [
        [ex + 1, ey + 12],
        [ex + 6, ey + 7],
        [ex + 14, ey + 9],
        [ex + 18, ey + 16],
      ],
      1.3,
    ),
    stroke(
      [
        [ex + 9, ey + 15],
        [ex + 14, ey + 18],
        [ex + 12, ey + 24],
      ],
      1.2,
    ),
  ];
};

const rad = (d) => (d * Math.PI) / 180;
/** The white of an eye: flatter below, lifted at the outer corner. */
function white({ at: [x, y], r: [w, h], turn, near }) {
  const c = Math.cos(rad(turn));
  const s = Math.sin(rad(turn));
  const flat = near
    ? [
        [-1, 0.12],
        [-0.86, -0.34],
        [-0.46, -0.84],
        [0.1, -1],
        [0.62, -0.8],
        [0.95, -0.26],
        [0.97, 0.3],
        [0.7, 0.8],
        [0.2, 0.98],
        [-0.36, 0.86],
        [-0.8, 0.5],
      ]
    : [
        [-0.98, 0.1],
        [-0.86, -0.45],
        [-0.4, -0.93],
        [0.2, -1],
        [0.76, -0.68],
        [1, -0.06],
        [0.9, 0.52],
        [0.45, 0.95],
        [-0.15, 0.95],
        [-0.72, 0.62],
      ];
  return flat.map(([a, b]) => [x + a * w * c - b * h * s, y + a * w * s + b * h * c]);
}

/** Eyes and brows; the iris is a colour the child picks. */
export function features(k) {
  const h = heads[k];
  return [
    ...h.eyes.map((e) => {
      const w = white(e);
      const [ix, iy, rx, ry] = e.iris;
      const id = `iris${k}${ix}`;
      const oval = (cx, cy, a, b, turn = e.turn) => {
        const pts = Array.from({ length: 12 }, (_, i) => {
          const t = (i / 12) * Math.PI * 2;
          const [px, py] = [Math.cos(t) * a, Math.sin(t) * b];
          return [
            cx + px * Math.cos(rad(turn)) - py * Math.sin(rad(turn)),
            cy + px * Math.sin(rad(turn)) + py * Math.cos(rad(turn)),
          ];
        });
        return pts;
      };
      const top = e.near ? w.slice(0, 7) : w.slice(0, 7);
      return [
        shape(w, { fill: '#FFFBF4', line: 0, shade: 0, light: 0 }),
        inside(w, [
          shape(oval(ix, iy, rx, ry), { role: 'iris', line: 0, shade: 0, light: 0 }),
          raw(`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170B1C" stop-opacity=".74"/><stop offset=".5" stop-color="#170B1C" stop-opacity=".22"/><stop offset="1" stop-color="#FFD28A" stop-opacity=".3"/></linearGradient></defs>
            <ellipse cx="${ix}" cy="${iy}" rx="${rx}" ry="${ry}" transform="rotate(${e.turn} ${ix} ${iy})" fill="url(#${id})" stroke="#1B0E1C" stroke-width="1.8"/>
            <ellipse cx="${ix}" cy="${iy - 1}" rx="${rx * 0.46}" ry="${ry * 0.46}" fill="#150A18" opacity=".9"/>
            <ellipse cx="${ix}" cy="${iy + ry * 0.62}" rx="${rx * 0.55}" ry="${ry * 0.2}" fill="#FFF1D8" opacity=".24"/>`),
          // The lid's shadow over the eye.
          cast(
            [
              ...top.map(([x, y]) => [x, y - 2]),
              ...[...top].reverse().map(([x, y]) => [x, y + 5.5]),
            ],
            { opacity: 0.3, blur: 1 },
          ),
          raw(
            `<ellipse cx="${ix + rx * 0.34}" cy="${iy - ry * 0.42}" rx="${rx * 0.27}" ry="${ry * 0.24}" fill="#fff"/><circle cx="${ix - rx * 0.42}" cy="${iy + ry * 0.4}" r="${rx * 0.13}" fill="#fff" opacity=".9"/>`,
          ),
        ]),
        stroke(e.near ? w.slice(0, 7) : [...w.slice(0, 7)], 4.6, { from: 0.4, to: 0.2 }),
        stroke([...w.slice(6), w[0]].slice(1), 1.1, { from: 0, to: 0.1, opacity: 0.7 }),
        h.lash || e.near
          ? e.near
            ? [
                stroke(
                  [
                    [w[1][0] + 1, w[1][1] + 1],
                    [w[0][0] - 3, w[0][1] - 2],
                    [w[0][0] - (h.lash ? 8 : 5), w[0][1] - (h.lash ? 5 : 1)],
                  ],
                  2.6,
                  { from: 0.9, to: 0 },
                ),
              ]
            : [
                stroke(
                  [
                    [w[4][0], w[4][1]],
                    [w[4][0] + 4, w[4][1] - 3],
                    [w[4][0] + 6, w[4][1] - 7],
                  ],
                  2.2,
                  { from: 0.9, to: 0 },
                ),
              ]
          : null,
      ];
    }),
    ...h.brows.map((b, i) =>
      stroke(b, k === 'boy' ? 6.4 : 5, {
        from: i ? 0.55 : 0.2,
        to: i ? 0.2 : 0.55,
        color: '#33202A',
        opacity: 0.94,
      }),
    ),
    stroke(
      [
        [h.nose[0] - 3, h.nose[1] + 1.4],
        [h.nose[0] + 1, h.nose[1] + 2.4],
        [h.nose[0] + 4, h.nose[1] - 0.6],
      ],
      2.4,
      { color: '#B9503F' },
    ),
  ];
}

export const blush = (k) =>
  inside(
    heads[k].face,
    heads[k].blush.map(([x, y, w, h]) =>
      raw(
        `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#F0645C" opacity=".42" filter="url(#b4)"/><path d="M${x - 5} ${y + 2}l2.4 -4M${x} ${y + 2}l2.4 -4M${x + 5} ${y + 2}l2.4 -4" stroke="#D9524E" stroke-width="1.1" stroke-linecap="round" opacity=".5"/>`,
      ),
    ),
  );

/** Closed eyes for a blink: skin over the eyes, and the lashes resting on the cheek. */
export const lids = (k) =>
  heads[k].eyes.map((e) =>
    shape(white({ ...e, r: [e.r[0] + 3, e.r[1] + 3] }), { role: 'skin', line: 0 }),
  );
export const lashes = (k) =>
  heads[k].eyes.map(({ at: [x, y], r: [w, h], turn }) =>
    stroke(
      [
        [x - w * 0.95, y + h * 0.3 - Math.sin(rad(turn)) * w],
        [x, y + h * 0.66],
        [x + w * 0.95, y + h * 0.3 + Math.sin(rad(turn)) * w],
      ],
      3.4,
      { from: 0.4, to: 0.4, color: ink },
    ),
  );

/** A soft light in the irises, white: the app gives it the eyes' colour. */
export const glowing = (k) =>
  heads[k].eyes.map(({ iris: [x, y, rx, ry], turn }) =>
    raw(
      `<g transform="rotate(${turn} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${rx * 1.25}" ry="${ry * 1.2}" fill="#fff" opacity=".55" filter="url(#b8)"/><ellipse cx="${x}" cy="${y}" rx="${rx * 0.86}" ry="${ry * 0.88}" fill="none" stroke="#fff" stroke-width="3.2" opacity=".9" filter="url(#b2)"/><ellipse cx="${x}" cy="${y + ry * 0.4}" rx="${rx * 0.5}" ry="${ry * 0.3}" fill="#fff" opacity=".7" filter="url(#b3)"/></g>`,
    ),
  );

const lip = '#8E3034';
/** An open mouth: `teeth` and `tongue` show inside it. */
const open = (points, inner) => [
  shape(points, { fill: '#7C2533', line: 0, shade: 0, light: 0 }),
  inside(points, inner),
  shape(points, { fill: 'none', line: 2, shade: 0, light: 0 }),
];
const flat = (points, fill) => shape(points, { fill, line: 0, shade: 0, light: 0 });
const tongue = (x, y, w, h) =>
  raw(
    `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#F0868C" transform="rotate(-10 ${x} ${y})"/>`,
  );
const grin = [
  [226, 159, 1],
  [241, 160.5],
  [257, 153, 1],
  [255, 165],
  [244, 172.5],
  [232, 169.5],
];
/** Smiles, on the girl's face; the boy's is `headAt` away. */
export const smiles = {
  Sweet: stroke(
    [
      [229, 162],
      [238, 167.5],
      [248, 163.5],
      [254, 157],
    ],
    2.8,
    { from: 0.4, to: 0.3, color: lip },
  ),
  Happy: open(
    [
      [230, 160, 1],
      [241, 161.5],
      [254, 155.5, 1],
      [252, 164],
      [243, 169.5],
      [234, 167],
    ],
    [tongue(243, 169, 7, 4.4)],
  ),
  'Big grin': open(grin, [
    flat(
      [
        [224, 156],
        [258, 150],
        [258, 157.4],
        [241, 164.4],
        [225, 163.4],
      ],
      '#FFFBF4',
    ),
    tongue(244, 172, 8, 4.4),
  ]),
  Cheeky: [
    stroke(
      [
        [227, 164],
        [237, 168],
        [248, 163],
        [256, 153],
      ],
      2.8,
      { from: 0.4, to: 0.5, color: lip },
    ),
    stroke(
      [
        [253, 152],
        [256.6, 152.4],
        [259, 154.6],
      ],
      2,
      { from: 0.3, to: 0.3, color: lip },
    ),
    shape(
      [
        [240, 167],
        [249, 162.6, 1],
        [251, 169],
        [247, 173.4],
        [242, 172.4],
      ],
      { fill: '#F0868C', size: 2, line: 1.6 },
    ),
  ],
  Surprised: open(
    [
      [238, 160],
      [242, 156.6],
      [246.4, 158.8],
      [247.4, 164.6],
      [243.4, 169.4],
      [239, 167.4],
    ],
    [tongue(243, 169, 4.4, 3)],
  ),
  Shy: stroke(
    [
      [234, 163],
      [239, 165.6],
      [244, 163.4],
      [247.6, 159.6],
    ],
    2.8,
    { from: 0.5, to: 0.4, color: lip },
  ),
  Amazed: open(
    [
      [230, 157, 1],
      [242, 156.6],
      [254, 152, 1],
      [254, 164],
      [245, 174.6],
      [235, 171.6],
    ],
    [
      flat(
        [
          [228, 153],
          [256, 148],
          [256, 154.6],
          [242, 159.6],
          [229, 160],
        ],
        '#FFFBF4',
      ),
      tongue(245, 173.6, 7.6, 5),
    ],
  ),
  'Big and toothy': open(grin, [
    flat(
      [
        [222, 150],
        [260, 146],
        [260, 176],
        [224, 178],
      ],
      '#FFFBF4',
    ),
    stroke(
      [
        [226, 165.6],
        [241, 167.8],
        [257, 160],
      ],
      1.2,
      { from: 0.9, to: 0.9, opacity: 0.55 },
    ),
    ...[233.4, 240.6, 247.6].map((x) =>
      stroke(
        [
          [x, 156],
          [x + 0.6, 174],
        ],
        0.8,
        { from: 1, to: 1, opacity: 0.35 },
      ),
    ),
  ]),
  Brave: [
    stroke(
      [
        [230, 165],
        [239, 166.4],
        [248, 162.6],
        [255.4, 154.6],
      ],
      3.2,
      { from: 0.6, to: 0.4, color: lip },
    ),
    stroke(
      [
        [236, 172],
        [241, 172.8],
        [246, 171],
      ],
      1.4,
      { from: 0.2, to: 0.2, color: '#B9503F', opacity: 0.6 },
    ),
  ],
};
