// Draws the things a companion can wear, in the painted friends' folded-paper
// (low-poly) look: flat facets in a light, a middle and a deep tone with a thin
// ink line. Run `node scripts/avatar/pet-things.mjs` after changing it; never
// edit the generated files in assets/avatar/pets/things by hand.
//
// Writes two sprite sheets of 200 × 200 frames stacked top to bottom:
//   head.png  head things, in the order of `head` below. The middle of the top
//             of the head is at (100, 120) and the head is 120 wide.
//   body.png  body things, in the order of `body` below. The middle of the neck
//             is at (100, 60) and the neck is 100 wide.
// and src/avatar/pet-things.json with their names, in sheet order.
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

function starPts(x, y, r, inner = 0.47) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * inner;
    pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}
/** A gold star split into a light and a deep half, like the friends' star tags. */
function star(x, y, r) {
  const outer = starPts(x, y, r);
  return `<polygon points="${outer}" fill="${paint.gold[1]}" ${line}/>
    <polygon points="${x},${y} ${x},${y - r} ${(x - r * 0.28).toFixed(1)},${(y - r * 0.38).toFixed(1)} ${(x - r * 0.95).toFixed(1)},${(y - r * 0.31).toFixed(1)}" fill="${paint.gold[0]}"/>
    <polygon points="${x},${y} ${(x + r * 0.59).toFixed(1)},${(y + r * 0.81).toFixed(1)} ${x},${(y + r * 0.47).toFixed(1)}" fill="${paint.gold[2]}"/>`;
}
function flower(x, y, r, p) {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    const px = x + Math.cos(a) * r * 0.62;
    const py = y + Math.sin(a) * r * 0.62;
    const tip = (k) =>
      `${(px + Math.cos(a + k) * r * 0.5).toFixed(1)},${(py + Math.sin(a + k) * r * 0.5).toFixed(1)}`;
    s += facet(`${x},${y} ${tip(-1)} ${tip(0)} ${tip(1)}`, p, i % 2);
  }
  return (
    s +
    facet(
      starPts(x, y, r * 0.3, 0.8)
        .split(' ')
        .filter((_, i) => i % 2 === 0)
        .join(' '),
      'gold',
      1,
    )
  );
}

// ---- Head things: head top middle at (100,120), head 120 wide (x 40..160).
const head = {
  Goggles: `
    <path d="M38 118 C40 92 160 92 162 118" fill="none" stroke="${ink}" stroke-width="12" stroke-linecap="round"/>
    <path d="M38 118 C40 92 160 92 162 118" fill="none" stroke="#7A4E2E" stroke-width="8" stroke-linecap="round"/>
    ${facet('52,92 84,84 98,100 92,122 60,126 46,110', 'gold', 2)}
    ${facet('58,96 82,90 92,102 88,118 64,120 54,108', 'sky', 1)}
    ${fold('58,96 82,90 70,106 54,108', 'sky', 0)}
    ${facet('102,100 116,84 148,92 154,110 140,126 108,122', 'gold', 1)}
    ${facet('108,102 120,90 144,96 148,108 136,120 112,118', 'sky', 1)}
    ${fold('120,90 144,96 128,106', 'sky', 0)}
    ${facet('94,102 106,102 104,110 96,110', 'gold', 0)}`,
  Beret: `
    ${facet('46,116 60,90 100,78 142,88 158,110 150,122 52,124', 'red', 1)}
    ${fold('46,116 60,90 100,78 96,104', 'red', 0)}
    ${fold('142,88 158,110 150,122 112,108', 'red', 2)}
    ${facet('96,80 102,66 108,80', 'red', 2)}`,
  Bow: `
    ${facet('100,108 62,86 56,118 100,120', 'pink', 1)}
    ${fold('100,108 62,86 70,104', 'pink', 0)}
    ${facet('100,108 138,84 146,116 100,120', 'pink', 2)}
    ${fold('100,108 138,84 128,102', 'pink', 1)}
    ${facet('100,120 86,140 80,134 94,116', 'pink', 2)}
    ${facet('100,120 112,142 120,136 106,116', 'pink', 1)}
    ${facet('92,104 108,104 110,122 90,122', 'pink', 0)}`,
  'Party hat': `
    ${facet('100,38 70,122 130,122', 'sky', 1)}
    ${fold('100,38 70,122 92,122', 'sky', 0)}
    ${fold('100,38 112,122 130,122', 'sky', 2)}
    <polyline points="78,98 122,98" fill="none" stroke="${paint.pink[1]}" stroke-width="7"/>
    <polyline points="86,74 114,74" fill="none" stroke="${paint.pink[1]}" stroke-width="6"/>
    ${facet('68,122 132,122 128,130 72,130', 'pink', 1)}
    ${star(100, 36, 12)}`,
  'Wizard hat': `
    ${facet('40,120 160,120 148,132 52,132', 'navy', 2)}
    ${facet('100,24 64,122 136,122', 'navy', 1)}
    ${fold('100,24 64,122 88,122', 'navy', 0)}
    ${fold('100,24 116,122 136,122', 'navy', 2)}
    ${facet('64,112 136,112 136,122 64,122', 'gold', 1)}
    ${star(98, 78, 11)}
    ${star(114, 54, 6)}`,
  Headphones: `
    <path d="M40 132 C40 66 160 66 160 132" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
    <path d="M40 132 C40 66 160 66 160 132" fill="none" stroke="${paint.purple[1]}" stroke-width="8.5" stroke-linecap="round"/>
    ${facet('24,124 50,116 56,150 30,158', 'purple', 2)}
    ${fold('24,124 50,116 40,136', 'purple', 1)}
    ${facet('150,116 176,124 170,158 144,150', 'purple', 1)}
    ${fold('150,116 176,124 160,134', 'purple', 0)}
    ${star(37, 139, 6)}${star(161, 139, 6)}`,
  'Flower crown': `
    <path d="M42 122 Q100 100 158 122" fill="none" stroke="${paint.green[2]}" stroke-width="5"/>
    ${flower(52, 116, 17, 'pink')}${flower(78, 107, 17, 'cream')}${flower(100, 103, 19, 'purple')}
    ${flower(122, 107, 17, 'cream')}${flower(148, 116, 17, 'pink')}
    ${facet('64,118 70,108 74,122', 'green', 1)}${facet('134,120 130,108 140,114', 'green', 0)}`,
  Crown: `
    ${facet('58,124 142,124 148,82 124,104 100,72 76,104 52,82', 'gold', 1)}
    ${fold('58,124 100,124 100,72 76,104 52,82', 'gold', 0)}
    ${fold('100,124 142,124 148,82 124,104', 'gold', 2)}
    ${facet('58,114 142,114 142,126 58,126', 'gold', 2)}
    ${facet('94,98 100,88 106,98 100,108', 'pink', 1)}
    ${facet('70,114 76,108 82,114 76,120', 'sky', 1)}${facet('118,114 124,108 130,114 124,120', 'sky', 1)}`,
  'Sleepy cap': `
    ${facet('46,122 154,122 136,70 104,52 70,70', 'navy', 1)}
    ${fold('46,122 100,122 104,52 70,70', 'navy', 0)}
    ${facet('104,52 136,70 168,98 150,82', 'navy', 2)}
    ${facet('44,116 156,116 158,132 42,132', 'white', 1)}
    ${fold('44,116 100,116 100,132 42,132', 'white', 0)}
    <circle cx="170" cy="102" r="11" fill="${paint.white[0]}" ${line}/>
    ${star(80, 92, 7)}${star(118, 86, 5)}`,
  Beanie: `
    ${facet('48,122 152,122 146,86 100,70 54,86', 'red', 1)}
    ${fold('48,122 100,122 100,70 54,86', 'red', 0)}
    ${fold('100,122 152,122 146,86 120,76', 'red', 2)}
    ${facet('46,112 154,112 156,130 44,130', 'cream', 1)}
    ${fold('46,112 100,112 100,130 44,130', 'cream', 0)}
    ${facet('90,66 100,52 112,60 110,74 94,76', 'cream', 0)}`,
};

// ---- Body things: neck middle at (100,60), neck 100 wide (x 50..150).
const body = {
  Bandana: `
    ${facet('46,56 154,56 100,128', 'red', 1)}
    ${fold('46,56 100,56 100,128', 'red', 0)}
    ${facet('46,50 154,50 154,62 46,62', 'red', 2)}
    <circle cx="80" cy="76" r="3.2" fill="#FFF"/><circle cx="118" cy="74" r="3.2" fill="#FFF"/>
    <circle cx="100" cy="98" r="3.2" fill="#FFF"/><circle cx="94" cy="64" r="2.4" fill="#FFF"/>`,
  Scarf: `
    ${facet('42,48 158,48 162,72 38,72', 'teal', 1)}
    ${fold('42,48 100,48 100,72 38,72', 'teal', 0)}
    ${facet('120,64 146,66 140,136 116,130', 'teal', 2)}
    ${fold('120,64 134,65 128,132 116,130', 'teal', 1)}
    <polyline points="118,128 116,140 M126,131 125,143 M134,134 134,145" fill="none" stroke="${paint.teal[2]}" stroke-width="3" stroke-linecap="round"/>`,
  'Bow tie': `
    ${facet('100,62 66,44 66,84', 'purple', 1)}
    ${fold('100,62 66,44 72,60', 'purple', 0)}
    ${facet('100,62 134,44 134,84', 'purple', 2)}
    ${facet('92,54 108,54 108,70 92,70', 'purple', 0)}
    <circle cx="78" cy="66" r="2.6" fill="#FFF"/><circle cx="122" cy="58" r="2.6" fill="#FFF"/>`,
  'Star cape': `
    ${facet('48,54 152,54 184,196 16,196', 'navy', 1)}
    ${fold('48,54 100,54 100,196 16,196', 'navy', 0)}
    ${fold('120,54 152,54 184,196 140,196', 'navy', 2)}
    ${facet('42,48 158,48 156,62 44,62', 'gold', 1)}
    ${star(52, 150, 9)}${star(150, 120, 8)}${star(92, 176, 6)}`,
  'Ruffle collar': `
    ${[44, 60, 76, 92, 108, 124, 140]
      .map((x, i) =>
        facet(`${x},52 ${x + 18},52 ${x + 9},${i % 2 ? 84 : 80}`, 'white', i % 2 ? 0 : 1),
      )
      .join('')}
    ${facet('44,46 158,46 158,56 44,56', 'pink', 1)}
    ${facet('94,56 106,56 106,66 100,72 94,66', 'pink', 2)}`,
  'Party dress': `
    ${facet('62,52 138,52 132,112 68,112', 'pink', 1)}
    ${fold('62,52 100,52 100,112 68,112', 'pink', 0)}
    ${facet('68,108 132,108 172,170 28,170', 'pink', 1)}
    ${fold('68,108 100,108 100,170 28,170', 'pink', 0)}
    ${fold('116,108 132,108 172,170 140,170', 'pink', 2)}
    ${[28, 52, 76, 100, 124, 148]
      .map((x, i) => facet(`${x},168 ${x + 24},168 ${x + 12},182`, 'white', i % 2))
      .join('')}
    ${facet('64,104 136,104 136,114 64,114', 'purple', 1)}
    ${facet('100,108 86,98 86,120', 'purple', 2)}${facet('100,108 114,98 114,120', 'purple', 1)}
    ${star(100, 80, 8)}`,
  'Flower lei': `
    <path d="M44 54 Q100 104 156 54" fill="none" stroke="${paint.green[2]}" stroke-width="4"/>
    ${[
      [48, 60, 'pink'],
      [64, 74, 'gold'],
      [82, 84, 'purple'],
      [100, 88, 'pink'],
      [118, 84, 'gold'],
      [136, 74, 'purple'],
      [152, 60, 'pink'],
    ]
      .map(([x, y, p]) => flower(x, y, 15, p))
      .join('')}`,
  'Bell collar': `
    ${facet('46,50 154,50 154,62 46,62', 'red', 1)}
    ${fold('46,50 100,50 100,62 46,62', 'red', 0)}
    ${facet('100,60 86,74 90,90 110,90 114,74', 'gold', 1)}
    ${fold('100,60 86,74 90,90 100,90', 'gold', 0)}
    ${facet('84,88 116,88 116,94 84,94', 'gold', 2)}
    <circle cx="100" cy="84" r="3" fill="${ink}"/>`,
};

function sheet(file, frames) {
  const w = 200;
  const h = 200;
  const body = frames
    .map(
      (f, i) =>
        `<svg x="0" y="${i * h}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible">${f}</svg>`,
    )
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h * frames.length}">${body}</svg>`;
  const png = new Resvg(svg, { fitTo: { mode: 'zoom', value: 2 } }).render().asPng();
  writeFileSync(join(out, file), png);
}

sheet('head.png', Object.values(head));
sheet('body.png', Object.values(body));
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

writeFileSync(
  join(root, 'src/avatar/pet-things.json'),
  `${JSON.stringify({ head: Object.keys(head), body: Object.keys(body), behind: ['Star cape'] }, null, 2)}\n`,
);
console.log('head:', Object.keys(head).join(', '));
console.log('body:', Object.keys(body).join(', '));
