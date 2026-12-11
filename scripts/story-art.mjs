// Paints the home page sky and the story covers as soft, layered SVG scenes.
// Run `node scripts/story-art.mjs` after changing it; never edit the files in
// assets/art by hand. The home sky's stars twinkle on the web unless the
// reader asks for reduced motion; the covers stay still.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets/art');
mkdirSync(out, { recursive: true });

// Keep in step with src/theme/palette.ts.
const c = {
  night: '#1b1748',
  deep: '#100d33',
  twilight: '#5a46c8',
  violet: '#6c5ce7',
  lilac: '#b9a7f5',
  honey: '#f6b94a',
  peach: '#ffb59a',
  moonlight: '#fff6e3',
};

/** Seeded random numbers, so every run paints the same sky. */
function random(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n) => Number(n.toFixed(1));

/** Shared paint: grain for a brushed-paper feel and blur for glows. */
/**
 * Twinkle and float, for the home sky only: an animated SVG repaints all its
 * filters every frame, so the many covers on a shelf stay still.
 */
const motion = `<style>
.tw{animation:tw 5s ease-in-out infinite}
.tw.b{animation-delay:-1.7s;animation-duration:6.5s}
.tw.c{animation-delay:-3.1s;animation-duration:4.2s}
.fl{animation:fl 7s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){.tw,.fl{animation:none}}
</style>`;

const defs = `

<filter id="grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7"/>
  <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0"/>
</filter>
<filter id="haze" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
<radialGradient id="halo"><stop offset="0" stop-color="${c.moonlight}" stop-opacity="0.55"/><stop offset="0.45" stop-color="${c.peach}" stop-opacity="0.18"/><stop offset="1" stop-color="${c.peach}" stop-opacity="0"/></radialGradient>
<radialGradient id="ember"><stop offset="0" stop-color="#fff3c4"/><stop offset="0.35" stop-color="${c.honey}" stop-opacity="0.9"/><stop offset="1" stop-color="${c.honey}" stop-opacity="0"/></radialGradient>
<radialGradient id="moonface" cx="0.38" cy="0.35" r="0.75"><stop offset="0" stop-color="#fffaf0"/><stop offset="0.6" stop-color="#ffe6b0"/><stop offset="1" stop-color="#f3c779"/></radialGradient>`;

/** The twinkle classes, staggered so neighbours don't pulse together. */
const twinkle = (i) => ['tw', 'tw b', 'tw c'][i % 3];

/** A sky of stars: small dots, a few twinkling, a few with soft halos. */
function stars(rand, n, w, h) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const x = f(rand() * w);
    const y = f(rand() * h);
    const r = f(0.5 + rand() * rand() * 2.4);
    const cls = rand() < 0.35 ? ` class="${twinkle(i)}"` : '';
    const halo = r > 1.9 ? `<circle cx="${x}" cy="${y}" r="${f(r * 4)}" fill="url(#halo)"/>` : '';
    out.push(
      `<g${cls}>${halo}<circle cx="${x}" cy="${y}" r="${r}" fill="${c.moonlight}" opacity="${f(0.55 + rand() * 0.45)}"/></g>`,
    );
  }
  return out.join('');
}

/** A cloud bank: overlapping puffs with a lit top edge and a shadowed base. */
function clouds(rand, { y, w, puffs, r, base, light, opacity = 1, floating = false }) {
  const shapes = [];
  for (let i = 0; i < puffs; i++) {
    const cx = f((i / (puffs - 1)) * w + (rand() - 0.5) * r);
    const cy = f(y + (rand() - 0.5) * r * 0.5);
    const rr = f(r * (0.6 + rand() * 0.6));
    shapes.push({ cx, cy, rr });
  }
  const body = shapes.map((s) => `<circle cx="${s.cx}" cy="${s.cy}" r="${s.rr}"/>`).join('');
  const lit = shapes
    .map(
      (s) =>
        `<circle cx="${f(s.cx - s.rr * 0.15)}" cy="${f(s.cy - s.rr * 0.2)}" r="${f(s.rr * 0.8)}"/>`,
    )
    .join('');
  return `<g opacity="${opacity}"><g fill="${base}" filter="url(#soft)">${body}${floating ? '' : `<rect x="0" y="${y}" width="${w}" height="${r * 4}"/>`}</g><g fill="${light}" opacity="0.55" filter="url(#soft)">${lit}</g></g>`;
}

/** A glowing moon; `phase` > 0 carves a crescent. */
function moon(x, y, r, phase = 0) {
  const carve = phase
    ? `<mask id="cr${x}"><rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#fff"/><circle cx="${f(x + r * phase)}" cy="${f(y - r * 0.35)}" r="${f(r * 0.92)}" fill="#000"/></mask>`
    : '';
  return `${carve}<circle cx="${x}" cy="${y}" r="${f(r * 3.2)}" fill="url(#halo)"/>
<g ${phase ? `mask="url(#cr${x})"` : ''}><circle cx="${x}" cy="${y}" r="${r}" fill="url(#moonface)"/>
<circle cx="${f(x - r * 0.3)}" cy="${f(y + r * 0.2)}" r="${f(r * 0.16)}" fill="#e9b96a" opacity="0.35"/>
<circle cx="${f(x + r * 0.25)}" cy="${f(y + r * 0.42)}" r="${f(r * 0.1)}" fill="#e9b96a" opacity="0.3"/>
<circle cx="${f(x + r * 0.1)}" cy="${f(y - r * 0.4)}" r="${f(r * 0.08)}" fill="#e9b96a" opacity="0.3"/></g>`;
}

/** A warm light (lantern, firefly) with its glow. */
function ember(x, y, r, cls = '') {
  return `<g${cls ? ` class="${cls}"` : ''}><circle cx="${x}" cy="${y}" r="${f(r * 4)}" fill="url(#ember)" opacity="0.6"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff3c4"/></g>`;
}

/** A small four-point sparkle. */
function sparkle(x, y, s, cls = 'tw') {
  return `<path class="${cls}" d="M${x} ${f(y - s)}Q${f(x + s * 0.18)} ${f(y - s * 0.18)} ${f(x + s)} ${y}Q${f(x + s * 0.18)} ${f(y + s * 0.18)} ${x} ${f(y + s)}Q${f(x - s * 0.18)} ${f(y + s * 0.18)} ${f(x - s)} ${y}Q${f(x - s * 0.18)} ${f(y - s * 0.18)} ${x} ${f(y - s)}Z" fill="${c.moonlight}"/>`;
}

const svg = (w, h, body, { animate = false } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${animate ? motion : ''}${defs}<clipPath id="frame"><rect width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#frame)">${body}<rect width="${w}" height="${h}" filter="url(#grain)"/></g></svg>\n`;

/** Vertical sky gradient from stops. */
function sky(id, stops) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops
    .map(([o, col]) => `<stop offset="${o}" stop-color="${col}"/>`)
    .join('')}</linearGradient>`;
}

const W = 300;
const H = 400;

const scenes = {
  // The home page's window onto the night: nebula, moon, and a glowing book on the clouds.
  'home-sky': (() => {
    const w = 1200;
    const h = 700;
    const rand = random(11);
    return svg(
      w,
      h,
      `<defs>${sky('s', [
        [0, c.deep],
        [0.55, c.night],
        [1, c.twilight],
      ])}<radialGradient id="page" cx="0.5" cy="0.2" r="0.9"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f2dcb6"/></radialGradient></defs>
<rect width="${w}" height="${h}" fill="url(#s)"/>
<g filter="url(#haze)" opacity="0.75">
  <ellipse cx="300" cy="260" rx="320" ry="120" fill="${c.violet}" opacity="0.55" transform="rotate(-18 300 260)"/>
  <ellipse cx="700" cy="200" rx="380" ry="90" fill="${c.lilac}" opacity="0.25" transform="rotate(-12 700 200)"/>
  <ellipse cx="880" cy="420" rx="260" ry="140" fill="${c.peach}" opacity="0.22"/>
  <ellipse cx="160" cy="520" rx="240" ry="120" fill="#8e5bd6" opacity="0.35"/>
</g>
${stars(rand, 230, w, h * 0.8)}
${moon(905, 150, 70, 0.42)}
${clouds(rand, { y: 600, w, puffs: 14, r: 80, base: '#3a2c86', light: '#7d68d8', opacity: 0.9 })}
${clouds(rand, { y: 660, w, puffs: 16, r: 70, base: '#4a3699', light: '#b79cf0' })}
<g class="fl">
  <ellipse cx="600" cy="590" rx="150" ry="22" fill="url(#ember)" opacity="0.45" filter="url(#glow)"/>
  <path d="M600 600 Q530 560 460 575 L470 520 Q535 505 600 545Z" fill="url(#page)"/>
  <path d="M600 600 Q670 560 740 575 L730 520 Q665 505 600 545Z" fill="url(#page)"/>
  <path d="M600 545 L600 600" stroke="#d9b98a" stroke-width="2"/>
  <path d="M490 545 Q540 535 585 552 M492 560 Q540 550 585 567 M715 545 Q665 535 615 552 M713 560 Q665 550 615 567" stroke="#d9b98a" stroke-width="2" fill="none" opacity="0.7"/>
  <ellipse cx="600" cy="520" rx="110" ry="60" fill="url(#ember)" opacity="0.35"/>
  ${sparkle(555, 495, 10)}${sparkle(645, 480, 13, 'tw b')}${sparkle(600, 460, 8, 'tw c')}${sparkle(695, 505, 7)}${sparkle(510, 485, 6, 'tw b')}
</g>`,
      { animate: true },
    );
  })(),

  // Bedtime: a winding path of lanterns under a big moon.
  'moonlit-lantern-path': (() => {
    const rand = random(21);
    const path = [
      [150, 395],
      [118, 360],
      [168, 330],
      [196, 300],
      [150, 280],
      [130, 262],
      [168, 248],
    ];
    return svg(
      W,
      H,
      `<defs>${sky('s', [
        [0, c.deep],
        [0.6, '#2e2470'],
        [1, '#6a4fb8'],
      ])}</defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
<ellipse cx="150" cy="210" rx="190" ry="70" fill="${c.violet}" opacity="0.35" filter="url(#haze)"/>
${stars(rand, 70, W, 240)}
${moon(205, 110, 46)}
<path d="M0 270 Q80 230 160 252 T300 240 V400 H0Z" fill="#2a2166"/>
<path d="M0 310 Q90 280 170 300 T300 290 V400 H0Z" fill="#221b57"/>
<path d="M90 400 C70 360 200 345 172 312 C150 292 128 278 158 252 L166 252 C142 278 166 292 186 312 C222 350 120 362 200 400Z" fill="#f0d9a8" opacity="0.3" filter="url(#soft)"/>
${path.map(([x, y], i) => ember(x + (i % 2 ? 26 : -26), y - 8, f(4 - i * 0.35), i % 2 ? 'tw b' : 'tw')).join('')}
<path d="M0 360 Q70 340 120 365 T300 350 V400 H0Z" fill="#17123f"/>`,
    );
  })(),

  // Bedtime: a sleepy star tucked into a cloud bed.
  'sleepy-star': (() => {
    const rand = random(33);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 === 0 ? 70 : 36;
      pts.push(`${f(150 + rr * Math.cos(a))},${f(225 + rr * Math.sin(a))}`);
    }
    return svg(
      W,
      H,
      `<defs>${sky('s', [
        [0, c.deep],
        [1, '#3b2c8c'],
      ])}<radialGradient id="st" cx="0.4" cy="0.35"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="${c.honey}"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
${stars(rand, 80, W, 300)}
<circle cx="150" cy="225" r="120" fill="url(#halo)"/>
<g class="fl"><polygon points="${pts.join(' ')}" fill="url(#st)" stroke="#ffd98a" stroke-width="10" stroke-linejoin="round"/>
<path d="M128 222 q8 7 16 0 M158 222 q8 7 16 0" stroke="#7a4b1e" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M141 240 q10 7 20 0" stroke="#7a4b1e" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="122" cy="236" r="7" fill="${c.peach}" opacity="0.6"/><circle cx="180" cy="236" r="7" fill="${c.peach}" opacity="0.6"/>
<text x="196" y="170" font-family="Fredoka, sans-serif" font-size="18" fill="${c.moonlight}" opacity="0.8">z</text><text x="210" y="150" font-family="Fredoka, sans-serif" font-size="13" fill="${c.moonlight}" opacity="0.6">z</text></g>
${clouds(rand, { y: 330, w: W, puffs: 7, r: 48, base: '#5b45b0', light: '#c9b4ff' })}
<path d="M30 262 Q150 236 270 262 Q282 330 270 400 H30 Q18 330 30 262Z" fill="#8f73d9" filter="url(#soft)"/>
<path d="M30 262 Q150 236 270 262 L272 280 Q150 254 28 280Z" fill="#c9b4ff"/>
<path d="M40 300 Q150 276 260 300 M40 340 Q150 316 260 340" stroke="#e6d9ff" stroke-width="3" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>`,
    );
  })(),

  // Bedtime: the jade rabbit in the moon garden (a Mid-Autumn tale).
  'jade-rabbit': (() => {
    const rand = random(45);
    return svg(
      W,
      H,
      `<defs>${sky('s', [
        [0, '#0c1a3a'],
        [1, '#2a3b7a'],
      ])}</defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
${stars(rand, 60, W, H)}
${moon(150, 175, 105)}
<g fill="#cfe9dc" opacity="0.92">
  <ellipse cx="160" cy="215" rx="42" ry="32"/>
  <circle cx="122" cy="188" r="22"/>
  <ellipse cx="112" cy="150" rx="7" ry="26" transform="rotate(-12 112 150)"/>
  <ellipse cx="128" cy="148" rx="7" ry="25" transform="rotate(8 128 148)"/>
  <circle cx="200" cy="222" r="10"/>
</g>
<circle cx="116" cy="186" r="2.5" fill="#2a3b7a"/>
<rect x="88" y="228" width="16" height="26" rx="5" fill="#a9d4c0"/><rect x="84" y="224" width="24" height="7" rx="3" fill="#cfe9dc"/>
${clouds(rand, { y: 330, w: W, puffs: 6, r: 52, base: '#26305f', light: '#6f7fc7' })}
${[60, 110, 190, 245].map((x, i) => ember(x, 300 + (i % 2) * 22, 2.5, i % 2 ? 'tw c' : 'tw')).join('')}`,
    );
  })(),

  // Bedtime: a gentle whale swimming through the starry sea.
  'star-whale': (() => {
    const rand = random(57);
    return svg(
      W,
      H,
      `<defs>${sky('s', [
        [0, c.deep],
        [0.65, '#1f2b6e'],
        [1, '#0f1a48'],
      ])}<linearGradient id="wh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa6ff"/><stop offset="1" stop-color="#4a56b8"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
${stars(rand, 90, W, 260)}
<path d="M30 120 Q120 90 170 150 T290 170" stroke="${c.moonlight}" stroke-width="2" fill="none" opacity="0.35" stroke-dasharray="1 7" stroke-linecap="round"/>
<g class="fl">
<path d="M70 200 C70 160 140 140 200 160 C230 170 245 185 255 175 L280 150 L272 192 L290 215 L258 205 C240 230 160 250 110 238 C85 232 70 220 70 200Z" fill="url(#wh)"/>
<path d="M80 212 C120 235 190 236 240 214" stroke="#d6defc" stroke-width="10" fill="none" opacity="0.55" stroke-linecap="round"/>
<circle cx="108" cy="192" r="4" fill="#1b1748"/><path d="M100 206 q10 6 20 0" stroke="#1b1748" stroke-width="2.5" fill="none" stroke-linecap="round"/>
${sparkle(118, 140, 7)}${sparkle(132, 118, 5, 'tw b')}${sparkle(104, 122, 4, 'tw c')}
</g>
<rect x="0" y="290" width="${W}" height="110" fill="#14205a"/>
${[300, 318, 336, 356, 378].map((y, i) => `<path d="M${10 + i * 7} ${y} Q150 ${y - 8} ${290 - i * 7} ${y}" stroke="#6e86e8" stroke-width="2" fill="none" opacity="${f(0.45 - i * 0.07)}"/>`).join('')}
<ellipse cx="170" cy="320" rx="50" ry="6" fill="${c.moonlight}" opacity="0.15" filter="url(#soft)"/>`,
    );
  })(),

  // Daytime: a rainbow kite over a dawn meadow.
  'rainbow-kite': (() => {
    const rand = random(69);
    const flowers = Array.from(
      { length: 28 },
      () =>
        `<circle cx="${f(rand() * W)}" cy="${f(320 + rand() * 75)}" r="${f(2 + rand() * 2.5)}" fill="${[c.peach, '#fff1a8', '#f7a6c8', c.moonlight][Math.floor(rand() * 4)]}"/>`,
    ).join('');
    return svg(
      W,
      H,
      `<defs>${sky('s', [
        [0, '#9fc8ff'],
        [0.6, '#ffe1c7'],
        [1, '#fff3dc'],
      ])}</defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
<circle cx="60" cy="90" r="40" fill="#fff1b8"/><circle cx="60" cy="90" r="90" fill="url(#ember)" opacity="0.45"/>
${['#ff9f9f', '#ffc98a', '#fff1a0', '#a8e6b5', '#9fc8ff', '#c3a8f5'].map((col, i) => `<path d="M-20 330 A190 190 0 0 1 320 330" stroke="${col}" stroke-width="9" fill="none" opacity="0.5" transform="translate(0 ${i * 9})"/>`).join('')}
${clouds(rand, { y: 150, w: W, puffs: 8, r: 20, base: '#ffffff', light: '#fff8ec', opacity: 0.8, floating: true })}
<path d="M0 300 Q90 270 170 292 T300 280 V400 H0Z" fill="#a7d8a0"/>
<path d="M0 340 Q110 310 200 335 T300 330 V400 H0Z" fill="#86c58a"/>
${flowers}
<g class="fl"><path d="M205 70 L240 115 L205 175 L170 115Z" fill="#ff9f9f"/><path d="M205 70 L240 115 L205 115Z" fill="#ffc98a"/><path d="M170 115 L205 115 L205 175Z" fill="#9fc8ff"/><path d="M205 115 L240 115 L205 175Z" fill="#c3a8f5"/>
<path d="M205 175 C190 210 225 230 200 260 C185 280 200 300 190 320" stroke="#5a46c8" stroke-width="2" fill="none"/>
${[210, 240, 270].map((y, i) => `<path d="M${196 + (i % 2) * 6} ${y} l-8 -5 l0 10z" fill="${['#fff1a0', '#a8e6b5', '#ff9f9f'][i]}"/>`).join('')}</g>`,
    );
  })(),

  // Daytime: a picnic among fireflies at golden hour.
  'firefly-forest': (() => {
    const rand = random(81);
    const trees = [20, 75, 230, 285]
      .map(
        (x, i) =>
          `<rect x="${x - 9}" y="${150 + (i % 2) * 20}" width="18" height="260" fill="#6b4a3a"/><circle cx="${x}" cy="${130 + (i % 2) * 20}" r="${f(52 + rand() * 18)}" fill="${i % 2 ? '#4f8a5c' : '#5f9e68'}"/><circle cx="${x - 14}" cy="${112 + (i % 2) * 20}" r="${f(28 + rand() * 10)}" fill="#8cc48a" opacity="0.7"/>`,
      )
      .join('');
    const flies = Array.from({ length: 16 }, (_, i) =>
      ember(f(40 + rand() * 220), f(140 + rand() * 170), f(1.6 + rand() * 1.6), twinkle(i)),
    ).join('');
    return svg(
      W,
      H,
      `<defs>${sky('s', [
        [0, '#ffcf9a'],
        [0.7, '#ffe8c4'],
        [1, '#f6dcae'],
      ])}</defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
<circle cx="150" cy="190" r="120" fill="url(#ember)" opacity="0.5"/>
${trees}
<path d="M0 320 Q150 295 300 320 V400 H0Z" fill="#7fb877"/>
<g transform="translate(150 345) skewX(-25)">
  <rect x="-60" y="-18" width="120" height="36" fill="#ff9f9f"/>
  ${[-45, -15, 15, 45].map((x) => `<rect x="${x - 7.5}" y="-18" width="15" height="36" fill="${c.moonlight}" opacity="0.55"/>`).join('')}
</g>
<rect x="120" y="318" width="22" height="16" rx="4" fill="#c98b4a"/><path d="M122 318 q9 -12 18 0" stroke="#8a5a2b" stroke-width="2" fill="none"/>
<circle cx="172" cy="328" r="7" fill="#ff7b6b"/><circle cx="184" cy="331" r="6" fill="#ffc98a"/>
${flies}`,
    );
  })(),
};

for (const [name, body] of Object.entries(scenes)) {
  writeFileSync(join(out, `${name}.svg`), body);
}
console.log(`Painted ${Object.keys(scenes).length} scenes into assets/art.`);
