// The pen the kids are drawn with: smooth curves through points, tapered ink
// lines, locks of hair, and soft cel shading. A drawing is a list of marks.
// Rendered once per colour as a white mask, and once as everything that goes
// over the colours (light, shade and ink), so the app can tint it.
import { Buffer } from 'node:buffer';

import { Resvg } from '@resvg/resvg-js';

export const ink = '#2A1722';
export const dusk = '#3B1D4F';
export const glow = '#FFF2D6';

const f = (n) => Math.round(n * 100) / 100;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const len = (a) => Math.hypot(a[0], a[1]);

/** The Bézier pieces of a smooth curve through points. A point's third value, 1, makes it a corner. */
function pieces(pts, closed) {
  const n = pts.length;
  const at = (i) => pts[closed ? (i + n) % n : Math.min(n - 1, Math.max(0, i))];
  const tangent = (i) => {
    const [a, b] = [at(i - 1), at(i + 1)];
    const d = sub(b, a);
    const l = len(d) || 1;
    return [d[0] / l, d[1] / l];
  };
  const out = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p, q] = [at(i), at(i + 1)];
    const l = len(sub(q, p)) / 3;
    const end = (j, from, to, sign) => {
      if (at(j)[2] || (!closed && (j === 0 || j === n - 1)))
        return [from[0] + (to[0] - from[0]) / 3, from[1] + (to[1] - from[1]) / 3];
      const t = tangent(j);
      return [from[0] + sign * t[0] * l, from[1] + sign * t[1] * l];
    };
    out.push([p, end(i, p, q, 1), end(i + 1, q, p, -1), q]);
  }
  return out;
}

/** A smooth path through points. */
export function through(pts, closed = true) {
  const ps = pieces(pts, closed);
  return (
    `M${f(ps[0][0][0])} ${f(ps[0][0][1])}` +
    ps.map(([, a, b, q]) => `C${[...a, ...b, q[0], q[1]].map(f).join(' ')}`).join('') +
    (closed ? 'Z' : '')
  );
}

/** Points sampled along a smooth curve. */
export function sample(pts, count = 32) {
  const ps = pieces(pts, false);
  const out = [];
  for (let i = 0; i <= count; i++) {
    const t = (i / count) * ps.length;
    const k = Math.min(ps.length - 1, Math.floor(t));
    const u = t - k;
    const [p, a, b, q] = ps[k];
    const v = 1 - u;
    out.push(
      [0, 1].map(
        (c) => v ** 3 * p[c] + 3 * v * v * u * a[c] + 3 * v * u * u * b[c] + u ** 3 * q[c],
      ),
    );
  }
  return out;
}

const polygon = (pts) => `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z`;

/** A band along a curve whose half-width at 0..1 is `wide(t)`. */
export function band(pts, wide, count = 32) {
  const s = sample(pts, count);
  const [left, right] = [[], []];
  s.forEach((p, i) => {
    const d = sub(s[Math.min(count, i + 1)], s[Math.max(0, i - 1)]);
    const l = len(d) || 1;
    const w = wide(i / count);
    left.push([p[0] + (d[1] / l) * w, p[1] - (d[0] / l) * w]);
    right.push([p[0] - (d[1] / l) * w, p[1] + (d[0] / l) * w]);
  });
  return { d: polygon([...left, ...right.reverse()]), left, right: right.reverse(), spine: s };
}

/** A pen line, thick in the middle and thin at its ends; `from`/`to` set how thin. */
export const stroke = (pts, w = 1.4, { from = 0.15, to = 0.1, color = ink, opacity = 1 } = {}) => ({
  over: true,
  svg: `<path d="${band(pts, (t) => (w / 2) * (t < 0.5 ? from + (1 - from) * Math.sin(Math.PI * t) : to + (1 - to) * Math.sin(Math.PI * t))).d}" fill="${color}" opacity="${opacity}"/>`,
});

/** A shape of one colour. `role` is a colour the app picks; `fill` is a fixed one. */
export const shape = (points, o = {}) => ({
  d: typeof points === 'string' ? points : through(points, true),
  line: 1.7,
  shade: 1,
  light: 1,
  size: 7,
  ...o,
});

/** A lock of hair along a spine, `w` its half-width, ending in a point. */
export function lock(spine, w, { base = 0.75, belly = 0.3, tip = 1.5, ...o } = {}) {
  const wide = (t) =>
    t < belly
      ? w * (base + (1 - base) * Math.sin((t / belly) * (Math.PI / 2)))
      : w * (1 - ((t - belly) / (1 - belly)) ** tip);
  const b = band(spine, wide, 36);
  return { ...shape(b.d, { size: Math.min(6, w * 0.45) }), band: b, ...o };
}

/** The box a path's points lie in. */
export function bounds(d) {
  const n = d.match(/-?[\d.]+/g).map(Number);
  const [xs, ys] = [0, 1].map((k) => n.filter((_, i) => i % 2 === k));
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(Math.round);
}

let ids = 0;
/** Light and shade inside a shape: the shape itself, slid away from the light, leaves a rim dark. */
function form(d, { shade = 1, light = 1, size = 7 }) {
  const id = `c${ids++}`;
  const [x0, y0, x1, y1] = bounds(d);
  const rim = (x, y, color, opacity, blur) =>
    opacity > 0
      ? `<path d="M${x0 - 20} ${y0 - 20}H${x1 + 20}V${y1 + 20}H${x0 - 20}Z ${d}" fill-rule="evenodd" transform="translate(${f(x)} ${f(y)})" fill="${color}" opacity="${f(opacity)}" ${blur ? `filter="url(#b${blur})"` : ''}/>`
      : '';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">
    ${rim(-size * 0.75, -size * 0.6, dusk, 0.2 * shade, 0)}
    ${rim(-size * 1.3, -size, dusk, 0.2 * shade, 4)}
    ${rim(size * 0.7, size * 0.8, glow, 0.34 * light, 3)}</g>`;
}

/** Marks seen only inside a shape. */
export const inside = (points, marks) => ({ within: shape(points).d, marks });

/** A soft shadow that something drops, inside whatever it is `inside`. */
export const cast = (points, { opacity = 0.32, blur = 2, color = dusk } = {}) => ({
  over: true,
  svg: `<path d="${typeof points === 'string' ? points : through(points)}" fill="${color}" opacity="${opacity}" ${blur ? `filter="url(#b${blur})"` : ''}/>`,
});
export const shine = (points, opacity = 0.4, blur = 0) =>
  cast(points, { opacity, blur, color: glow });
export const raw = (svg) => ({ over: true, svg });

/** Shapes that make one thing, such as hair: one outline around them all, each shaded over the last. */
export const group = (shapes, o = {}) => ({ shapes, line: 1.75, drop: 0.3, ...o });

function draw(mark, paint, over) {
  if (Array.isArray(mark)) return mark.map((m) => draw(m, paint, over)).join('');
  if (!mark) return '';
  if (mark.within) {
    const id = `c${ids++}`;
    return `<clipPath id="${id}"><path d="${mark.within}"/></clipPath><g clip-path="url(#${id})">${draw(mark.marks, paint, over)}</g>`;
  }
  if (mark.move) return `<g transform="${mark.move}">${draw(mark.marks, paint, over)}</g>`;
  if (mark.over) return over ? mark.svg : '';
  if (mark.shapes) {
    const all = mark.shapes.filter(Boolean);
    const outline =
      over && mark.line
        ? all
            .map(
              (s) =>
                `<path d="${s.d}" fill="${ink}" stroke="${ink}" stroke-width="${mark.line * 2}" stroke-linejoin="round"/>`,
            )
            .join('')
        : '';
    return (
      outline +
      all
        .map((s, i) => {
          const role = s.fill ? undefined : (s.role ?? mark.role);
          const fill = paint(role, s.fill);
          let out = '';
          if (over && i && s.drop !== 0) {
            const id = `c${ids++}`;
            out += `<clipPath id="${id}">${all
              .slice(0, i)
              .map((b) => `<path d="${b.d}"/>`)
              .join(
                '',
              )}</clipPath><g clip-path="url(#${id})"><path d="${s.d}" transform="translate(1.6 3)" fill="${dusk}" opacity="${mark.drop}" filter="url(#b2)"/></g>`;
          }
          out += `<path d="${s.d}" fill="${fill}" ${over ? '' : `stroke="${fill}" stroke-width=".8"`}/>`;
          if (!over) return out;
          out += form(s.d, { size: 5, ...s });
          if (s.band && s.edge !== 0) {
            const from = s.edge ?? 0.3;
            const cut = (side) => side.slice(Math.floor(side.length * from));
            for (const side of [s.band.left, s.band.right])
              out += stroke(cut(side), 1.5, { from: 0, to: 0.7 }).svg;
          }
          return out;
        })
        .join('')
    );
  }
  const fill = paint(mark.role, mark.fill);
  if (!over) return `<path d="${mark.d}" fill="${fill}" stroke="${fill}" stroke-width=".8"/>`;
  return (
    `<path d="${mark.d}" fill="${fill}"${mark.veil ? ` opacity="${mark.veil}"` : ''}/>` +
    form(mark.d, mark) +
    (mark.line
      ? `<path d="${mark.d}" fill="none" stroke="${ink}" stroke-width="${mark.line}" stroke-linejoin="round" stroke-linecap="round"/>`
      : '')
  );
}

const defs = `<defs>${[1, 2, 3, 4, 8]
  .map(
    (b) =>
      `<filter id="b${b}" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="${b}"/></filter>`,
  )
  .join(
    '',
  )}<linearGradient id="gold" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#FFE9AE"/><stop offset=".5" stop-color="#F5C15E"/><stop offset="1" stop-color="#CF8B37"/></linearGradient></defs>`;

function pixels(body, [x, y, w, h], scale, back) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * scale)}" height="${Math.round(h * scale)}" viewBox="${x} ${y} ${w} ${h}">${defs}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${back}"/>${body}</svg>`;
  const image = new Resvg(svg).render();
  return { p: image.pixels, w: image.width, h: image.height };
}

/** A colour's white mask, as RGBA. */
export function maskOf(marks, role, box, scale) {
  const { p, w, h } = pixels(
    draw(marks, (r) => (r === undefined ? 'none' : r === role ? '#fff' : '#000'), false),
    box,
    scale,
    '#000',
  );
  const out = Buffer.alloc(p.length);
  for (let i = 0; i < p.length; i += 4) {
    out[i] = out[i + 1] = out[i + 2] = 255;
    out[i + 3] = p[i];
  }
  return { p: out, w, h };
}

/**
 * All that goes over the colours, as RGBA. Drawn over white colours and again
 * over black ones: where the two differ, the colour shows through.
 */
export function overlayOf(marks, box, scale) {
  const [white, black] = ['#fff', '#000'].map((base) =>
    pixels(
      draw(marks, (r, fill) => (r === undefined ? (fill ?? 'none') : base), true),
      box,
      scale,
      base,
    ),
  );
  const out = Buffer.alloc(white.p.length);
  for (let i = 0; i < out.length; i += 4) {
    const through =
      (white.p[i] -
        black.p[i] +
        white.p[i + 1] -
        black.p[i + 1] +
        white.p[i + 2] -
        black.p[i + 2]) /
      765;
    const a = Math.min(1, Math.max(0, 1 - through));
    if (a < 0.008) continue;
    for (let c = 0; c < 3; c++) out[i + c] = Math.min(255, Math.round(black.p[i + c] / a));
    out[i + 3] = Math.round(a * 255);
  }
  return { p: out, w: white.w, h: white.h };
}

/** A picture in full colour, for looking at while drawing. */
export function look(marks, colors, box, scale, back = '#4A50AA') {
  const body = draw(marks, (r, fill) => (r === undefined ? (fill ?? 'none') : colors[r]), true);
  const [x, y, w, h] = box;
  return new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="${x} ${y} ${w} ${h}">${defs}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${back}"/>${body}</svg>`,
  )
    .render()
    .asPng();
}
