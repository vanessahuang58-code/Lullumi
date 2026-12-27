// Hairstyles, drawn once on the page-4 head and moved, turned or flipped to fit the head on every page.
// Each style is a list of shapes: back (behind the head), front (over the forehead) and
// top (braids, locs and coils over that, with finer lines).
export function stickers() {
  const FACE = [450, 430];
  // a run of round curls through the points; out=true bulges away from the centre
  const curls = (p, amp, out, c = FACE) =>
    p
      .slice(1)
      .map((b, i) => {
        const a = p[i],
          m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
          d = [m[0] - c[0], m[1] - c[1]],
          l = Math.hypot(...d) || 1,
          k = ((out ? 1 : -1) * amp * 2) / l;
        return `Q${(m[0] + d[0] * k).toFixed(1)},${(m[1] + d[1] * k).toFixed(1)} ${b}`;
      })
      .join('');
  const ring = (x, y, rx, ry, n, amp, from = 0, to = Math.PI * 2) => {
    const p = [...Array(n + 1)].map((_, i) => {
      const t = from + ((to - from) * i) / n;
      return [+(x + rx * Math.cos(t)).toFixed(1), +(y + ry * Math.sin(t)).toFixed(1)];
    });
    return { p, d: curls(p, amp, true, [x, y]) };
  };
  const LINE = [
    [590, 424],
    [588, 398],
    [587, 374],
    [585, 350],
    [570, 335],
    [555, 320],
    [525, 307],
    [498, 303],
    [474, 290],
    [448, 302],
    [420, 310],
    [392, 322],
    [373, 343],
    [352, 355],
    [340, 378],
    [335, 405],
    [325, 434],
  ];
  const hairline = curls(LINE, 8, false);
  const CAP =
    'M282,430C246,392 234,330 260,280C284,225 340,202 400,205C430,194 490,198 525,217C582,235 620,290 618,350C618,380 616,402 611,422Q601,431 590,424';
  const curlTop = ring(436, 372, 188, 170, 14, 14, Math.PI * 1.0, Math.PI * 2.03);
  const curly =
    'M284,432Q250,425 256,398Q236,392 ' +
    curlTop.p[0] +
    curlTop.d +
    'Q632,392 618,404Q622,428 590,424' +
    hairline +
    'Z';
  const puff = (x, y) => {
    const r = ring(x, y, 80, 78, 11, 13);
    return `M${r.p[0]}${r.d}Z`;
  };
  const afro = ring(440, 318, 226, 212, 20, 15);
  const braid = (s) =>
    [0, 1, 2, 3, 4].map((i) => {
      const x = s < 0 ? 266 - i * 7 : 618 + i * 7,
        y = 452 + i * 46,
        w = 36 - i * 2;
      return `M${x - w},${y}C${x - w},${y - 34} ${x + w},${y - 34} ${x + w},${y}C${x + w},${y + 30} ${x - w},${y + 30} ${x - w},${y}Z`;
    });
  const tail = (s) => {
    const x = s < 0 ? 236 : 648;
    return `M${x - 14},676C${x - 30},705 ${x - 22},730 ${x - 4},742C${x + 18},732 ${x + 28},705 ${x + 14},676Z`;
  };
  const S = {
    puffs: {
      back: [puff(247, 246), puff(600, 226)],
      front: [CAP + hairline + 'Z'],
      lines: ['M474,290Q480,250 452,212'],
      beads: [
        [308, 250, '#fbee9a'],
        [287, 277, '#f9b4d3'],
        [568, 232, '#b5dbf7'],
        [592, 257, '#f9b4d3'],
      ],
      shine: ['M614,184Q640,195 648,222', 'M338,272l10,-7', 'M530,268l8,3'],
    },
    curls: {
      back: [],
      front: [curly],
      lines: [
        'M330,262q18,-22 40,-14',
        'M420,236q20,-18 42,-6',
        'M520,250q22,-6 34,12',
        'M290,330q4,-20 20,-26',
        'M400,275q14,-12 30,-6',
        'M560,300q14,2 20,16',
      ],
      shine: ['M345,240l14,-9', 'M500,226l14,5'],
    },
    short: {
      back: [],
      front: [
        'M282,430C246,392 234,330 260,280C286,222 345,196 420,199C428,184 452,174 476,180C466,188 466,194 472,199C552,204 622,268 618,350C617,380 616,402 611,422Q600,431 590,424L588,378C586,354 586,334 576,322Q562,343 538,352Q548,332 545,316Q512,348 468,356Q482,336 482,320Q442,352 390,362Q404,342 402,328Q364,350 346,385Q338,410 325,434Z',
      ],
      lines: ['M430,214Q500,226 545,300', 'M400,216Q440,250 482,320', 'M350,232Q380,270 402,328'],
      shine: ['M300,280Q316,250 346,234'],
    },
    bob: {
      back: [
        'M250,330C222,420 226,500 246,548C290,566 320,556 345,545L545,540C570,556 610,558 634,545C656,500 658,420 638,330C620,205 268,205 250,330Z',
      ],
      front: [
        'M249,330C254,248 335,195 440,197C552,195 632,248 637,335C644,420 644,485 634,532C622,541 610,538 597,530C599,470 595,420 586,372Q568,365 545,366L541,342L530,369Q490,374 452,372L446,345L436,372Q390,374 352,368C344,420 334,480 322,536C300,549 264,549 246,536C234,470 238,400 249,330Z',
      ],
      lines: ['M262,470Q262,410 276,360', 'M622,470Q624,410 614,365'],
      shine: ['M305,268Q330,236 370,224'],
    },
    long: {
      back: [
        'M253,320C212,420 240,480 212,560C196,625 212,690 246,722C300,742 335,712 350,690L556,690C585,718 636,730 664,696C688,640 662,590 656,540C644,480 668,420 634,320C620,200 265,200 253,320Z',
      ],
      front: [
        'M462,200Q478,245 470,290C430,320 372,335 346,388C330,430 336,482 316,545C298,558 268,556 252,541C234,482 234,390 247,330C257,250 340,192 430,197C445,195 455,196 462,200Z',
        'M462,200Q478,245 470,290C512,312 572,320 586,374C594,414 596,482 608,540C626,550 642,545 650,535C662,470 652,390 637,320C615,238 540,190 462,200Z',
      ],
      lines: [
        'M270,500Q262,420 286,350',
        'M632,490Q636,420 620,350',
        'M232,640Q222,600 240,560',
        'M648,650Q660,610 646,570',
      ],
      shine: ['M300,280Q320,245 360,228', 'M560,250Q590,270 604,300'],
    },
    big: {
      back: [`M${afro.p[0]}${afro.d}Z`],
      front: [CAP + hairline + 'Z'],
      open: true,
      lines: [
        'M300,190q20,-24 46,-14',
        'M420,150q24,-16 46,-2',
        'M540,186q26,-6 38,16',
        'M256,290q2,-24 22,-32',
        'M620,280q16,10 12,32',
        'M370,240q18,-18 40,-8',
        'M500,250q22,-8 38,8',
        'M250,400q-8,-18 4,-34',
        'M636,390q10,-14 4,-32',
      ],
      shine: ['M330,160Q350,142 378,136', 'M560,150l16,10'],
    },
    braids: {
      back: [...braid(-1), tail(-1), ...braid(1), tail(1)],
      front: [
        'M462,200Q478,245 470,290C430,320 372,335 346,388Q336,412 325,434L282,430C246,392 234,330 260,280C284,225 340,200 420,198C440,195 455,196 462,200Z',
        'M462,200Q478,245 470,290C512,312 572,320 586,374Q590,395 590,424Q601,431 611,422C616,400 618,380 618,350C620,290 582,235 525,214C500,203 480,198 462,200Z',
      ],
      ties: [
        [236, 672, '#f9b4d3'],
        [648, 672, '#f9b4d3'],
      ],
      lines: ['M288,400Q290,330 360,280', 'M604,390Q600,320 550,270'],
      shine: ['M300,280Q320,245 360,228'],
    },
  };
  const mirror = (d) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => `${882 - x},${y}`);
  const DOWN =
    '586,372Q568,365 545,366L541,342L530,369Q490,374 452,372L446,345L436,372Q390,374 352,368';
  const parted = S.braids.front,
    partedLines = { lines: S.braids.lines, shine: S.braids.shine };
  const knot = (x, y, r) =>
    `M${x - r},${y}C${x - r},${y - r * 1.25} ${x + r},${y - r * 1.25} ${x + r},${y}C${x + r},${y + r * 1.2} ${x - r},${y + r * 1.2} ${x - r},${y}Z`;
  const NAPE =
    'M262,330C236,400 238,455 254,486Q276,482 300,470L590,470Q612,484 634,480C652,440 650,390 632,330C610,220 285,220 262,330Z';
  const TAIL =
    'M285,248C205,205 138,285 148,385C152,455 136,510 108,556C172,560 222,520 236,455C250,390 262,340 285,248Z';
  // spikes that sweep: one side of each bulges, the other curves in
  const sweep = (from, steps) =>
    `M${from}` +
    steps
      .map(([tx, ty, vx, vy, bend = 0.16], i) => {
        const [px, py] = i ? steps[i - 1].slice(2, 4) : from;
        const q = (ax, ay, bx, by, k) =>
          `Q${((ax + bx) / 2 + (by - ay) * k).toFixed(1)},${((ay + by) / 2 - (bx - ax) * k).toFixed(1)} ${bx},${by}`;
        return q(px, py, tx, ty, bend) + q(tx, ty, vx, vy, bend > 0 ? -0.06 : 0.06);
      })
      .join('');
  Object.assign(S, {
    tucked: { back: S.bob.back, front: parted, ...partedLines },
    middle: { back: [NAPE], front: parted, ...partedLines },
    bunBob: {
      back: [S.bob.back[0], knot(446, 170, 72)],
      front: parted,
      lines: [...partedLines.lines, 'M408,170Q440,120 486,146'],
      shine: partedLines.shine,
    },
    halfUp: {
      back: [S.long.back[0], knot(446, 166, 66)],
      front: S.long.front,
      lines: [...S.long.lines, 'M412,166Q440,120 482,144'],
      shine: S.long.shine,
    },
    buns: {
      back: [knot(300, 200, 64), knot(586, 190, 64)],
      front: parted,
      lines: [...partedLines.lines, 'M268,198Q296,156 334,178', 'M556,186Q584,146 620,168'],
      shine: partedLines.shine,
    },
    pigtails: {
      back: [TAIL, mirror(TAIL)],
      front: parted,
      lines: [
        ...partedLines.lines,
        'M246,270C188,300 186,400 168,500',
        'M636,270C694,300 696,400 714,500',
      ],
      shine: partedLines.shine,
      ties: [
        [268, 256, '#fbee9a'],
        [614, 256, '#fbee9a'],
      ],
    },
    bangs: {
      back: S.long.back,
      front: [
        'M249,330C254,248 335,195 440,197C552,195 632,248 637,335C650,420 655,490 650,535C636,548 622,550 608,540C599,470 595,420 ' +
          DOWN +
          'C340,430 336,482 316,545C298,558 268,556 252,541C234,482 234,400 249,330Z',
      ],
      lines: ['M268,500Q262,410 276,345', 'M632,490Q634,410 616,350'],
      shine: S.bob.shine,
    },
    fringe: {
      back: [NAPE],
      front: [CAP + 'L' + DOWN + 'Q338,395 325,434Z'],
      lines: ['M440,205Q400,240 392,300', 'M470,206Q500,250 498,300'],
      shine: S.bob.shine,
    },
    swept: {
      back: [],
      front: [
        'M282,430C246,392 236,330 246,280C240,208 318,142 420,152C520,128 616,176 628,250C640,300 620,380 611,422Q601,431 590,424L587,372Q584,334 560,314C500,334 420,298 350,336Q336,372 325,434Z',
      ],
      lines: [
        'M360,318C330,270 350,210 420,180',
        'M430,312C420,260 450,206 520,184',
        'M506,322C510,280 540,236 592,226',
      ],
      shine: ['M300,250Q312,212 344,190'],
    },
    buzz: {
      back: [],
      front: [
        'M284,430C254,392 246,330 268,284C296,232 350,204 410,201C450,197 490,199 516,208C570,226 606,280 608,350C609,380 607,402 603,422Q596,428 590,424L586,378Q584,346 566,330Q520,302 470,300Q400,300 362,332Q338,354 334,390L325,434Z',
      ],
      lines: [
        'M330,250l8,-5',
        'M372,226l9,-3',
        'M420,216l9,-1',
        'M470,216l9,1',
        'M520,230l8,4',
        'M560,258l6,7',
        'M300,290l5,-7',
        'M352,276l8,-5',
        'M400,256l9,-2',
        'M450,252l9,0',
        'M500,260l8,3',
        'M546,288l7,5',
        'M284,340l3,-8',
        'M588,310l4,7',
      ],
      shine: ['M318,262Q336,242 362,230'],
    },
    spikes: {
      back: [
        sweep(
          [300, 470],
          [
            [196, 560, 276, 430, -0.12],
            [150, 470, 262, 370, -0.14],
          ],
        ) + 'L600,400L600,470Z',
        sweep(
          [600, 300],
          [
            [748, 372, 622, 390, 0.14],
            [700, 470, 600, 470, 0.12],
          ],
        ) + 'L500,300Z',
      ],
      front: [
        sweep(
          [282, 430],
          [
            [158, 356, 254, 330, 0.14],
            [172, 204, 290, 232, 0.12],
            [292, 62, 396, 192, 0.14],
            [486, 40, 520, 190, 0.16],
            [668, 92, 612, 262, 0.16],
            [742, 232, 622, 352, 0.16],
          ],
        ) +
          'Q620,400 611,422Q601,431 590,424' +
          sweep(
            [590, 424],
            [
              [574, 356, 572, 330, 0.04],
              [548, 404, 524, 312, 0.1],
              [494, 372, 462, 306, 0.1],
              [430, 404, 398, 312, 0.1],
              [366, 420, 346, 346, 0.1],
              [326, 470, 300, 420, 0.06],
            ],
          ).slice('M590,424'.length) +
          'Z',
      ],
      lines: [
        'M300,232Q330,250 350,290',
        'M420,192Q428,226 424,262',
        'M520,190Q506,220 506,256',
        'M612,262Q584,268 566,290',
        'M254,330Q282,336 300,360',
      ],
      shine: ['M306,110Q318,150 346,178', 'M484,84Q470,124 456,152', 'M640,124Q612,150 596,182'],
    },
  });

  // Braids, locs and loose tails follow a curve: start, bend, end.
  const along = ([a, b, c], n) => {
    const at = (t, k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k];
    const fine = [...Array(81)].map((_, i) => [at(i / 80, 0), at(i / 80, 1)]);
    const walked = [0];
    for (let i = 1; i < 81; i++)
      walked.push(
        walked[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]),
      );
    // evenly spaced, however the curve bends
    return [...Array(n)].map((_, i) => {
      const t = i / (n - 1);
      const u =
        Math.max(
          0,
          walked.findIndex((w) => w >= t * walked[80] - 1e-6),
        ) / 80;
      const dx = 2 * (1 - u) * (b[0] - a[0]) + 2 * u * (c[0] - b[0]);
      const dy = 2 * (1 - u) * (b[1] - a[1]) + 2 * u * (c[1] - b[1]);
      return { x: at(u, 0), y: at(u, 1), turn: Math.atan2(dy, dx), t };
    });
  };
  const fix = (v) => +v.toFixed(1);
  /** One strand with round ends, `w` wide at the start and `w2` at the end. */
  const strand = (curve, w, w2 = w) => {
    const side = (k) =>
      along(curve, 9).map(({ x, y, turn, t }) => {
        const r = ((w + (w2 - w) * t) / 2) * k;
        return `${fix(x + Math.cos(turn + Math.PI / 2) * r)},${fix(y + Math.sin(turn + Math.PI / 2) * r)}`;
      });
    const near = side(1);
    const far = side(-1).reverse();
    return `M${near.join('L')}A${w2 / 2},${w2 / 2} 0 0 0 ${far[0]}L${far.slice(1).join('L')}A${w / 2},${w / 2} 0 0 0 ${near[0]}Z`;
  };
  /** The little slanted lines that make a strand a loc. */
  const twisted = (curve, w, n) =>
    along(curve, n + 2)
      .slice(1, -1)
      .map(({ x, y, turn }) => {
        const a = turn + 1.1,
          r = w * 0.4;
        return `M${fix(x - Math.cos(a) * r)},${fix(y - Math.sin(a) * r)}L${fix(x + Math.cos(a) * r)},${fix(y + Math.sin(a) * r)}`;
      });
  /** A plait: leaves that cross over each other, two at each step. */
  const plait = (curve, w, n, w2 = w * 0.7) =>
    along(curve, n).flatMap(({ x, y, turn, t }) =>
      [-1, 1].map((k) => {
        const r = (w + (w2 - w) * t) / 2,
          a = turn - k * 0.75,
          px = x + Math.cos(turn + Math.PI / 2) * r * 0.42 * k,
          py = y + Math.sin(turn + Math.PI / 2) * r * 0.42 * k,
          dx = Math.cos(a) * r,
          dy = Math.sin(a) * r,
          bx = -dy * 0.75,
          by = dx * 0.75,
          p = (u, v) => `${fix(px + dx * u + bx * v)},${fix(py + dy * u + by * v)}`;
        return `M${p(-1, 0)}C${p(-0.6, 1.1)} ${p(0.6, 1.1)} ${p(1, 0)}C${p(0.6, -1.1)} ${p(-0.6, -1.1)} ${p(-1, 0)}Z`;
      }),
    );
  /** Where each cornrow starts on the hairline, its bend, and where it meets the edge of the head. */
  const ROWS = [
    [
      [330, 418],
      [292, 380],
      [262, 342],
    ],
    [
      [344, 372],
      [312, 320],
      [282, 272],
    ],
    [
      [384, 326],
      [356, 274],
      [332, 226],
    ],
    [
      [442, 306],
      [426, 252],
      [412, 206],
    ],
    [
      [506, 306],
      [508, 254],
      [506, 212],
    ],
    [
      [560, 328],
      [576, 276],
      [578, 246],
    ],
    [
      [587, 378],
      [606, 340],
      [612, 318],
    ],
  ];
  const rows = ROWS.flatMap((row) => plait(row, 46, 5, 40));
  /** Six braids or locs falling behind the head, three to a side. */
  const fall = (long) => [
    [
      [300, 440],
      [238, 520],
      [252, long],
    ],
    [
      [290, 430],
      [212, 500],
      [204, long - 24],
    ],
    [
      [330, 450],
      [290, 540],
      [306, long + 6],
    ],
    [
      [596, 440],
      [648, 520],
      [634, long],
    ],
    [
      [604, 430],
      [676, 500],
      [682, long - 24],
    ],
    [
      [560, 450],
      [590, 540],
      [580, long + 6],
    ],
  ];
  const ends = (list, color, up = 8) => list.map(([, , [x, y]]) => [x, y - up, color]);
  const scalp = { front: [CAP + hairline + 'Z'], shine: [] };
  const locs = [
    [
      [352, 214],
      [236, 280],
      [250, 470],
    ],
    [
      [330, 236],
      [270, 330],
      [288, 500],
    ],
    [
      [540, 210],
      [660, 290],
      [644, 470],
    ],
    [
      [560, 232],
      [628, 330],
      [608, 500],
    ],
    [
      [412, 200],
      [296, 236],
      [322, 400],
    ],
    [
      [486, 200],
      [604, 236],
      [584, 390],
    ],
  ];
  const backLocs = [
    [
      [270, 330],
      [206, 480],
      [226, 640],
    ],
    [
      [300, 360],
      [256, 520],
      [276, 668],
    ],
    [
      [350, 380],
      [330, 540],
      [330, 640],
    ],
    [
      [620, 330],
      [686, 480],
      [664, 640],
    ],
    [
      [590, 360],
      [638, 520],
      [616, 668],
    ],
    [
      [540, 380],
      [560, 540],
      [562, 640],
    ],
  ];
  const loc = (list, w) => list.map((c) => strand(c, w, w * 0.86));
  const twists = (list, w, n = 6) => list.flatMap((c) => twisted(c, w, n));
  const locTail = [
    [
      [440, 190],
      [330, 40],
      [232, 170],
    ],
    [
      [440, 190],
      [220, 30],
      [136, 260],
    ],
    [
      [440, 190],
      [180, 80],
      [150, 420],
    ],
    [
      [440, 190],
      [220, 90],
      [196, 500],
    ],
    [
      [440, 190],
      [250, 110],
      [240, 420],
    ],
    [
      [440, 190],
      [280, 120],
      [262, 320],
    ],
  ];
  const twistRows = [
    [
      [330, 250],
      [250, 170],
      [214, 310],
    ],
    [
      [350, 226],
      [270, 120],
      [226, 238],
    ],
    [
      [390, 206],
      [330, 80],
      [268, 176],
    ],
    [
      [430, 200],
      [390, 60],
      [330, 134],
    ],
    [
      [470, 200],
      [480, 50],
      [410, 110],
    ],
    [
      [490, 200],
      [520, 60],
      [570, 134],
    ],
    [
      [530, 214],
      [620, 100],
      [644, 210],
    ],
    [
      [560, 240],
      [690, 170],
      [672, 320],
    ],
    [
      [380, 230],
      [310, 260],
      [312, 372],
    ],
    [
      [420, 220],
      [356, 250],
      [366, 352],
    ],
    [
      [450, 216],
      [420, 260],
      [422, 336],
    ],
    [
      [486, 216],
      [484, 270],
      [480, 338],
    ],
    [
      [524, 230],
      [556, 270],
      [540, 348],
    ],
    [
      [560, 250],
      [626, 280],
      [600, 376],
    ],
  ];
  const coil = (x, y, r) =>
    `M${x - r},${y}A${r},${r} 0 1 0 ${x + r},${y}A${r},${r} 0 1 0 ${x - r},${y}Z`;
  const coils = [
    ...[304, 352, 402, 452, 502, 552, 592].map((x, i) => [
      x,
      [262, 226, 206, 200, 208, 230, 268][i],
    ]),
    ...[292, 338, 386, 436, 486, 536, 580, 604].map((x, i) => [
      x,
      [312, 276, 256, 248, 252, 268, 300, 330][i],
    ]),
    ...[356, 404, 452, 500, 546].map((x, i) => [x, [318, 300, 292, 296, 312][i]]),
  ];
  const curl = (x, y, r) => `M${x - r * 0.4},${y}q${r * 0.2},${-r * 0.6} ${r * 0.7},${-r * 0.2}`;
  const FADE = S.buzz.front[0];
  const ponytail =
    'M430,214C400,120 300,70 214,120C130,172 118,300 140,398C150,452 142,500 118,548C190,540 236,480 240,400C246,300 290,236 400,232Z';
  Object.assign(S, {
    locs: {
      ...scalp,
      back: loc(backLocs, 50),
      top: loc(locs, 46),
      backMarks: twists(backLocs, 50),
      marks: twists(locs, 46),
      lines: ['M446,302Q444,250 450,202'],
    },
    locsUp: {
      ...scalp,
      back: loc(locTail, 48),
      backMarks: twists(locTail, 48, 9),
      top: [
        ...rows,
        ...plait(
          [
            [336, 400],
            [300, 450],
            [312, 540],
          ],
          34,
          9,
        ),
      ],
      ties: [[424, 176, '#fbd66f']],
    },
    cornrows: {
      ...scalp,
      back: fall(620).flatMap((c) => plait(c, 44, 9)),
      top: rows,
      ties: ends(fall(620), '#fbd66f'),
    },
    boxBraids: {
      ...scalp,
      front: parted,
      back: fall(720).flatMap((c) => plait(c, 46, 12)),
      ties: ends(fall(720), '#f9b4d3'),
      top: [
        ...plait(
          [
            [462, 214],
            [330, 240],
            [304, 420],
          ],
          34,
          9,
        ),
        ...plait(
          [
            [466, 214],
            [596, 240],
            [612, 410],
          ],
          34,
          9,
        ),
      ],
      lines: S.braids.lines,
      shine: [],
    },
    braidedBun: {
      ...scalp,
      back: [
        knot(434, 160, 74),
        ...plait(
          [
            [366, 176],
            [430, 80],
            [500, 170],
          ],
          40,
          8,
        ),
        ...plait(
          [
            [380, 200],
            [440, 130],
            [494, 200],
          ],
          36,
          6,
        ),
      ],
      top: [
        ...rows,
        ...plait(
          [
            [336, 400],
            [300, 450],
            [312, 540],
          ],
          30,
          8,
        ),
      ],
    },
    braidsUp: {
      ...scalp,
      back: [
        [
          [440, 190],
          [250, 30],
          [150, 330],
        ],
        [
          [440, 190],
          [220, 60],
          [146, 500],
        ],
        [
          [440, 190],
          [250, 80],
          [184, 620],
        ],
        [
          [440, 190],
          [290, 80],
          [226, 560],
        ],
        [
          [440, 190],
          [310, 90],
          [256, 440],
        ],
      ].flatMap((c) => plait(c, 48, 22)),
      top: rows,
      ties: [[424, 176, '#fff3c4']],
    },
    twoBraids: {
      front: [CAP + hairline + 'Z'],
      back: [
        ...plait(
          [
            [300, 450],
            [236, 520],
            [232, 620],
          ],
          60,
          7,
        ),
        ...plait(
          [
            [600, 450],
            [660, 520],
            [656, 620],
          ],
          60,
          7,
        ),
      ],
      top: [
        ...plait(
          [
            [440, 306],
            [330, 270],
            [282, 420],
          ],
          84,
          7,
          62,
        ),
        ...plait(
          [
            [486, 304],
            [588, 262],
            [606, 400],
          ],
          84,
          7,
          62,
        ),
      ],
      ties: [
        [232, 636, '#7ea6e6'],
        [656, 636, '#7ea6e6'],
      ],
      lines: ['M466,300Q462,250 452,202'],
      shine: [],
    },
    twists: {
      front: [FADE],
      back: [],
      top: loc(twistRows, 42),
      marks: twists(twistRows, 42, 5),
      shine: [],
    },
    coils: {
      front: [FADE],
      back: [],
      top: coils.map(([x, y]) => coil(x, y, 34)),
      marks: coils.map(([x, y]) => curl(x, y, 26)),
      shine: [],
    },
    mohawk: {
      front: [FADE],
      back: [],
      top: [
        [330, 190, 44],
        [380, 140, 50],
        [444, 116, 54],
        [512, 134, 50],
        [566, 184, 44],
        [350, 252, 42],
        [404, 206, 50],
        [470, 190, 52],
        [534, 224, 44],
        [404, 288, 38],
        [456, 272, 42],
        [508, 296, 36],
      ].map(([x, y, r]) => coil(x, y, r)),
      marks: [
        [330, 190, 34],
        [380, 140, 38],
        [444, 116, 40],
        [512, 134, 38],
        [566, 184, 34],
        [350, 252, 32],
        [404, 206, 38],
        [470, 190, 38],
        [534, 224, 34],
        [456, 272, 32],
      ].map(([x, y, r]) => curl(x, y, r)),
      shine: [],
    },
    ponytail: {
      back: [ponytail],
      front: S.fringe.front,
      lines: [
        ...S.fringe.lines,
        'M370,180C250,120 170,220 186,350',
        'M360,206C260,180 208,270 214,390',
      ],
      shine: ['M206,176Q232,142 270,136', ...S.bob.shine],
      ties: [[424, 196, '#fff3c4']],
    },
    curlyTails: {
      back: [
        puff(214, 330),
        puff(196, 430),
        puff(222, 520),
        puff(660, 316),
        puff(676, 418),
        puff(650, 508),
      ],
      front: parted,
      lines: partedLines.lines,
      shine: partedLines.shine,
      ties: [
        [268, 272, '#fbee9a'],
        [614, 262, '#fbee9a'],
      ],
    },
    sideBraid: {
      back: [NAPE],
      front: [CAP + 'L' + DOWN + 'Q338,395 325,434Z'],
      top: plait(
        [
          [292, 462],
          [196, 560],
          [250, 730],
        ],
        88,
        8,
        56,
      ),
      ties: [[252, 742, '#fbd66f']],
      lines: S.fringe.lines,
      shine: S.bob.shine,
    },
    topBun: {
      back: [
        (() => {
          const r = ring(446, 132, 96, 84, 9, 16);
          return `M${r.p[0]}${r.d}Z`;
        })(),
      ],
      front: S.fringe.front,
      top: [
        strand(
          [
            [306, 420],
            [270, 480],
            [296, 560],
          ],
          20,
          8,
        ),
        strand(
          [
            [600, 410],
            [634, 470],
            [612, 548],
          ],
          20,
          8,
        ),
      ],
      lines: [...S.fringe.lines, 'M392,138Q440,80 498,118', 'M410,168Q452,180 484,142'],
      shine: S.bob.shine,
    },
    roseBuns: {
      back: [
        'M296,226C200,250 170,360 206,470C232,560 150,620 176,712C200,770 270,752 262,700C330,600 280,480 300,380Z',
        'M588,216C690,240 716,350 684,460C660,552 742,612 716,704C692,762 622,744 630,692C566,592 612,470 590,370Z',
        knot(296, 196, 66),
        knot(588, 186, 66),
      ],
      front: S.fringe.front,
      lines: [
        ...S.fringe.lines,
        'M262,196Q296,150 328,190Q312,222 286,206',
        'M554,186Q588,140 620,180Q604,212 578,196',
        'M226,420Q256,520 214,640',
        'M664,410Q634,510 676,630',
      ],
      shine: S.bob.shine,
    },
    crownBraid: {
      back: S.long.back,
      front: parted,
      top: plait(
        [
          [288, 392],
          [300, 196],
          [452, 226],
        ],
        54,
        9,
        50,
      ).concat(
        plait(
          [
            [602, 372],
            [596, 196],
            [470, 226],
          ],
          54,
          8,
          50,
        ),
      ),
      lines: S.long.lines.slice(2),
      shine: [],
    },
    lowPonytail: {
      back: [
        NAPE,
        'M262,440C180,440 140,510 158,590C166,640 150,672 126,700C200,704 252,650 262,580C270,540 290,520 306,480Z',
      ],
      front: S.swept.front,
      top: [
        strand(
          [
            [336, 350],
            [296, 430],
            [318, 520],
          ],
          18,
          6,
        ),
      ],
      lines: S.swept.lines,
      shine: S.swept.shine,
      ties: [[256, 462, '#7ea6e6']],
    },
    halfKnot: {
      back: [
        sweep(
          [350, 230],
          [
            [282, 128, 356, 140, 0.16],
            [330, 52, 410, 104, 0.16],
            [446, 26, 478, 104, 0.16],
            [566, 64, 530, 142, 0.16],
            [600, 150, 530, 220, 0.16],
          ],
        ) + 'Z',
      ],
      front: S.short.front,
      lines: S.short.lines,
      shine: S.short.shine,
      ties: [[430, 192, '#fbd66f']],
    },
    curtains: {
      back: [
        'M253,320C222,410 236,480 214,546C206,590 226,612 256,622L340,560L560,560L640,622C672,606 684,580 668,540C650,480 660,410 634,320C620,200 265,200 253,320Z',
      ],
      front: S.long.front,
      lines: ['M270,500Q262,420 286,350', 'M632,490Q636,420 620,350'],
      shine: S.long.shine,
    },
    sideSweep: {
      back: [],
      front: [
        FADE,
        'M300,330C262,250 330,180 430,184C560,176 644,250 648,360C660,440 650,500 616,556C612,500 604,470 588,436C580,400 560,376 528,352C470,316 380,316 300,330Z',
      ],
      lines: ['M346,296C440,240 560,300 616,470', 'M380,236C500,210 610,290 632,420'],
      shine: ['M352,232Q400,206 450,210'],
    },
    spikyTop: {
      back: [],
      front: [
        FADE,
        sweep(
          [286, 330],
          [
            [214, 226, 306, 236, 0.12],
            [262, 116, 366, 196, 0.12],
            [366, 48, 430, 176, 0.12],
            [482, 26, 500, 180, 0.12],
            [612, 72, 572, 212, 0.12],
            [690, 178, 606, 300, 0.12],
          ],
        ) + 'Q560,330 520,306L500,356L478,306Q400,300 286,330Z',
      ],
      lines: ['M330,240Q352,260 360,290', 'M430,186Q436,220 430,256', 'M530,200Q520,234 522,262'],
      shine: ['M356,92Q362,130 380,156', 'M480,70Q476,110 470,136'],
    },
    upSpikes: {
      back: [],
      front: [
        sweep(
          [282, 430],
          [
            [176, 400, 250, 356, 0.1],
            [156, 286, 268, 290, 0.1],
            [186, 164, 316, 226, 0.1],
            [288, 62, 390, 190, 0.1],
            [432, 18, 470, 184, 0.1],
            [580, 50, 550, 206, 0.1],
            [696, 140, 606, 262, 0.1],
            [736, 270, 622, 336, 0.1],
            [712, 390, 611, 422, 0.1],
          ],
        ) + 'Q601,431 590,424L588,378Q560,330 520,318L470,336L420,318Q360,330 340,378L325,434Z',
      ],
      lines: [
        'M316,232Q340,256 352,290',
        'M392,196Q404,230 402,262',
        'M548,212Q530,244 526,272',
        'M604,266Q576,280 562,302',
      ],
      shine: ['M296,106Q312,146 338,174', 'M440,66Q446,106 452,136', 'M574,92Q560,130 546,156'],
    },
  });
  const HATLINE = 300;
  for (const k of ['big', 'spikes']) S[k + 'Hat'] = { ...S[k], from: HATLINE };
  const each = (a, f) => a.forEach((d) => f(new Path2D(d)));
  const under = (c, s) => {
    if (!s.from) return;
    const p = new Path2D();
    p.rect(0, s.from, 1000, 1000);
    c.clip(p);
  };
  const G = (c) => {
    c.lineCap = c.lineJoin = 'round';
  };
  function border(c, k) {
    G(c);
    c.fillStyle = c.strokeStyle = '#fefefe';
    c.lineWidth = 50;
    const s = S[k];
    c.save();
    under(c, s);
    each([...s.back, ...s.front, ...(s.top || [])], (p) => {
      c.stroke(p);
      c.fill(p);
    });
    c.restore();
  }
  function shape(c, p, h, line = 5.5) {
    c.fillStyle = h.base;
    c.fill(p);
    c.save();
    c.clip(p);
    const g = c.createLinearGradient(0, 300, 0, 520);
    g.addColorStop(0, h.shade + '00');
    g.addColorStop(1, h.shade);
    c.fillStyle = g;
    c.fillRect(0, 0, 1000, 1000);
    c.restore();
    if (line) {
      c.strokeStyle = h.line;
      c.lineWidth = line;
      c.stroke(p);
    }
  }
  const marked = (c, list, h) => {
    c.strokeStyle = h.line;
    c.lineWidth = 3;
    c.globalAlpha = 0.5;
    each(list || [], (p) => c.stroke(p));
    c.globalAlpha = 1;
  };
  const extra = (c, s, h) => {
    c.strokeStyle = h.line;
    c.lineWidth = 3.2;
    c.globalAlpha = 0.6;
    each(s.lines || [], (p) => c.stroke(p));
    c.globalAlpha = 1;
    c.strokeStyle = h.light;
    c.lineWidth = 8;
    each(s.shine || [], (p) => c.stroke(p));
  };
  const ball = (c, [x, y, f], h, r = 14) => {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fillStyle = f;
    c.fill();
    c.strokeStyle = '#5b2c25';
    c.lineWidth = 3.5;
    c.stroke();
    c.beginPath();
    c.arc(x - 4, y - 5, 3.5, 0, 7);
    c.fillStyle = '#fff';
    c.fill();
  };
  function back(c, k, h) {
    G(c);
    const s = S[k];
    c.save();
    under(c, s);
    each(s.back, (p) => shape(c, p, h, s.top ? 4 : 5.5));
    marked(c, s.backMarks, h);
    if (s.open) extra(c, s, h);
    (s.ties || []).forEach((b) => ball(c, b, h, 15));
    c.restore();
  }
  function front(c, k, h) {
    G(c);
    const s = S[k];
    c.save();
    under(c, s);
    if (s.open) {
      shape(c, new Path2D(s.front[0]), h, 0);
      c.strokeStyle = h.line;
      c.lineWidth = 5.5;
      c.stroke(new Path2D('M590,424' + hairline));
    } else {
      each(s.front, (p) => shape(c, p, h));
      extra(c, s, h);
      each(s.top || [], (p) => shape(c, p, h, 3.6));
      marked(c, s.marks, h);
    }
    (s.beads || []).forEach((b) => ball(c, b, h));
    c.restore();
  }

  // Things worn, drawn on the same head. Each is a list of [path, colour] with an ink line, then finer details.
  const INK = '#5b2c25';
  const star = (x, y, r, turn = -90) =>
    'M' +
    [...Array(10)]
      .map((_, i) => {
        const a = ((turn + i * 36) * Math.PI) / 180,
          q = i % 2 ? r * 0.5 : r;
        return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`;
      })
      .join('L') +
    'Z';
  const dot = (x, y, r) =>
    `M${x - r},${y}A${r},${r} 0 1 0 ${x + r},${y}A${r},${r} 0 1 0 ${x - r},${y}Z`;
  // Squared lenses, and teardrops that lean `out` from the nose.
  const square = (x, y, w, h) =>
    `M${x - w},${y - h * 0.8}Q${x},${y - h} ${x + w},${y - h * 0.8}Q${x + w},${y + h} ${x},${y + h}Q${x - w},${y + h} ${x - w},${y - h * 0.8}Z`;
  const drop = (x, y, out) =>
    `M${x - 40 * out},${y - 36}Q${x + 6 * out},${y - 46} ${x + 48 * out},${y - 34}Q${x + 54 * out},${y + 46} ${x + 10 * out},${y + 48}Q${x - 40 * out},${y + 42} ${x - 40 * out},${y - 36}Z`;
  const heart = (x, y, r) =>
    `M${x},${y + r}C${x - r * 1.7},${y - r * 0.1} ${x - r * 0.9},${y - r * 1.3} ${x},${y - r * 0.45}C${x + r * 0.9},${y - r * 1.3} ${x + r * 1.7},${y - r * 0.1} ${x},${y + r}Z`;
  const flower = (x, y, r, f) => [
    ...[0, 1, 2, 3, 4].map((i) => {
      const a = ((i * 72 - 90) * Math.PI) / 180;
      return [
        dot(
          +(x + r * 0.62 * Math.cos(a)).toFixed(1),
          +(y + r * 0.62 * Math.sin(a)).toFixed(1),
          r * 0.5,
        ),
        f,
      ];
    }),
    [dot(x, y, r * 0.34), '#fbd66f'],
  ];
  const leaf = (x, y, dx, dy) => [
    `M${x},${y}Q${x + dx * 0.1 + dy * 0.5},${y + dy * 0.1 - dx * 0.5} ${x + dx},${y + dy}Q${x + dx * 0.9 - dy * 0.5},${y + dy * 0.9 + dx * 0.5} ${x},${y}Z`,
    '#a9d8a0',
  ];
  const bow = (x, y, r, f) => [
    [
      `M${x},${y}C${x - r * 0.6},${y - r} ${x - r * 1.5},${y - r * 0.9} ${x - r * 1.45},${y}C${x - r * 1.5},${y + r * 0.9} ${x - r * 0.6},${y + r * 0.8} ${x},${y}Z`,
      f,
    ],
    [
      `M${x},${y}C${x + r * 0.6},${y - r} ${x + r * 1.5},${y - r * 0.9} ${x + r * 1.45},${y}C${x + r * 1.5},${y + r * 0.9} ${x + r * 0.6},${y + r * 0.8} ${x},${y}Z`,
      f,
    ],
    [dot(x, y, r * 0.32), f],
  ];
  const DOME = (t) =>
    `M238,322C232,${t + 70} 330,${t} 442,${t}C556,${t} 652,${t + 70} 646,318Q440,268 238,322Z`;
  const brimHat = (f, band, extra = []) => [
    [
      'M120,322C150,262 300,236 442,236C590,236 736,258 764,316C780,356 640,330 442,322C250,330 108,366 120,322Z',
      f,
    ],
    ['M262,280C254,170 330,120 442,120C556,120 630,168 622,276Q440,240 262,280Z', f],
    ['M260,284Q256,262 260,238Q440,200 624,234Q628,258 624,280Q440,244 260,284Z', band],
    ...extra,
  ];
  // a plain headband over the hair, from one side of the head to the other
  const headband = (f) => [
    'M246,322Q262,212 442,204Q618,210 638,310L614,314Q592,240 442,232Q292,240 272,328Z',
    f,
  ];
  const rose = (x, y, r, f, dark) => [
    ...flower(x, y, r, f),
    [dot(x, y, r * 0.62), f],
    [dot(x + r * 0.08, y - r * 0.04, r * 0.3), dark],
  ];
  const T = {
    antlers: {
      shapes: [
        [
          'M306,240C300,196 250,190 224,160C214,140 238,130 252,144C262,154 272,160 282,162C270,120 254,90 262,64C270,46 294,50 296,72C298,104 306,132 318,158C322,140 324,124 334,112C350,102 362,118 356,136C346,166 348,200 350,226Z',
          '#c99a6e',
        ],
        [
          'M534,224C536,198 538,164 528,134C522,116 534,100 550,110C560,122 562,138 566,156C578,130 586,102 588,70C590,48 614,44 622,62C630,88 614,118 602,160C612,158 622,152 632,142C646,128 670,138 660,158C634,188 584,194 578,238Z',
          '#c99a6e',
        ],
        headband('#a97a55'),
        leaf(268, 268, -44, 22),
        leaf(618, 262, 44, 22),
        ...flower(286, 258, 28, '#f9b4d3'),
        ...flower(334, 232, 36, '#fff3c4'),
        ...flower(550, 230, 34, '#f9b4d3'),
        ...flower(600, 256, 28, '#c3a6e6'),
      ],
    },
    bear: {
      shapes: [
        [dot(292, 186, 68), '#d8a86f'],
        [dot(592, 180, 68), '#d8a86f'],
        [dot(296, 192, 38), '#fff0cf'],
        [dot(588, 186, 38), '#fff0cf'],
        headband('#c99a6e'),
      ],
    },
    fox: {
      shapes: [
        ['M262,270C240,194 238,104 256,76C306,96 372,148 398,212Q318,222 262,270Z', '#f0a060'],
        ['M488,210C512,148 578,94 628,74C646,102 644,194 624,264Q566,220 488,210Z', '#f0a060'],
        [
          'M248,136C246,108 248,90 256,76C284,88 312,106 336,126L312,130L300,146L280,134Z',
          '#8a5c4c',
        ],
        [
          'M548,126C574,104 602,86 628,74C636,90 638,110 636,136L608,134L590,146L574,130Z',
          '#8a5c4c',
        ],
        ['M282,232C272,200 272,172 278,158C304,170 330,188 346,208Q310,214 282,232Z', '#fff3e0'],
        ['M540,206C556,186 580,168 606,156C612,172 612,200 604,230Q576,212 540,206Z', '#fff3e0'],
        headband('#f0a060'),
      ],
    },
    unicorn: {
      shapes: [
        ['M274,262C256,204 254,144 266,112C308,130 350,164 372,208Q314,222 274,262Z', '#fffaf5'],
        ['M512,206C534,162 576,128 618,110C630,142 628,202 612,258Q570,218 512,206Z', '#fffaf5'],
        ['M288,228C280,196 278,168 282,152C306,164 328,182 340,202Q310,210 288,228Z', '#f9b4d3'],
        ['M546,202C558,180 580,162 602,150C606,166 606,194 598,226Q576,208 546,202Z', '#f9b4d3'],
        headband('#fff6e6'),
        ['M404,214C412,140 428,70 442,30C456,70 474,140 482,214Q442,222 404,214Z', '#fbd66f'],
        ...flower(372, 226, 34, '#c3a6e6'),
        ...flower(442, 218, 42, '#f49ac0'),
        ...flower(512, 224, 34, '#f9b4d3'),
      ],
      lines: ['M430,76Q446,82 456,72', 'M420,118Q446,126 466,110', 'M411,162Q446,170 476,152'],
    },
    roseCrown: {
      shapes: [
        leaf(262, 290, -40, 30),
        leaf(322, 246, -34, -44),
        leaf(402, 218, -20, -50),
        leaf(490, 216, 26, -50),
        leaf(566, 240, 36, -42),
        leaf(622, 286, 40, 28),
        ...rose(270, 300, 38, '#ffd9dc', '#f49ac0'),
        ...rose(338, 254, 44, '#e8648f', '#c84a7c'),
        ...rose(612, 294, 38, '#e8648f', '#c84a7c'),
        ...rose(546, 250, 44, '#fff0cf', '#f9b4d3'),
        ...rose(444, 232, 50, '#f49ac0', '#e8648f'),
      ],
    },
    headChain: {
      shapes: [
        [
          'M282,303Q350,341 442,327Q540,341 604,295L604,305Q540,351 442,337Q350,351 282,313Z',
          '#fbd66f',
        ],
        ...[
          [282, 308],
          [322, 324],
          [362, 333],
          [402, 335],
          [482, 335],
          [524, 331],
          [566, 319],
          [604, 300],
        ].map(([x, y]) => [dot(x, y, 14), '#fffaf5']),
        [star(442, 350, 28), '#fbd66f'],
        [
          'M442,378C454,394 460,404 456,414C450,426 434,426 428,414C424,404 430,394 442,378Z',
          '#a988d6',
        ],
      ],
    },
    cap: {
      shapes: [
        [DOME(140), '#7ea6e6'],
        [
          'M420,290C540,268 660,282 742,330C764,350 742,372 716,362C620,330 520,326 424,338C396,336 396,298 420,290Z',
          '#5f86cf',
        ],
        [star(388, 224, 40), '#fbd66f'],
      ],
      lines: ['M442,142Q470,200 476,276', 'M300,190Q276,240 272,304'],
      top: [442, 138],
    },
    beanie: {
      shapes: [
        [dot(442, 118, 46), '#fff3c4'],
        [DOME(142), '#c3a6e6'],
        ['M226,336Q222,300 232,272Q440,222 652,268Q662,296 658,330Q440,280 226,336Z', '#a988d6'],
        [star(442, 196, 34), '#fbd66f'],
      ],
      lines: [
        'M300,262l-4,50',
        'M370,246l-3,48',
        'M442,242l0,46',
        'M514,246l3,48',
        'M584,258l4,50',
      ],
    },
    princess: {
      shapes: [
        ['M288,262L262,96L352,176L442,66L532,174L622,92L596,258Q442,218 288,262Z', '#f7b3cc'],
        [dot(442, 196, 20), '#a988d6'],
        [dot(352, 214, 14), '#9fd0f5'],
        [dot(532, 212, 14), '#9fd0f5'],
      ],
    },
    headScarf: {
      shapes: [
        ['M236,330C204,344 188,386 206,420C232,410 252,376 256,342Z', '#a988d6'],
        ['M244,330C246,366 262,398 292,410C300,376 284,344 262,322Z', '#c3a6e6'],
        [DOME(140), '#c3a6e6'],
        ['M232,336Q226,300 240,270Q440,216 646,262Q656,292 652,328Q440,276 232,336Z', '#a988d6'],
        [dot(244, 322, 24), '#c3a6e6'],
        [star(350, 214, 18), '#fff3c4'],
        [star(448, 186, 18), '#fff3c4'],
        [star(544, 222, 18), '#fff3c4'],
      ],
      lines: ['M262,296Q440,240 640,282', 'M286,232Q350,176 430,156'],
    },
    knot: {
      shapes: [
        [
          'M238,316Q256,184 442,178Q628,182 646,308L608,314Q588,234 442,228Q296,234 276,324Z',
          '#fffaf5',
        ],
        [
          'M392,206C396,166 432,160 446,186C460,160 498,168 498,206C496,242 460,246 446,226C430,246 394,242 392,206Z',
          '#fffaf5',
        ],
      ],
      lines: ['M300,240Q344,206 388,200', 'M504,200Q552,208 590,244', 'M428,190Q446,206 466,222'],
    },
    velvet: {
      shapes: [
        [
          'M250,316Q268,202 442,196Q616,200 634,308L610,312Q590,230 442,220Q294,230 274,322Z',
          '#5a5682',
        ],
        ...bow(442, 178, 74, '#6b6796'),
      ],
    },
    crown: {
      shapes: [
        ['M288,262L262,96L352,176L442,66L532,174L622,92L596,258Q442,218 288,262Z', '#fbd66f'],
        [dot(442, 196, 20), '#f49ac0'],
        [dot(352, 214, 14), '#9fd0f5'],
        [dot(532, 212, 14), '#9fd0f5'],
      ],
    },
    tiara: {
      shapes: [
        [
          'M300,270Q312,204 366,206Q392,120 442,96Q492,120 518,204Q572,202 584,266Q442,214 300,270Z',
          '#dfe6fb',
        ],
        [heart(442, 176, 24), '#f49ac0'],
        [dot(366, 230, 12), '#c3a6e6'],
        [dot(518, 228, 12), '#c3a6e6'],
      ],
    },
    wreath: {
      shapes: [
        leaf(300, 270, -46, -26),
        leaf(590, 262, 46, -28),
        leaf(400, 220, -20, -50),
        leaf(500, 216, 26, -48),
        ...flower(284, 290, 42, '#f9b4d3'),
        ...flower(358, 240, 40, '#fff3c4'),
        ...flower(446, 222, 46, '#f49ac0'),
        ...flower(534, 234, 40, '#c3a6e6'),
        ...flower(604, 280, 42, '#9fd0f5'),
      ],
    },
    bunny: {
      shapes: [
        ['M330,232C268,160 262,20 316,16C372,14 402,130 398,212Z', '#fffaf5'],
        ['M488,210C486,128 520,14 574,18C628,24 614,164 554,230Z', '#fffaf5'],
        ['M338,196C304,140 298,60 322,56C350,56 368,130 368,190Z', '#f9b4d3'],
        ['M518,190C520,130 544,56 570,58C594,64 580,144 546,196Z', '#f9b4d3'],
        [
          'M252,300Q268,214 442,206Q616,212 634,294L612,302Q590,238 442,232Q296,238 276,308Z',
          '#f49ac0',
        ],
      ],
    },
    kitty: {
      shapes: [
        ['M270,262C254,190 262,120 282,96C330,112 378,156 398,204Q320,214 270,262Z', '#b99ad9'],
        ['M488,204C508,154 556,110 604,94C624,118 630,190 614,260Q560,212 488,204Z', '#b99ad9'],
        ['M296,228C286,184 290,152 298,138C326,150 348,172 360,198Q322,208 296,228Z', '#f9b4d3'],
        ['M526,196C540,170 562,148 588,136C596,150 598,184 590,226Q562,204 526,196Z', '#f9b4d3'],
      ],
    },
    headphones: {
      shapes: [
        [
          'M250,400C222,230 330,150 442,150C556,150 660,230 632,396L604,392C622,260 540,184 442,184C344,184 260,262 278,404Z',
          '#c3a6e6',
        ],
        ['M232,372C196,376 190,470 232,480Q276,486 282,470L282,384Q270,368 232,372Z', '#f49ac0'],
        ['M650,366C686,370 692,462 650,474Q606,480 602,464L602,378Q612,362 650,366Z', '#f49ac0'],
        [star(238, 426, 20), '#fbd66f'],
        [star(646, 420, 20), '#fbd66f'],
      ],
    },
    straw: {
      shapes: brimHat('#f6dc9a', '#e58fb0'),
      lines: [
        'M300,200Q440,160 588,196',
        'M340,152Q440,130 548,150',
        'M170,306Q300,268 442,266Q600,266 716,302',
      ],
    },
    sun: {
      shapes: brimHat('#fff0cf', '#a988d6', bow(330, 254, 34, '#c3a6e6')),
      lines: ['M180,310Q300,272 442,268Q600,268 706,304'],
    },
    midnight: {
      shapes: brimHat('#6d74c4', '#f2c25f', [[star(442, 222, 36), '#fbd66f']]),
      lines: ['M340,160l0,.1', 'M540,166l0,.1', 'M220,300l0,.1', 'M660,294l0,.1'],
    },
    topHat: {
      shapes: [
        [
          'M150,316C170,270 300,250 442,250C590,250 716,266 734,310C746,350 620,330 442,324C262,332 138,360 150,316Z',
          '#6d74c4',
        ],
        ['M288,290L268,62Q442,20 616,58L598,284Q442,246 288,290Z', '#6d74c4'],
        ['M288,290L282,226Q442,184 602,222L598,284Q442,246 288,290Z', '#c3a6e6'],
        [star(442, 232, 34), '#fbd66f'],
      ],
      lines: ['M296,82Q442,48 588,78'],
    },
    blackBeanie: {
      shapes: [
        [DOME(142), '#4a4550'],
        ['M226,336Q222,300 232,272Q440,222 652,268Q662,296 658,330Q440,280 226,336Z', '#3b3742'],
      ],
      lines: [
        'M300,262l-4,50',
        'M370,246l-3,48',
        'M442,242l0,46',
        'M514,246l3,48',
        'M584,258l4,50',
        'M340,226Q352,180 392,154',
        'M442,222L442,150',
        'M544,226Q532,180 492,154',
      ],
    },
    dino: {
      shapes: [
        ['M232,240L214,176L284,190Z', '#f7b04a'],
        ['M286,184L292,112L352,150Z', '#f7b04a'],
        ['M364,146L404,74L446,140Z', '#f7b04a'],
        ['M470,140L534,90L548,158Z', '#f7b04a'],
        [DOME(140), '#54bccf'],
        ...[
          [300, 322],
          [366, 308],
          [434, 302],
          [502, 306],
          [570, 318],
        ].map(([x, y]) => [`M${x - 24},${y - 8}L${x},${y + 32}L${x + 24},${y - 8}Z`, '#fffaf5']),
        [
          'M252,284C262,250 340,232 442,232C546,232 622,248 632,280C640,314 560,322 442,316C322,322 244,320 252,284Z',
          '#8edccd',
        ],
        [dot(344, 204, 26), '#fffaf5'],
        [dot(540, 204, 26), '#fffaf5'],
        [dot(348, 206, 14), '#3b2a30'],
        [dot(536, 206, 14), '#3b2a30'],
      ],
      lines: ['M410,258l0,.1', 'M474,258l0,.1'],
    },
    backCap: {
      shapes: [
        ['M250,300C196,312 162,356 168,392C204,408 246,388 268,350Z', '#c23a48'],
        [DOME(140), '#e4525a'],
        [dot(442, 138, 14), '#e4525a'],
        ['M364,292Q368,222 442,216Q518,222 520,286Q442,272 364,292Z', '#7a4b3a'],
        ['M330,304Q442,272 556,292L554,322Q442,302 332,330Z', '#e4525a'],
      ],
      lines: ['M330,304Q326,206 420,160', 'M556,292Q560,206 466,160'],
    },
    explorer: {
      shapes: brimHat('#e6d3ac', '#9a6545', [['M322,238h44v44h-44Z', '#fbd66f']]),
      lines: ['M442,140L442,226', 'M352,160Q318,190 306,240', 'M532,160Q566,190 578,240'],
    },
    cowboy: {
      shapes: [
        [
          'M118,250C150,232 176,280 276,286Q442,262 610,282C704,274 734,226 766,246C776,300 690,346 604,336Q442,310 282,340C196,350 108,302 118,250Z',
          '#b97c4f',
        ],
        [
          'M286,290C290,180 312,108 366,104C404,102 420,124 442,124C464,124 480,102 520,104C574,108 594,180 600,286Q442,256 286,290Z',
          '#b97c4f',
        ],
        ['M286,290L289,246Q442,210 598,242L600,286Q442,256 286,290Z', '#7a4b3a'],
        [star(442, 244, 34), '#fbd66f'],
      ],
      lines: ['M392,136Q442,176 492,136'],
    },
    pirate: {
      shapes: [
        ['M236,322Q240,280 262,262Q442,216 624,258Q648,280 650,318Q442,262 236,322Z', '#d4574e'],
        [
          'M150,296C190,254 214,150 300,130C366,118 398,92 442,92C486,92 520,118 586,130C672,150 694,254 736,290C746,318 690,322 652,300Q442,238 232,304C194,326 142,326 150,296Z',
          '#7a5a48',
        ],
      ],
      lines: [
        'M184,292C224,250 246,176 312,160Q400,146 442,126Q486,146 574,160C638,176 662,250 700,286',
      ],
    },
    redScarf: {
      shapes: [
        ['M236,330C204,344 188,386 206,420C232,410 252,376 256,342Z', '#c74b48'],
        ['M244,330C246,366 262,398 292,410C300,376 284,344 262,322Z', '#dd645a'],
        [DOME(140), '#dd645a'],
        ['M232,336Q226,300 240,270Q440,216 646,262Q656,292 652,328Q440,276 232,336Z', '#dd645a'],
        [dot(244, 322, 24), '#c74b48'],
      ],
      lines: ['M262,296Q440,240 640,282', 'M286,232Q350,176 430,156'],
    },
    sweatband: {
      shapes: [
        ['M232,336Q226,300 240,266Q440,212 646,258Q658,290 652,328Q440,272 232,336Z', '#4a7fd6'],
        ['M232,312Q230,296 236,286Q440,232 650,278Q654,290 654,302Q440,254 232,312Z', '#fffaf5'],
      ],
    },
    bandana: {
      shapes: [
        ['M236,330C204,344 188,386 206,420C232,410 252,376 256,342Z', '#c83c46'],
        ['M244,330C246,366 262,398 292,410C300,376 284,344 262,322Z', '#e4525a'],
        ['M232,336Q226,300 240,266Q440,212 646,258Q658,290 652,328Q440,272 232,336Z', '#e4525a'],
        [dot(244, 322, 24), '#c83c46'],
        [star(340, 268, 17), '#fffaf5'],
        [star(448, 252, 17), '#fffaf5'],
        [star(556, 262, 17), '#fffaf5'],
      ],
      lines: ['M396,266l0,.1', 'M502,262l0,.1', 'M610,282l0,.1'],
    },
    roseband: {
      shapes: [
        [
          'M244,316Q262,196 442,190Q622,194 640,308L612,312Q592,228 442,224Q292,230 274,322Z',
          '#f49ac0',
        ],
        leaf(300, 236, -50, 8),
        leaf(330, 214, 10, -50),
        [dot(312, 232, 42), '#e8648f'],
        [dot(312, 232, 26), '#f49ac0'],
        [dot(314, 230, 11), '#e8648f'],
      ],
    },
    blossoms: {
      shapes: [
        leaf(296, 250, -40, 34),
        leaf(330, 220, 20, -46),
        ...flower(290, 266, 50, '#f9b4d3'),
        ...flower(340, 226, 36, '#fff0f6'),
        ...flower(594, 270, 36, '#f9b4d3'),
      ],
    },
    starClip: { shapes: [[star(322, 262, 46), '#fbd66f']] },
    bow: { shapes: bow(330, 226, 54, '#f49ac0') },
    heartClip: { shapes: [[heart(322, 260, 40), '#ee7ba4']] },
    butterfly: {
      shapes: [
        [
          'M322,250C290,180 236,200 250,244C256,268 290,270 322,256C288,270 276,310 304,310C322,306 324,276 322,256Z',
          '#c3a6e6',
        ],
        [
          'M322,250C354,180 408,200 394,244C388,268 354,270 322,256C356,270 368,310 340,310C322,306 320,276 322,256Z',
          '#9fd0f5',
        ],
        ['M318,226Q322,220 326,226L327,286Q322,294 317,286Z', '#6d74c4'],
      ],
    },
    glasses: {
      glass: 'rgba(255,255,255,.12)',
      rim: '#7a4b3a',
      discs: [dot(408, 437, 45), dot(545, 435, 45)],
    },
    heartShades: {
      glass: 'rgba(238,110,155,.88)',
      rim: '#c84a7c',
      discs: [heart(408, 440, 42), heart(545, 438, 42)],
    },
    shades: {
      glass: 'rgba(70,60,110,.9)',
      rim: '#3d3560',
      discs: [dot(408, 437, 46), dot(545, 435, 46)],
    },
    blackShades: {
      glass: 'rgba(52,44,52,.95)',
      rim: '#c9cad4',
      arm: '#2b2632',
      discs: [square(408, 440, 48, 44), square(545, 438, 46, 44)],
      brows: [
        'M352,410Q406,384 464,404L460,424Q406,406 358,430Z',
        'M494,404Q546,382 600,406L595,428Q546,406 498,424Z',
      ],
      browColor: '#2b2632',
    },
    aviators: {
      glass: 'rgba(42,64,112,.94)',
      rim: '#d99a35',
      discs: [drop(408, 440, -1), drop(545, 438, 1)],
      bars: ['M446,400Q477,390 508,400'],
    },
    wrapShades: {
      glass: 'rgba(56,120,184,.94)',
      rim: '#2b2632',
      discs: [
        'M354,408Q410,388 476,404Q544,386 600,406Q606,452 584,476Q548,492 508,476Q496,446 476,444Q458,446 446,476Q408,494 366,476Q348,448 354,408Z',
      ],
      brows: ['M348,404Q410,376 476,396Q544,374 606,402L602,422Q544,398 476,416Q410,398 354,426Z'],
      browColor: '#2b2632',
    },
    stud: { shapes: [[dot(296, 494, 11), '#dff1ff']] },
    starEarrings: {
      shapes: [
        [star(296, 498, 24), '#fbd66f'],
        [star(606, 478, 24), '#fbd66f'],
      ],
    },
    hoops: { rings: [dot(296, 502, 22), dot(606, 482, 22)] },
  };
  function wearBorder(c, k) {
    G(c);
    const t = T[k];
    c.fillStyle = c.strokeStyle = '#fefefe';
    c.lineWidth = 50;
    each((t.shapes || []).map((s) => s[0]).concat(t.rings || []), (p) => {
      c.stroke(p);
      c.fill(p);
    });
  }
  function wear(c, k) {
    G(c);
    const t = T[k];
    for (const [d, f] of t.shapes || []) {
      const p = new Path2D(d);
      c.fillStyle = f;
      c.fill(p);
      c.save();
      c.clip(p);
      c.globalAlpha = 0.16;
      c.strokeStyle = INK;
      c.lineWidth = 26;
      c.translate(-9, -9);
      c.stroke(p);
      c.restore();
      c.strokeStyle = INK;
      c.lineWidth = 5.5;
      c.stroke(p);
    }
    if (t.lines) {
      c.strokeStyle = INK;
      c.lineWidth = t === T.midnight ? 9 : 3.6;
      c.globalAlpha = 0.55;
      if (t === T.midnight) {
        c.strokeStyle = '#fbe9b8';
        c.globalAlpha = 1;
      }
      each(t.lines, (p) => c.stroke(p));
      c.globalAlpha = 1;
    }
    for (const d of t.rings || []) {
      const p = new Path2D(d);
      c.strokeStyle = INK;
      c.lineWidth = 13;
      c.stroke(p);
      c.strokeStyle = '#fbd66f';
      c.lineWidth = 7;
      c.stroke(p);
    }
    if (t.discs) {
      c.lineWidth = 8;
      c.strokeStyle = t.rim;
      c.fillStyle = t.glass;
      for (const d of t.discs) {
        const p = new Path2D(d);
        c.fill(p);
        c.stroke(p);
      }
      // One wide lens needs no bridge.
      const bridge = t.discs.length > 1 ? ['M452,428Q476,414 501,427'] : [];
      c.strokeStyle = t.arm ?? t.rim;
      each(['M363,430L312,424', 'M590,429L606,427'], (p) => c.stroke(p));
      c.strokeStyle = t.rim;
      each([...bridge, ...(t.bars ?? [])], (p) => c.stroke(p));
      c.fillStyle = t.browColor;
      each(t.brows ?? [], (p) => c.fill(p));
      c.strokeStyle = '#fff';
      c.globalAlpha = 0.7;
      c.lineWidth = 6;
      each(['M382,424Q388,410 402,406', 'M519,422Q525,408 539,404'], (p) => c.stroke(p));
      c.globalAlpha = 1;
    }
  }
  return { styles: S, things: T, border, back, front, wearBorder, wear };
}
