// Skies and places: the painted backdrop each cover stands on.
import { H, W, at, blobPath, dark, f, ink, light, mix, pick, starPath } from './lib.mjs';

/** Sky colors from top to bottom, and how its light feels. */
export const skies = {
  night: {
    ramp: ['#0d1040', '#202462', '#3b3d8c', '#6a55a6'],
    wash: ['#5a4b91', '#734ca2', '#36478a'],
    stars: 1,
    glow: '#f6d19d',
  },
  deepnight: {
    ramp: ['#070a2c', '#141a4c', '#26306e', '#3f3f88'],
    wash: ['#36478a', '#5a4b91', '#20235d'],
    stars: 1.3,
    glow: '#efdbc3',
  },
  dusk: {
    ramp: ['#2a2468', '#6a4fa3', '#d58aa8', '#ffc59a'],
    wash: ['#8a5cb0', '#f2a07e', '#6c5cb1'],
    stars: 0.45,
    glow: '#ffd59a',
  },
  dawn: {
    ramp: ['#a9c4f2', '#e3c6ef', '#ffd9c7', '#fff0d8'],
    wash: ['#f7b8c8', '#c7b6f2', '#ffe1b0'],
    stars: 0,
    glow: '#fff3d0',
  },
  day: {
    ramp: ['#5fa8ee', '#8cc7f7', '#c4e4fb', '#fff3dc'],
    wash: ['#ffffff', '#b8dcfb', '#ffe9c4'],
    stars: 0,
    glow: '#fff6d8',
  },
  sunny: {
    ramp: ['#3f97e8', '#79bdf4', '#bfe2fb', '#fff6d8'],
    wash: ['#ffffff', '#a6d4f8', '#ffeab8'],
    stars: 0,
    glow: '#fff1b8',
  },
  sunset: {
    ramp: ['#4a3a92', '#c06aa0', '#ff9e7a', '#ffd28a'],
    wash: ['#ff8f86', '#ffbf7a', '#a35fa6'],
    stars: 0.2,
    glow: '#ffe0a0',
  },
  under: {
    ramp: ['#56c4d8', '#2a8cb8', '#1b5c96', '#173a74'],
    wash: ['#7fdbe0', '#2f7fb7', '#3a5fa8'],
    stars: 0,
    glow: '#c8fbff',
  },
  space: {
    ramp: ['#05061f', '#111344', '#251f5e', '#3a2a72'],
    wash: ['#5a3a9a', '#2c4a9a', '#7a3f9a'],
    stars: 1.6,
    glow: '#efdbc3',
  },
  snowy: {
    ramp: ['#8fb2e2', '#b9cdf0', '#dfe6f7', '#f6f4fb'],
    wash: ['#ffffff', '#c9d6f5', '#e8defa'],
    stars: 0,
    glow: '#ffffff',
  },
  snownight: {
    ramp: ['#141c52', '#2c3f86', '#5470b4', '#9db0e0'],
    wash: ['#6c80c8', '#8a7ac8', '#3c4f98'],
    stars: 1,
    glow: '#e7eeff',
  },
  warm: {
    ramp: ['#ffcf8a', '#ffb27a', '#f59a84', '#e98aa0'],
    wash: ['#ffe0a6', '#ff9f80', '#f7b3c4'],
    stars: 0,
    glow: '#fff0c0',
  },
  festival: {
    ramp: ['#1c1450', '#46237a', '#a8357a', '#ff8a5c'],
    wash: ['#ff6aa0', '#ffb347', '#7a3fb0'],
    stars: 0.6,
    glow: '#ffd27a',
  },
  jungle: {
    ramp: ['#8fd6a6', '#b7e7a8', '#e9f5c0', '#fff6d6'],
    wash: ['#6cc48e', '#d6f0a0', '#ffffff'],
    stars: 0,
    glow: '#fff8c8',
  },
};

/** Night-ish skies get stars and a moon; day skies a sun and puffy clouds. */
const isDark = (sky) => skies[sky].stars >= 0.6;

function washes(p, rand, sky) {
  const s = skies[sky];
  let out = '';
  for (let i = 0; i < 6; i++) {
    const c = s.wash[i % s.wash.length];
    out += `<path d="${blobPath(rand, 120 + rand() * 140, 8, 0.3)}" transform="translate(${f(rand() * W)} ${f(rand() * H * 0.75)}) scale(${f(1 + rand() * 0.8)} ${f(0.5 + rand() * 0.5)})" fill="${c}" opacity="${f(0.18 + rand() * 0.22)}" filter="url(#wash)"/>`;
  }
  return out;
}

/** Swirling nebula bands with little ink curls, the Storybook Galaxy signature. */
function swirls(p, rand, sky) {
  const s = skies[sky];
  let out = '';
  for (let i = 0; i < 3; i++) {
    const y = 90 + i * 150 + rand() * 50;
    const c = s.wash[i % s.wash.length];
    const d = `M-40,${f(y)} C${f(140 + rand() * 60)},${f(y - 90)} ${f(300 + rand() * 60)},${f(y + 90)} ${W + 40},${f(y - 20)}`;
    out += `<path d="${d}" fill="none" stroke="${light(c, 0.15)}" stroke-width="${f(40 + rand() * 40)}" opacity="0.25" stroke-linecap="round" filter="url(#blur12)"/>`;
    out += `<path d="${d}" fill="none" stroke="${light(c, 0.55)}" stroke-width="2" stroke-dasharray="14 22" opacity="0.45" filter="url(#ink)"/>`;
  }
  return out;
}

function stars(p, rand, sky, n) {
  const s = skies[sky];
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = rand() * W;
    const y = rand() * H * 0.62;
    const r = 0.8 + rand() * rand() * 2.6;
    out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff6e3" opacity="${f(0.5 + rand() * 0.5)}"/>`;
    if (r > 2.4)
      out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 5)}" fill="${p.glow(s.glow, 0.5)}"/>`;
  }
  // A few chunky gold storybook stars and four-point sparkles.
  for (let i = 0; i < 5; i++) {
    const x = 30 + rand() * (W - 60);
    const y = 30 + rand() * H * 0.4;
    const r = 7 + rand() * 9;
    out += at(
      x,
      y,
      1,
      rand() * 40,
      i % 2
        ? `<path d="${starPath(r, 0.5)}" fill="${p.fill('#f3c37e', { from: 0.4 })}" ${ink(2)}/>`
        : `<path d="M0,${-r * 1.4}Q2,-2 ${r * 1.4},0Q2,2 0,${r * 1.4}Q-2,2 ${-r * 1.4},0Q-2,-2 0,${-r * 1.4}Z" fill="#fff3d6"/>`,
    );
  }
  return out;
}

/** Fine cream and gold flecks spattered over the whole picture. */
export function speckle(rand, n, colors = ['#fff6e3', '#f6d19d', '#ffffff']) {
  let out = '';
  for (let i = 0; i < n; i++) {
    out += `<circle cx="${f(rand() * W)}" cy="${f(rand() * H)}" r="${f(0.6 + rand() * 1.6)}" fill="${pick(rand, colors)}" opacity="${f(0.35 + rand() * 0.5)}"/>`;
  }
  return out;
}

export function moon(p, x, y, r, face = false) {
  const body = `<circle r="${r * 2.6}" fill="${p.glow('#ffe9b8', 0.55)}"/>
<path d="M${f(-r * 0.2)},${-r} A${r},${r} 0 1 0 ${f(r * 0.9)},${f(r * 0.45)} A${f(r * 0.8)},${f(r * 0.8)} 0 1 1 ${f(-r * 0.2)},${-r}Z" fill="${p.fill('#f6d19d', { from: 0.5 })}" ${ink(3)}/>
${face ? `<path d="M${f(-r * 0.32)},${f(r * 0.05)} q${f(r * 0.1)},${f(r * 0.1)} ${f(r * 0.2)},0" fill="none" ${ink(2.5)}/><circle cx="${f(-r * 0.45)}" cy="${f(r * 0.3)}" r="${f(r * 0.1)}" fill="#f4a3a0" opacity="0.7"/>` : ''}
<circle cx="${f(-r * 0.5)}" cy="${f(-r * 0.45)}" r="${f(r * 0.09)}" fill="${dark('#f6d19d', 0.12)}"/><circle cx="${f(-r * 0.62)}" cy="${f(r * 0.55)}" r="${f(r * 0.07)}" fill="${dark('#f6d19d', 0.12)}"/>`;
  return at(x, y, 1, -12, body);
}

export function sun(p, x, y, r) {
  return at(
    x,
    y,
    1,
    0,
    `<circle r="${r * 3}" fill="${p.glow('#fff1b0', 0.75)}"/><circle r="${r}" fill="${p.ball('#ffd36a')}" ${ink(3)}/>`,
  );
}

/** A soft puffy cloud with a lit top and an ink-curl at its end. */
export function cloud(p, rand, x, y, s, color = '#ffffff', outline = true) {
  const puffs = [
    [-60, 8, 34],
    [-28, -14, 42],
    [12, -24, 48],
    [52, -8, 38],
    [78, 12, 28],
    [-80, 18, 22],
  ];
  const body = puffs.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join('');
  const base = `<g fill="${p.fill(color, { from: 0.4, to: 0.12 })}">${body}<rect x="-90" y="8" width="180" height="32" rx="16"/></g>`;
  const line = outline
    ? `<g fill="none" ${ink(3)} opacity="0.85">${puffs.map(([cx, cy, r]) => `<path d="M${cx - r * 0.85},${cy - r * 0.5} A${r},${r} 0 0 1 ${cx + r * 0.85},${cy - r * 0.5}"/>`).join('')}<path d="M-92,30 Q0,48 92,30"/><path d="M40,6 q12,-10 22,0 q6,10 -6,12" opacity="0.6"/></g>`
    : '';
  return at(x, y, s, 0, `<g filter="url(#ink)">${base}${line}</g>`);
}

/** The sky, its washes and its lights. */
export function sky(p, rand, name, { moonAt, sunAt, noStars } = {}) {
  const s = skies[name];
  let out = `<rect width="${W}" height="${H}" fill="${p.ramp(s.ramp)}"/>`;
  out += washes(p, rand, name);
  if (isDark(name) || name === 'dusk' || name === 'festival') out += swirls(p, rand, name);
  if (!noStars && s.stars) out += stars(p, rand, name, Math.round(70 * s.stars));
  if (moonAt) out += moon(p, moonAt[0], moonAt[1], moonAt[2] ?? 40, moonAt[3]);
  if (sunAt) out += sun(p, sunAt[0], sunAt[1], sunAt[2] ?? 42);
  if (!isDark(name) && name !== 'under' && name !== 'space') {
    const tint = name === 'sunset' || name === 'warm' ? '#fff0e6' : '#ffffff';
    out += cloud(p, rand, 90 + rand() * 60, 120 + rand() * 60, 0.7 + rand() * 0.3, tint);
    out += cloud(p, rand, 430 + rand() * 80, 70 + rand() * 80, 0.55 + rand() * 0.3, tint);
  }
  if (name === 'under') out += lightRays(rand);
  return out;
}

function lightRays(rand) {
  let out = '';
  for (let i = 0; i < 5; i++) {
    const x = 60 + i * 120 + rand() * 40;
    out += `<path d="M${f(x)},-10 L${f(x + 60)},-10 L${f(x - 40)},${H} L${f(x - 120)},${H}Z" fill="#e8ffff" opacity="0.08" filter="url(#blur12)"/>`;
  }
  return out;
}

/** A rolling hill band at height y. */
function hill(p, rand, y, color, amp = 40, outline = true) {
  const pts = [];
  for (let i = 0; i <= 6; i++) pts.push([(i / 6) * (W + 80) - 40, y + (rand() - 0.5) * amp * 2]);
  let d = `M-40,${H + 20} L${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    d += ` Q${f(x0 + (x1 - x0) / 2)},${f(Math.min(y0, y1) - amp * 0.6)} ${f(x1)},${f(y1)}`;
  }
  d += ` L${W + 40},${H + 20}Z`;
  return `<path d="${d}" fill="${p.fill(color, { from: 0.25, to: 0.25 })}" ${outline ? ink(3.5) : ''} filter="url(#ink)"/>`;
}

function grassTufts(rand, y0, color, n = 18) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = rand() * W;
    const y = y0 + rand() * (H - y0);
    out += `<path d="M${f(x - 6)},${f(y)} q2,-12 4,-16 M${f(x)},${f(y)} q0,-14 2,-20 M${f(x + 6)},${f(y)} q-1,-10 -3,-14" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`;
  }
  return out;
}

function flowers(p, rand, y0, n, colors) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = rand() * W;
    const y = y0 + rand() * (H - y0 - 20);
    const c = pick(rand, colors);
    const petals = [0, 72, 144, 216, 288]
      .map((a) => `<ellipse cx="0" cy="-6" rx="4.5" ry="7" transform="rotate(${a})" fill="${c}"/>`)
      .join('');
    out += at(
      x,
      y,
      0.8 + rand() * 0.6,
      rand() * 60,
      `<g ${ink(1.5)}>${petals}<circle r="3.5" fill="#ffd36a"/></g>`,
    );
  }
  return out;
}

function house(p, rand, x, y, w, h, wall, roof, lit) {
  const win = lit ? '#ffd98a' : '#bfe3ff';
  const glow = lit
    ? `<circle cx="${w / 2}" cy="${h * 0.45}" r="${w * 0.6}" fill="${p.glow('#ffd98a', 0.45)}"/>`
    : '';
  return at(
    x,
    y,
    1,
    0,
    `${glow}<g ${ink(3)} filter="url(#ink)">
<rect x="0" y="0" width="${w}" height="${h}" fill="${p.fill(wall)}"/>
<path d="M-8,2 L${w / 2},${-h * 0.55} L${w + 8},2Z" fill="${p.fill(roof)}"/>
<rect x="${w * 0.2}" y="${h * 0.25}" width="${w * 0.22}" height="${h * 0.24}" rx="3" fill="${win}"/>
<rect x="${w * 0.58}" y="${h * 0.25}" width="${w * 0.22}" height="${h * 0.24}" rx="3" fill="${win}"/>
<path d="M${w * 0.38},${h} v${-h * 0.3} a${w * 0.12},${w * 0.12} 0 0 1 ${w * 0.24},0 v${h * 0.3}" fill="${dark(wall, 0.4)}"/></g>`,
  );
}

function tree(p, x, y, s, leaf, kind = 'round') {
  const top =
    kind === 'pine'
      ? `<path d="M0,-150 L45,-70 L25,-70 L60,-10 L-60,-10 L-25,-70 L-45,-70Z" fill="${p.fill(leaf)}"/>`
      : `<circle cx="0" cy="-95" r="55" fill="${p.fill(leaf)}"/><circle cx="-38" cy="-60" r="38" fill="${p.fill(leaf)}"/><circle cx="38" cy="-62" r="40" fill="${p.fill(leaf)}"/>`;
  return at(
    x,
    y,
    s,
    0,
    `<g ${ink(3.5)} filter="url(#ink)"><rect x="-10" y="-30" width="20" height="40" rx="4" fill="${p.fill('#8a5a3c')}"/>${top}</g>`,
  );
}

function waves(p, rand, y, color, n = 3) {
  let out = '';
  for (let k = 0; k < n; k++) {
    const yy = y + k * 55;
    const c = mix(color, '#1d3f7a', k * 0.18);
    let d = `M-20,${H + 20} L-20,${yy}`;
    for (let x = -20; x < W + 40; x += 60) d += ` q15,-22 30,0 q15,22 30,0`;
    d += ` L${W + 40},${H + 20}Z`;
    out += `<path d="${d}" fill="${p.fill(c, { from: 0.3 })}" ${ink(3)} filter="url(#ink)"/>`;
    out += `<path d="M${f(40 + rand() * 400)},${yy + 18} q10,-8 20,0" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.7"/>`;
  }
  return out;
}

function castle(p, x, y, s, wall = '#e9dcc8', roof = '#d95b5b') {
  const towers = [
    [-110, 70, 150],
    [110, 70, 150],
    [0, 90, 220],
  ];
  let t = '';
  for (const [tx, w, h] of towers) {
    t += `<rect x="${tx - w / 2}" y="${-h}" width="${w}" height="${h}" fill="${p.fill(wall)}"/>
<path d="M${tx - w / 2 - 8},${-h} L${tx},${-h - w * 1.1} L${tx + w / 2 + 8},${-h}Z" fill="${p.fill(roof)}"/>
<rect x="${tx - 9}" y="${-h * 0.7}" width="18" height="26" rx="9" fill="#ffd98a"/>`;
  }
  return at(
    x,
    y,
    s,
    0,
    `<g ${ink(3.5)} filter="url(#ink)"><rect x="-150" y="-110" width="300" height="110" fill="${p.fill(wall)}"/>${t}<path d="M-28,0 v-50 a28,28 0 0 1 56,0 v50Z" fill="${dark(wall, 0.45)}"/></g>`,
  );
}

/** The ground or place along the bottom of the cover. */
export function ground(p, rand, name, sky) {
  const night = isDark(sky);
  switch (name) {
    case 'hills': {
      const g = night ? '#3c4f8a' : '#7cc36b';
      return (
        hill(p, rand, 560, mix(g, '#ffffff', 0.15), 30) +
        hill(p, rand, 650, g, 30) +
        grassTufts(rand, 660, dark(g, 0.3))
      );
    }
    case 'meadow': {
      const g = night ? '#3f5a8f' : '#86cc6a';
      return (
        hill(p, rand, 600, light(g, 0.2), 25) +
        hill(p, rand, 680, g, 20) +
        flowers(
          p,
          rand,
          640,
          22,
          night ? ['#b9a7f5', '#f6d19d', '#ffffff'] : ['#ff8fb0', '#ffd36a', '#ffffff', '#b38cff'],
        )
      );
    }
    case 'snow':
      return (
        hill(p, rand, 590, night ? '#c9d4f2' : '#f2f5ff', 30) +
        hill(p, rand, 670, night ? '#dfe6fb' : '#ffffff', 25) +
        tree(p, 70, 640, 0.6, '#3f8f6a', 'pine') +
        tree(p, 540, 620, 0.7, '#3f8f6a', 'pine')
      );
    case 'dunes':
      return hill(p, rand, 600, '#f3c98a', 50) + hill(p, rand, 690, '#e9ad6a', 40);
    case 'beach':
      return waves(p, rand, 560, '#4fb6d8', 1) + hill(p, rand, 650, '#f6dba0', 18);
    case 'sea':
      return waves(p, rand, 600, night ? '#3a5fa8' : '#4fa8d8', 3);
    case 'seabed':
      return hill(p, rand, 680, '#e9cf9a', 25) + coral(p, rand);
    case 'forest': {
      const leaf = night ? '#2f5a6a' : '#4f9f5f';
      let out = hill(p, rand, 640, night ? '#2c4a6a' : '#6ab868', 20);
      out +=
        tree(p, 40, 650, 0.9, leaf, 'pine') +
        tree(p, 560, 640, 1.0, leaf, 'pine') +
        tree(p, 120, 690, 0.7, light(leaf, 0.15)) +
        tree(p, 480, 700, 0.75, light(leaf, 0.15));
      return out + grassTufts(rand, 690, dark(leaf, 0.2), 10);
    }
    case 'town': {
      let out = hill(p, rand, 690, night ? '#3d4580' : '#9fd48a', 10);
      const walls = ['#f3d9b1', '#f7c6c0', '#cfe0f5', '#f5e6a8', '#d9c9f0'];
      const roofs = ['#d95b5b', '#5a6fc4', '#e08a3c', '#7a5aa8', '#3f9f8a'];
      for (let i = 0; i < 5; i++)
        out += house(
          p,
          rand,
          -20 + i * 128 + rand() * 20,
          600 + rand() * 30,
          90,
          90,
          walls[i],
          roofs[i],
          night,
        );
      return out;
    }
    case 'city': {
      let out = '';
      for (let i = 0; i < 7; i++) {
        const w = 70 + rand() * 30;
        const h = 160 + rand() * 160;
        const x = -10 + i * 90;
        const c = night ? mix('#2a2f6a', '#5a4b91', rand()) : mix('#c9b8e8', '#f3c9a8', rand());
        let wins = '';
        for (let yy = 20; yy < h - 20; yy += 34)
          for (let xx = 14; xx < w - 20; xx += 26)
            wins += `<rect x="${f(xx)}" y="${f(yy)}" width="12" height="16" rx="2" fill="${night && rand() < 0.6 ? '#ffd98a' : light(c, 0.4)}"/>`;
        out += at(
          x,
          H - 60 - h,
          1,
          0,
          `<g ${ink(3)} filter="url(#ink)"><rect width="${f(w)}" height="${f(h + 70)}" fill="${p.fill(c)}"/>${wins}</g>`,
        );
      }
      return out + hill(p, rand, 740, night ? '#3d4580' : '#a9b0c8', 6);
    }
    case 'castle':
      return (
        hill(p, rand, 640, night ? '#3c4f8a' : '#7cc36b', 25) +
        castle(p, 300, 650, 0.75, night ? '#b9b2d8' : '#efe3cf', night ? '#6c5cb1' : '#d95b5b') +
        hill(p, rand, 700, night ? '#34457e' : '#6ab45e', 18)
      );
    case 'clouds':
      return (
        cloud(p, rand, 80, 720, 1.4, night ? '#b8b4e8' : '#ffffff') +
        cloud(p, rand, 520, 730, 1.5, night ? '#a9a2e0' : '#fff6f0') +
        cloud(p, rand, 300, 770, 1.7, night ? '#c8c2f0' : '#ffffff')
      );
    case 'moon': {
      let out = hill(p, rand, 650, '#cfc8e8', 30);
      for (let i = 0; i < 6; i++)
        out += `<ellipse cx="${f(rand() * W)}" cy="${f(690 + rand() * 90)}" rx="${f(18 + rand() * 24)}" ry="${f(6 + rand() * 6)}" fill="#a79fd0" ${ink(2)}/>`;
      return out;
    }
    case 'room': {
      const floor = night ? '#6a4f7a' : '#d9a878';
      return (
        `<rect x="0" y="620" width="${W}" height="${H - 620}" fill="${p.fill(floor, { from: 0.15 })}"/><path d="M0,620 H${W}" ${ink(4)}/>` +
        `<ellipse cx="300" cy="720" rx="230" ry="44" fill="${night ? '#8a6fb0' : '#f2b6a0'}" opacity="0.85" ${ink(3)}/>`
      );
    }
    case 'garden':
      return (
        hill(p, rand, 640, night ? '#3f5a8f' : '#86cc6a', 15) +
        flowers(p, rand, 620, 30, ['#ff8fb0', '#ffd36a', '#ff7a7a', '#b38cff', '#ffffff']) +
        grassTufts(rand, 650, '#3f8f4a', 20)
      );
    case 'jungle': {
      let out = hill(p, rand, 650, '#5fb070', 20);
      for (let i = 0; i < 6; i++)
        out += leafFan(
          p,
          rand,
          i % 2 ? W - rand() * 80 : rand() * 80,
          560 + rand() * 200,
          '#3f9f5f',
        );
      return out;
    }
    case 'space':
      return '';
    default:
      return '';
  }
}

function coral(p, rand) {
  let out = '';
  const colors = ['#ff8fa8', '#ffb36a', '#c58cff', '#ff6f8f'];
  for (let i = 0; i < 7; i++) {
    const x = rand() * W;
    const c = pick(rand, colors);
    out += at(
      x,
      720 + rand() * 40,
      0.8 + rand() * 0.5,
      0,
      `<g ${ink(3)} filter="url(#ink)" fill="${p.fill(c)}"><path d="M-8,0 C-10,-40 -30,-50 -34,-80 C-26,-84 -20,-70 -14,-56 C-12,-80 -4,-96 6,-100 C10,-90 2,-70 4,-50 C14,-66 26,-74 34,-70 C30,-50 12,-40 10,0Z"/></g>`,
    );
  }
  for (let i = 0; i < 4; i++) {
    const x = rand() * W;
    out += `<path d="M${f(x)},${H} q-20,-80 6,-160 q20,-60 -4,-120" fill="none" stroke="#3faa7a" stroke-width="10" stroke-linecap="round" opacity="0.9" filter="url(#ink)"/>`;
  }
  return out;
}

function leafFan(p, rand, x, y, c) {
  let out = '';
  for (let i = 0; i < 4; i++) {
    const a = -60 + i * 35 + rand() * 10;
    out += `<path d="M0,0 C20,-30 30,-90 0,-130 C-30,-90 -20,-30 0,0Z" transform="rotate(${f(a)})" fill="${p.fill(light(c, i * 0.06))}" ${ink(3)}/>`;
  }
  return at(x, y, 0.9 + rand() * 0.5, 0, `<g filter="url(#ink)">${out}</g>`);
}

/** A room's back wall and window, drawn over the sky so the sky shows through the window. */
export function roomWall(
  p,
  rand,
  { night = false, wall = night ? '#4a3f86' : '#f6d6b8', windowAt = [430, 250], shelf = true } = {},
) {
  const [wx, wy] = windowAt;
  const stripes = Array.from(
    { length: 16 },
    (_, i) =>
      `<rect x="${i * 40}" y="0" width="18" height="${H}" fill="${light(wall, 0.18)}" opacity="0.55"/>`,
  ).join('');
  const dots = Array.from(
    { length: 30 },
    (_, i) =>
      `<path d="${starPath(5, 0.45)}" transform="translate(${(i % 6) * 100 + 50 + (Math.floor(i / 6) % 2) * 50} ${Math.floor(i / 6) * 120 + 60})" fill="${night ? '#f6d19d' : light(wall, 0.55)}" opacity="${night ? 0.45 : 0.8}"/>`,
  ).join('');
  const curtain = (side) => {
    const x = side < 0 ? wx - 100 : wx + 100;
    return `<path d="M${x - 34 * -side},${wy - 140} C${x + 10 * side},${wy - 40} ${x - 20 * side},${wy + 40} ${x + 6 * side},${wy + 150} L${x + 40 * side},${wy + 150} C${x + 30 * side},${wy + 40} ${x + 46 * side},${wy - 40} ${x + 40 * side},${wy - 140}Z" fill="${p.fill(night ? '#7a5ab0' : '#e98a8a')}" ${ink(3)}/><path d="M${x},${wy - 100} C${x + 6 * side},${wy} ${x},${wy + 60} ${x + 10 * side},${wy + 140}" fill="none" stroke="${dark(night ? '#7a5ab0' : '#e98a8a', 0.2)}" stroke-width="3" opacity="0.6"/>`;
  };
  const shelfSvg = shelf
    ? `<g filter="url(#ink)"><rect x="30" y="250" width="200" height="14" rx="4" fill="${p.fill('#a8743e')}" ${ink(3)}/>${[
        [44, '#e8443a', 60],
        [66, '#5a8ae0', 70],
        [88, '#ffd36a', 56],
        [108, '#3fa05a', 66],
      ]
        .map(
          ([x, c, h]) =>
            `<rect x="${x}" y="${250 - h}" width="20" height="${h}" rx="3" fill="${p.fill(c)}" ${ink(2.5)}/>`,
        )
        .join(
          '',
        )}<path d="M160,250 h44 l-6,-36 h-32Z" fill="${p.fill('#d8743a')}" ${ink(2.5)}/><path d="M182,214 C170,180 150,170 140,176 M182,214 C186,170 200,160 212,166 M182,214 C176,190 180,170 184,160" fill="none" stroke="#4f9f5f" stroke-width="7" stroke-linecap="round"/></g>`
    : '';
  return `<defs><mask id="win"><rect width="${W}" height="${H}" fill="#fff"/><path d="M${wx - 90},${wy + 100} V${wy - 20} A90,90 0 0 1 ${wx + 90},${wy - 20} V${wy + 100}Z" fill="#000"/></mask></defs>
<g mask="url(#win)"><rect width="${W}" height="${H}" fill="${p.fill(wall, { from: 0.25, to: 0.22 })}"/>${stripes}${dots}<rect x="0" y="560" width="${W}" height="70" fill="${dark(wall, 0.12)}"/><path d="M0,560 H${W}" stroke="${light(wall, 0.4)}" stroke-width="6"/></g>
<g ${ink(6)} fill="none" filter="url(#ink)"><path d="M${wx - 90},${wy + 100} V${wy - 20} A90,90 0 0 1 ${wx + 90},${wy - 20} V${wy + 100}Z" stroke="#fff6e3" stroke-width="12"/><path d="M${wx - 90},${wy + 100} V${wy - 20} A90,90 0 0 1 ${wx + 90},${wy - 20} V${wy + 100}Z"/><path d="M${wx},${wy - 110} V${wy + 100} M${wx - 90},${wy + 10} H${wx + 90}" stroke="#fff6e3" stroke-width="8"/></g>
<rect x="${wx - 110}" y="${wy + 98}" width="220" height="18" rx="6" fill="${p.fill('#fff0dc')}" ${ink(3)} filter="url(#ink)"/>
<g filter="url(#ink)">${curtain(-1)}${curtain(1)}</g>${shelfSvg}`;
}
