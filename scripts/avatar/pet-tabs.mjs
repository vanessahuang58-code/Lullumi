// Draws the icons of the builder's tabs. Run `node scripts/avatar/pet-tabs.mjs`
// after changing them; never edit assets/avatar/pets/things/tabs.png by hand.
import { Resvg } from '@resvg/resvg-js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'assets/avatar/pets/things');
mkdirSync(out, { recursive: true });

const ink = '#3A2A1E';
const line = `stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;

/** Paints: [light, middle, deep] for each colour, like the painted friends' facets. */
const paint = {
  pink: ['#FFC6DC', '#F08DB8', '#C95A8C'],
  gold: ['#FFE6A0', '#F4C95A', '#C98F2E'],
  navy: ['#6474C4', '#3F4C9A', '#262F6A'],
  purple: ['#C9B5F5', '#8F6FD8', '#5E43A8'],
  red: ['#F58C80', '#D8474A', '#9E2C34'],
  teal: ['#8EDCD3', '#2A9C93', '#1B6B66'],
  cream: ['#FFF8E8', '#F3E2C2', '#D6BE94'],
  sky: ['#C4E6FA', '#7FC0EA', '#4A8FC0'],
  green: ['#B4E3A6', '#6DBA6A', '#3D7A4A'],
  white: ['#FFFFFF', '#ECE6F6', '#C9C0DA'],
  grey: ['#D7D4E2', '#9A98A8', '#6A6878'],
  paw: ['#B07A55', '#8A5A3C', '#5E3A24'],
};

/** One facet: a polygon from points "x,y x,y ...", in a tone of a paint (0 light .. 2 deep). */
const facet = (pts, p, tone = 1, extra = '') =>
  `<polygon points="${pts}" fill="${paint[p][tone]}" ${line} ${extra}/>`;
/** A facet with no ink line, for folds inside a shape. */
const fold = (pts, p, tone) => `<polygon points="${pts}" fill="${paint[p][tone]}"/>`;

// ---- Icons for the dress-up page, 100 × 100 each: the tabs (head, body, colour,
// style), then the paw that opens the markings.
const tabs = [
  `${facet('22,66 78,66 72,58 28,58', 'cream', 2)}
   ${facet('30,60 34,34 50,26 66,34 70,60', 'cream', 1)}
   ${fold('30,60 34,34 50,26 50,60', 'cream', 0)}
   ${facet('32,54 68,54 70,62 30,62', 'purple', 1)}`,
  `${facet('34,24 44,30 56,30 66,24 84,36 76,50 68,46 68,80 32,80 32,46 24,50 16,36', 'cream', 1)}
   ${fold('34,24 44,30 50,30 50,80 32,80 32,46 24,50 16,36', 'cream', 0)}`,
  `${facet('50,18 80,30 86,56 70,80 44,84 20,68 16,42 30,24', 'gold', 1)}
   ${fold('50,18 30,24 16,42 20,68 44,58', 'gold', 0)}
   <circle cx="36" cy="40" r="6" fill="${paint.red[1]}" ${line}/>
   <circle cx="56" cy="32" r="6" fill="${paint.sky[1]}" ${line}/>
   <circle cx="72" cy="48" r="6" fill="${paint.green[1]}" ${line}/>
   <circle cx="34" cy="62" r="6" fill="${paint.purple[1]}" ${line}/>
   <circle cx="60" cy="66" r="7" fill="#F3E2C2" ${line}/>`,
  `<polygon points="44,14 52,40 78,48 52,56 44,82 36,56 10,48 36,40" fill="${paint.cream[1]}" ${line}/>
   <polygon points="44,14 52,40 44,48 36,40" fill="${paint.cream[0]}"/>
   <polygon points="76,58 80,70 92,74 80,78 76,90 72,78 60,74 72,70" fill="${paint.cream[1]}" ${line}/>`,
  `${facet('30,62 42,50 58,50 70,62 72,78 60,86 50,80 40,86 28,78', 'paw', 1)}
   ${facet('16,40 24,30 32,36 32,50 22,52', 'paw', 1)}
   ${facet('32,24 40,14 50,20 48,36 36,38', 'paw', 1)}
   ${facet('52,20 62,14 70,24 66,38 54,36', 'paw', 1)}
   ${facet('70,36 78,30 86,40 80,52 70,50', 'paw', 1)}`,
];
{
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="${100 * tabs.length}">${tabs
    .map(
      (t, i) =>
        `<svg x="0" y="${i * 100}" width="100" height="100" viewBox="0 0 100 100">${t}</svg>`,
    )
    .join('')}</svg>`;
  writeFileSync(
    join(out, 'tabs.png'),
    new Resvg(svg, { fitTo: { mode: 'zoom', value: 2 } }).render().asPng(),
  );
}
