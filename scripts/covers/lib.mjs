// Shared paint for the story covers: colors, seeded randomness, gradients and
// the filters that make flat shapes look hand-painted (wobbly ink, paper grain,
// watercolor washes).

export const W = 600;
export const H = 800;
export const INK = '#2b1f3f';

/** Rounds to one decimal, to keep the SVG small. */
export const f = (n) => Math.round(n * 10) / 10;

/** Seeded random numbers, so every run paints the same picture. */
export function random(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

function toRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function toHex([r, g, b]) {
  return `#${[r, g, b]
    .map((v) =>
      Math.max(0, Math.min(255, Math.round(v)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}
/** Mixes two colors; t = 0 gives a, 1 gives b. */
export function mix(a, b, t) {
  const x = toRgb(a);
  const y = toRgb(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
}
export const light = (c, t = 0.35) => mix(c, '#fffaf0', t);
export const dark = (c, t = 0.3) => mix(c, '#24163a', t);

/**
 * Collects the gradients a picture uses, so each shape can ask for a soft
 * painted fill by its colors and get a reused id back.
 */
export class Paint {
  constructor() {
    this.defs = new Map();
  }
  #add(key, body) {
    if (!this.defs.has(key)) {
      const id = `g${this.defs.size}`;
      this.defs.set(key, { id, svg: body(id) });
    }
    return `url(#${this.defs.get(key).id})`;
  }
  /** A top-lit fill: lighter above, deeper below, or toward the bottom right with diagonal. */
  fill(c, { from = 0.32, to = 0.22, diagonal = false } = {}) {
    const x2 = diagonal ? 1 : 0;
    return this.#add(
      `l${c}${from}${to}${diagonal}`,
      (id) =>
        `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="1"><stop offset="0" stop-color="${light(c, from)}"/><stop offset="0.55" stop-color="${c}"/><stop offset="1" stop-color="${dark(c, to)}"/></linearGradient>`,
    );
  }
  /** A sky or wash running through several colors from top to bottom. */
  ramp(colors, horizontal = false) {
    return this.#add(`r${colors.join()}${horizontal}`, (id) => {
      const stops = colors
        .map((c, i) => `<stop offset="${f(i / (colors.length - 1))}" stop-color="${c}"/>`)
        .join('');
      return `<linearGradient id="${id}" x1="0" y1="0" x2="${horizontal ? 1 : 0}" y2="${horizontal ? 0 : 1}">${stops}</linearGradient>`;
    });
  }
  /** A round glow, bright in the middle and fading out. */
  glow(c, strength = 0.8) {
    return this.#add(
      `gl${c}${strength}`,
      (id) =>
        `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${strength}"/><stop offset="0.45" stop-color="${c}" stop-opacity="${f(strength * 0.35)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`,
    );
  }
  /** A ball lit from the upper left. */
  ball(c) {
    return this.#add(
      `b${c}`,
      (id) =>
        `<radialGradient id="${id}" cx="0.36" cy="0.32" r="0.78"><stop offset="0" stop-color="${light(c, 0.55)}"/><stop offset="0.5" stop-color="${c}"/><stop offset="1" stop-color="${dark(c, 0.3)}"/></radialGradient>`,
    );
  }
  toString() {
    return [...this.defs.values()].map((d) => d.svg).join('');
  }
}

/**
 * Filters: `ink` wobbles outlines like a hand-drawn pen line, `wash` breaks a
 * shape's edge like watercolor, `paper` adds grain, `blur*` soften glows.
 */
export function filters(seed) {
  return `
<filter id="ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${seed % 97}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/><feOffset in="b" dx="-9" dy="-11" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="edge"/><feFlood flood-color="#2b1f5f" flood-opacity="0.32"/><feComposite in2="edge" operator="in" result="shade"/><feOffset in="b" dx="7" dy="9" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="edge2"/><feFlood flood-color="#fff6e3" flood-opacity="0.38"/><feComposite in2="edge2" operator="in" result="lit"/><feMerge result="m"><feMergeNode in="d"/><feMergeNode in="shade"/><feMergeNode in="lit"/></feMerge><feComposite in="m" in2="d" operator="in"/></filter>
<filter id="wash" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="${(seed % 89) + 3}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="6"/></filter>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="11" result="t"/><feColorMatrix in="t" values="0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0 0.35  0 0 0 0.9 -0.35"/></filter>
<filter id="fibers" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.04 0.25" numOctaves="2" seed="5" result="t"/><feColorMatrix in="t" values="0 0 0 0 1  0 0 0 0 0.97  0 0 0 0 0.9  0 0 0 0.6 -0.25"/></filter>
<filter id="blur4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="blur12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="blur30" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>`;
}

/** Ink outline attributes for a shape. */
export const ink = (w = 4) =>
  `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/** Places a drawing (made around 0,0) at x, y with a scale and tilt. */
export const at = (x, y, s = 1, r = 0, body = '') =>
  `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s !== 1 ? ` scale(${f(s * 100) / 100})` : ''}">${body}</g>`;

/** A five-point star path around 0,0. */
export function starPath(r, inner = 0.48, points = 5) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 ? r * inner : r;
    const a = (Math.PI * i) / points - Math.PI / 2;
    pts.push(`${f(Math.cos(a) * rr)},${f(Math.sin(a) * rr)}`);
  }
  return `M${pts.join('L')}Z`;
}

/** A soft rounded blob path through n points around 0,0. */
export function blobPath(rand, r, n = 7, wobble = 0.18) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n;
    const rr = r * (1 - wobble + rand() * wobble * 2);
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    if (i === 0) d += `M${f(p1[0])},${f(p1[1])}`;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return `${d}Z`;
}

/** Picks one item of a list with a seeded random function. */
export const pick = (rand, list) => list[Math.floor(rand() * list.length)];
