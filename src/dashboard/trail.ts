import { alongPath, type MapLayout, type Spot } from './orbit';

const line = (spots: readonly Spot[]) =>
  spots.map(({ x, y }, i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

const star = (x: number, y: number, r: number) => {
  const waist = r * 0.2;
  return `M${x} ${y - r}Q${x + waist} ${y - waist} ${x + r} ${y}Q${x + waist} ${y + waist} ${x} ${y + r}Q${x - waist} ${y + waist} ${x - r} ${y}Q${x - waist} ${y - waist} ${x} ${y - r}Z`;
};

/** The same scatter every time, so the dust doesn't jump about between drawings. */
function dice(seed: number) {
  let last = seed;
  return () => (last = (last * 16807) % 2147483647) / 2147483647;
}

/**
 * The path between the planets as one picture: glittering dust all the way, and
 * solid gold as far as the child has come. Glows are wide faint strokes, not
 * blurs, which iPhones draw badly.
 */
export function pathPicture(
  layout: MapLayout,
  next: number | undefined,
  { width, height }: { readonly width: number; readonly height: number },
  flight: readonly Spot[] | undefined,
) {
  const { path, unit } = layout;
  const roll = dice(42);
  const w = Math.max(0.55, unit);
  const come = path.slice(alongPath(layout, 0), alongPath(layout, next ?? 0) + 1);
  const all = line(path);
  const gold = come.length > 1 ? line(come) : '';
  const dust = path
    .flatMap((spot, i) =>
      Array.from({ length: 2 }, () => {
        const off = (roll() + roll() - 1) * 24 * w;
        const slide = (roll() - 0.5) * 26 * w;
        const r = (0.5 + roll() ** 4 * 1.5) * w;
        const color = i % 3 ? '#ffd9b0' : '#f6c6ff';
        return `<circle cx="${(spot.x + slide).toFixed(1)}" cy="${(spot.y + off).toFixed(1)}" r="${r.toFixed(2)}" fill="${color}" opacity="${(0.35 + roll() * 0.6).toFixed(2)}"/>`;
      }),
    )
    .join('');
  const stars = path
    .filter((_, i) => i % 14 === 7)
    .map(({ x, y }) => `<path d="${star(+x.toFixed(1), +y.toFixed(1), 7 * w)}" fill="#fff1cf"/>`)
    .join('');
  const wake = flight ? wakePicture(flight, w, roll) : '';
  const strokes = (d: string, layers: readonly (readonly [string, number, number])[]) =>
    layers
      .map(
        ([color, size, opacity]) =>
          `<path d="${d}" stroke="${color}" stroke-width="${(size * w).toFixed(1)}" opacity="${opacity}"/>`,
      )
      .join('');
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${strokes(
      all,
      [
        ['#ff9ad0', 26, 0.05],
        ['#ffb48c', 13, 0.09],
        ['#ffc89c', 6, 0.14],
      ],
    )}<path d="${all}" stroke="#ffe3bd" stroke-width="${(2.6 * w).toFixed(1)}" stroke-dasharray="0 ${(8 * w).toFixed(1)}"/>${
      gold &&
      strokes(gold, [
        ['#ffb347', 30, 0.1],
        ['#ffbe55', 16, 0.2],
        ['#ffcf73', 8, 0.45],
        ['#fff0c2', 3.4, 1],
      ])
    }</g>${dust}${stars}${wake}</svg>`,
  )}`;
}

/** The golden wake the child leaves: thin and faint where they came from, full of stars at their feet. */
function wakePicture(spots: readonly Spot[], w: number, roll: () => number) {
  const parts: string[] = [];
  const count = spots.length - 1;
  for (let i = 0; i < count; i++) {
    const [a, b] = [spots[i]!, spots[i + 1]!];
    const near = (i + 1) / count;
    for (const [color, size, opacity] of [
      ['#ffb347', 34, 0.14],
      ['#ffcb66', 16, 0.32],
      ['#fff0c2', 5, 0.95],
    ] as const)
      parts.push(
        `<path d="${line([a, b])}" fill="none" stroke-linecap="round" stroke="${color}" stroke-width="${(size * near * w).toFixed(2)}" opacity="${(opacity * near).toFixed(2)}"/>`,
      );
    {
      const x = +(b.x + (roll() - 0.5) * 46 * w * near).toFixed(1);
      const y = +(b.y + (roll() - 0.3) * 44 * w * near).toFixed(1);
      parts.push(
        `<path d="${star(x, y, (3 + roll() * 10 * near) * w)}" fill="#ffe08a" opacity="${(0.4 + near * 0.6).toFixed(2)}"/>`,
      );
    }
  }
  return parts.join('');
}
