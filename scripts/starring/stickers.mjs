// Hairstyles, drawn once on the page-4 head and moved, turned or flipped to fit the head on every page.
// Each style is a list of shapes: back (behind the head) and front (over the forehead).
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
    bun: {
      back: [knot(446, 170, 72)],
      front: parted,
      lines: [...partedLines.lines, 'M408,170Q440,120 486,146', 'M416,188Q450,206 480,176'],
      shine: partedLines.shine,
    },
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
    each([...s.back, ...s.front], (p) => {
      c.stroke(p);
      c.fill(p);
    });
    c.restore();
  }
  function shape(c, p, h, line = true) {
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
      c.lineWidth = 5.5;
      c.stroke(p);
    }
  }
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
    each(s.back, (p) => shape(c, p, h));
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
      shape(c, new Path2D(s.front[0]), h, false);
      c.strokeStyle = h.line;
      c.lineWidth = 5.5;
      c.stroke(new Path2D('M590,424' + hairline));
    } else {
      each(s.front, (p) => shape(c, p, h));
      extra(c, s, h);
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
  const T = {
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
      each(['M452,428Q476,414 501,427', 'M363,430L312,424', 'M590,429L606,427'], (p) =>
        c.stroke(p),
      );
      c.strokeStyle = '#fff';
      c.globalAlpha = 0.7;
      c.lineWidth = 6;
      each(['M382,424Q388,410 402,406', 'M519,422Q525,408 539,404'], (p) => c.stroke(p));
      c.globalAlpha = 1;
    }
  }
  return { styles: S, things: T, border, back, front, wearBorder, wear };
}
