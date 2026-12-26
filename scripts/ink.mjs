// The lines, leaves and gold that the scripts drawing Lullumi's fairy-tale art share.
// Shapes with a `line` get an ink edge that wide; 0 leaves them soft.

export const ink = '#4a3560';
export const f = (n) => n.toFixed(1);
export const lerp = (a, b, t) => a + (b - a) * t;

/** Small random numbers that come out the same on every run. */
export function seeded(seed) {
  let s = seed;
  return (low = 0, high = 1) => {
    s = (s * 16807) % 2147483647;
    return low + (s / 2147483647) * (high - low);
  };
}

export const path = (points) => `M${points.map((p) => p.map(f).join(' ')).join(' L')}`;

/** A brush stroke along `points` that is `width(u)` wide at `u` (0 to 1), inked round the edge. */
export function ribbon(points, width, fill, line = 3) {
  const left = [];
  const right = [];
  points.forEach(([x, y], i) => {
    const [px, py] = points[Math.max(0, i - 1)];
    const [nx, ny] = points[Math.min(points.length - 1, i + 1)];
    const len = Math.hypot(nx - px, ny - py) || 1;
    const w = width(i / (points.length - 1)) / 2;
    left.push([x - ((ny - py) / len) * w, y + ((nx - px) / len) * w]);
    right.unshift([x + ((ny - py) / len) * w, y - ((nx - px) / len) * w]);
  });
  return `<path d="${path([...left, ...right])}Z" fill="${fill}" stroke="${ink}" stroke-width="${line}" stroke-linejoin="round"/>`;
}

/** A line winding in from the edge of a circle to its middle. */
export function spiral(x, y, r, start, spin, turns = 1.5) {
  return Array.from({ length: 50 }, (_, i) => {
    const u = i / 49;
    const a = start + spin * u * turns * 2 * Math.PI;
    const rr = r * (1 - u) ** 0.9 + r * 0.05;
    return [x + Math.cos(a) * rr, y + Math.sin(a) * rr];
  });
}

export const stroke = (d, width, color = ink, opacity = 1, cap = 'round') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="${cap}" stroke-linejoin="round" opacity="${opacity}"/>`;

export const twinkle = (x, y, r, color = '#fff8dc', o = 1) =>
  `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${color}" opacity="${o}"/>`;

export function star(x, y, r, turn = 0, line = 2.6) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2 + turn;
    const k = i % 2 ? r * 0.48 : r;
    return [x + Math.cos(a) * k, y + Math.sin(a) * k];
  });
  return `<path d="${path(points)}Z" fill="url(#gold)" stroke="${ink}" stroke-width="${line}" stroke-linejoin="round"/>`;
}

export function leaf(x, y, deg, s, tone = 'leaf', line = 3.2) {
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)}) scale(${f(s * 100)}e-2)">
    ${line ? stroke('M-26 6 Q-12 6 2 0', 4 + line * 1.25) : ''}${stroke('M-26 6 Q-12 6 2 0', 4, '#5da36c')}
    <path d="M0 0 C-14 -34 22 -58 58 -44 C92 -32 112 -14 138 4 C108 14 92 38 56 44 C20 50 -12 32 0 0Z" fill="url(#${tone})" stroke="${ink}" stroke-width="${line}" stroke-linejoin="round"/>
    <path d="M0 0 C40 -6 90 -4 138 4 C108 14 92 38 56 44 C20 50 -12 32 0 0Z" fill="#1f5a62" opacity=".17"/>
    ${stroke('M4 0 C40 -6 86 -4 124 3 M28 -3 Q38 -22 54 -32 M54 -5 Q66 -20 82 -26 M80 -3 Q90 -12 100 -15 M28 -1 Q40 16 54 28 M54 -2 Q66 12 80 22 M80 0 Q90 8 100 12', 2.2, '#eaf8cf', 0.85)}
  </g>`;
}

export function blossom(x, y, r, turn, color, line = 2.4) {
  const petals = Array.from({ length: 5 }, (_, i) => {
    const a = turn + (i * 2 * Math.PI) / 5;
    return `<ellipse cx="${f(x + Math.cos(a) * r * 0.62)}" cy="${f(y + Math.sin(a) * r * 0.62)}" rx="${f(r * 0.56)}" ry="${f(r * 0.44)}" transform="rotate(${f((a * 180) / Math.PI)} ${f(x + Math.cos(a) * r * 0.62)} ${f(y + Math.sin(a) * r * 0.62)})" fill="${color}" stroke="${ink}" stroke-width="${line}"/>`;
  }).join('');
  return `${petals}<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.32)}" fill="url(#gold)" stroke="${ink}" stroke-width="${line * 0.9}"/>`;
}

/** The gradients these shapes are filled with; put them in the drawing's <defs>. */
export const inkDefs = `
  <linearGradient id="gold" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#ffefb0"/><stop offset=".5" stop-color="#f6bf52"/><stop offset="1" stop-color="#cf8a32"/></linearGradient>
  <linearGradient id="leaf" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#4f9f74"/><stop offset="1" stop-color="#a5d987"/></linearGradient>
  <linearGradient id="lime" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#7dbb5f"/><stop offset="1" stop-color="#d3ec94"/></linearGradient>`;
