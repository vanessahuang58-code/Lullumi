// The cast: a chibi child hero, and soft round story creatures built from one
// body plan (ears, snout, tail, markings and extras change per animal).
import { INK, dark, f, ink, light, starPath } from './lib.mjs';

/** Big shiny eyes, rosy cheeks and a small smile, or sleepy closed eyes. */
export function face(
  p,
  { x = 0, y = 0, gap = 22, size = 1, sleepy = false, mouth = 'smile', cheeks = '#f49a9a' } = {},
) {
  const e = (ex) =>
    sleepy
      ? `<path d="M${ex - 9 * size},${y} q${9 * size},${8 * size} ${18 * size},0" fill="none" ${ink(3.5 * size)}/>`
      : `<ellipse cx="${ex}" cy="${y}" rx="${8.5 * size}" ry="${11 * size}" fill="${INK}"/><circle cx="${ex + 2.6 * size}" cy="${y - 4 * size}" r="${3.6 * size}" fill="#fff"/><circle cx="${ex - 3 * size}" cy="${y + 4.5 * size}" r="${1.6 * size}" fill="#fff" opacity="0.8"/>`;
  const mouths = {
    smile: `<path d="M${x - 8 * size},${y + 18 * size} q${8 * size},${8 * size} ${16 * size},0" fill="none" ${ink(3 * size)}/>`,
    open: `<path d="M${x - 9 * size},${y + 16 * size} q${9 * size},${16 * size} ${18 * size},0Z" fill="#c8506a" ${ink(2.5 * size)}/>`,
    o: `<ellipse cx="${x}" cy="${y + 20 * size}" rx="${5 * size}" ry="${6.5 * size}" fill="#c8506a" ${ink(2.5 * size)}/>`,
    yawn: `<ellipse cx="${x}" cy="${y + 22 * size}" rx="${8 * size}" ry="${11 * size}" fill="#c8506a" ${ink(2.5 * size)}/>`,
    none: '',
  };
  return `<g>${e(x - gap * size)}${e(x + gap * size)}<ellipse cx="${x - (gap + 13) * size}" cy="${y + 15 * size}" rx="${9 * size}" ry="${5.5 * size}" fill="${cheeks}" opacity="0.65"/><ellipse cx="${x + (gap + 13) * size}" cy="${y + 15 * size}" rx="${9 * size}" ry="${5.5 * size}" fill="${cheeks}" opacity="0.65"/>${mouths[mouth]}</g>`;
}

const hairStyles = {
  curly: (c) =>
    `<g fill="${c}">${[
      [-52, -40],
      [-38, -66],
      [-12, -78],
      [16, -78],
      [40, -66],
      [54, -40],
      [-58, -10],
      [58, -10],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24"/>`)
      .join('')}</g>`,
  bob: (c) =>
    `<path d="M-66,10 C-74,-60 -40,-86 0,-86 C40,-86 74,-60 66,10 L50,10 C52,-24 40,-40 0,-44 C-40,-40 -52,-24 -50,10Z" fill="${c}"/>`,
  buns: (c) =>
    `<circle cx="-48" cy="-70" r="24" fill="${c}"/><circle cx="48" cy="-70" r="24" fill="${c}"/><path d="M-62,-14 C-62,-64 -30,-80 0,-80 C30,-80 62,-64 62,-14 C40,-44 -40,-44 -62,-14Z" fill="${c}"/>`,
  short: (c) =>
    `<path d="M-62,-6 C-66,-64 -30,-84 4,-82 C40,-82 68,-60 62,-6 C52,-30 36,-46 10,-50 C-20,-44 -46,-36 -62,-6Z" fill="${c}"/>`,
  wavy: (c) =>
    `<path d="M-64,30 C-80,-10 -66,-84 0,-84 C66,-84 80,-10 64,30 C58,0 54,-30 30,-44 C0,-50 -40,-44 -54,-20 C-58,0 -58,10 -64,30Z" fill="${c}"/>`,
  ponytail: (c) =>
    `<path d="M50,-50 C96,-50 96,20 70,40 C80,0 76,-30 50,-40Z" fill="${c}"/><path d="M-62,-6 C-66,-64 -30,-84 4,-82 C40,-82 68,-60 62,-6 C40,-40 -30,-44 -62,-6Z" fill="${c}"/>`,
  curlyShort: (c) =>
    `<g fill="${c}">${[
      [-46, -50],
      [-24, -70],
      [4, -76],
      [30, -68],
      [50, -48],
      [-58, -20],
      [58, -20],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20"/>`)
      .join('')}</g>`,
  bangs: (c) =>
    `<path d="M-66,20 C-74,-60 -40,-86 0,-86 C40,-86 74,-60 66,20 L56,20 C58,-10 56,-24 50,-30 L-50,-30 C-56,-24 -58,-10 -56,20Z" fill="${c}"/>`,
};

/** The cover children: who they look like changes from book to book. */
export const kids = [
  { skin: '#8d5a3b', hair: '#2a1a14', style: 'curly' },
  { skin: '#f6d2b8', hair: '#c8542e', style: 'short', freckles: true },
  { skin: '#e7b98f', hair: '#1f1a24', style: 'bob' },
  { skin: '#6e4430', hair: '#1c120e', style: 'buns' },
  { skin: '#d9a47c', hair: '#6a3f24', style: 'wavy' },
  { skin: '#fbe0cc', hair: '#e8c46a', style: 'ponytail' },
  { skin: '#b97f58', hair: '#2a1a14', style: 'curlyShort' },
  { skin: '#f0c89e', hair: '#16121c', style: 'bangs' },
];

/**
 * The child hero, chibi: a big head, a small body, arms up in wonder, waving,
 * or down. Holds an optional small drawing in one hand.
 */
export function child(
  p,
  {
    look = kids[0],
    outfit = look.outfit ?? '#6c5ce7',
    shoes = '#e05a5a',
    pose = 'wave',
    sleepy = false,
    mouth = 'open',
    hat = '',
    pajamas = false,
    cape = '',
    crown = false,
    wings = '',
  } = {},
) {
  const { skin, hair, style, freckles } = look;
  const top = pajamas ? light(outfit, 0.35) : outfit;
  const arms = {
    wave: [`M-38,40 C-70,30 -92,4 -100,-26`, `M38,40 C60,50 66,70 64,88`],
    up: [`M-38,40 C-70,30 -92,4 -104,-30`, `M38,40 C70,30 92,4 104,-30`],
    down: [`M-38,40 C-54,60 -58,80 -56,96`, `M38,40 C54,60 58,80 56,96`],
    hug: [`M-38,40 C-30,70 -6,80 10,76`, `M38,40 C30,70 6,80 -10,76`],
    point: [`M-38,40 C-54,60 -58,80 -56,96`, `M38,40 C66,30 86,14 104,0`],
  }[pose];
  const hand = (d) => {
    const end = d.split(' ').pop().split(',');
    return `<path d="${d}" fill="none" stroke="${top}" stroke-width="20" stroke-linecap="round"/><path d="${d}" fill="none" ${ink(3)} stroke-dasharray="0" opacity="0"/><circle cx="${end[0]}" cy="${end[1]}" r="11" fill="${skin}" ${ink(3)}/>`;
  };
  const capeBack = cape
    ? `<path d="M-34,26 C-70,80 -76,140 -64,170 L64,170 C76,140 70,80 34,26Z" fill="${p.fill(cape)}" ${ink(3.5)}/>`
    : '';
  const wingBack = wings
    ? `<g fill="${wings}" opacity="0.8" ${ink(3)}><path d="M-20,40 C-110,-30 -130,60 -60,80Z"/><path d="M20,40 C110,-30 130,60 60,80Z"/><path d="M-20,60 C-90,90 -80,140 -40,110Z"/><path d="M20,60 C90,90 80,140 40,110Z"/></g>`
    : '';
  const freck = freckles
    ? `<g fill="#c8743e" opacity="0.7"><circle cx="-34" cy="8" r="2"/><circle cx="-28" cy="13" r="2"/><circle cx="-40" cy="13" r="2"/><circle cx="34" cy="8" r="2"/><circle cx="28" cy="13" r="2"/><circle cx="40" cy="13" r="2"/></g>`
    : '';
  const hatSvg = hat ? (hats[hat]?.(p) ?? '') : crown ? hats.crown(p) : '';
  return `<g filter="url(#ink)">${wingBack}${capeBack}
<path d="M-22,150 V182 M22,150 V182" stroke="${pajamas ? top : skin}" stroke-width="18" stroke-linecap="round"/><path d="M-22,150 V182 M22,150 V182" fill="none" ${ink(3)} opacity="0.35"/>
<ellipse cx="-24" cy="188" rx="20" ry="11" fill="${p.fill(pajamas ? '#f6f2ff' : shoes)}" ${ink(3)}/><ellipse cx="24" cy="188" rx="20" ry="11" fill="${p.fill(pajamas ? '#f6f2ff' : shoes)}" ${ink(3)}/>
<path d="M-40,30 C-56,80 -60,130 -54,158 C-20,166 20,166 54,158 C60,130 56,80 40,30 C20,40 -20,40 -40,30Z" fill="${p.fill(top)}" ${ink(3.5)}/>
<path d="M-24,34 L0,58 L24,34" fill="${light(top, 0.55)}" ${ink(2.5)}/>
${
  pajamas
    ? `<g fill="#fff" opacity="0.6">${[
        [-22, 84],
        [18, 112],
        [-12, 136],
        [26, 76],
      ]
        .map(([x, y]) => `<path d="${starPath(7)}" transform="translate(${x} ${y})"/>`)
        .join('')}</g>`
    : `<g fill="${light(top, 0.5)}">${[
        [0, 78],
        [0, 102],
        [0, 126],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`)
        .join(
          '',
        )}</g><path d="M-52,140 Q0,152 52,140" fill="none" stroke="${dark(top, 0.25)}" stroke-width="4" opacity="0.6"/>`
}
${hand(arms[0])}${hand(arms[1])}
<g>${style === 'wavy' || style === 'bob' || style === 'bangs' ? hairStyles[style](hair) : ''}
<circle cx="0" cy="-20" r="62" fill="${p.ball(skin)}" ${ink(4)}/>
<ellipse cx="-62" cy="-14" rx="9" ry="13" fill="${skin}" ${ink(3)}/><ellipse cx="62" cy="-14" rx="9" ry="13" fill="${skin}" ${ink(3)}/>
${hairStyles[style](hair)
  .replace('<g fill', '<g stroke="#2b1f3f" stroke-width="3" fill')
  .replace(/<path d/g, '<path stroke="#2b1f3f" stroke-width="3" d')}
${face(p, { y: -8, gap: 21, sleepy, mouth: sleepy ? 'smile' : mouth })}${freck}</g>${hatSvg}</g>`;
}

export const hats = {
  crown: (p) =>
    `<path d="M-40,-78 L-44,-118 L-22,-96 L0,-126 L22,-96 L44,-118 L40,-78Z" fill="${p.fill('#f3c37e', { from: 0.45 })}" ${ink(3)}/><circle cx="0" cy="-100" r="6" fill="#e05a7a" ${ink(2)}/>`,
  party: (p) =>
    `<path d="M-26,-74 L6,-150 L34,-76Z" fill="${p.fill('#ff7aa8')}" ${ink(3)}/><circle cx="6" cy="-152" r="10" fill="#ffd36a" ${ink(2.5)}/><path d="M-14,-100 l30,4 M-6,-122 l20,3" stroke="#fff" stroke-width="5"/>`,
  helmet: (p) =>
    `<path d="M-66,-24 C-66,-100 66,-100 66,-24 Z" fill="${p.fill('#e05a5a')}" ${ink(3.5)}/><path d="M-40,-80 L40,-80" stroke="#fff" stroke-width="8"/>`,
  pirate: (p) =>
    `<path d="M-74,-56 C-40,-110 40,-110 74,-56 C40,-70 -40,-70 -74,-56Z" fill="${p.fill('#3a2f4a')}" ${ink(3)}/><circle cx="0" cy="-80" r="9" fill="#fff" ${ink(2)}/>`,
  nightcap: (p) =>
    `<path d="M-62,-44 C-60,-100 10,-120 70,-100 C90,-70 96,-30 104,-10 C80,-40 60,-60 50,-60 C20,-64 -30,-60 -62,-44Z" fill="${p.fill('#8a7ad8')}" ${ink(3)}/><circle cx="104" cy="-8" r="12" fill="#fff6e3" ${ink(2.5)}/>`,
  wizard: (p) =>
    `<path d="M-76,-56 C-30,-72 30,-72 76,-56 C40,-44 -40,-44 -76,-56Z M-40,-62 L10,-170 L44,-62Z" fill="${p.fill('#5a4bb0')}" ${ink(3)}/><path d="${starPath(10)}" transform="translate(6 -104)" fill="#f3c37e"/>`,
  straw: (p) =>
    `<ellipse cx="0" cy="-64" rx="86" ry="20" fill="${p.fill('#f0cc7a')}" ${ink(3)}/><path d="M-46,-66 C-44,-110 44,-110 46,-66Z" fill="${p.fill('#f0cc7a')}" ${ink(3)}/><path d="M-46,-74 H46" stroke="#d9534f" stroke-width="8"/>`,
  ninja: (p) =>
    `<path d="M-64,-40 C-60,-92 60,-92 64,-40 L64,-26 L-64,-26Z" fill="${p.fill('#3a3266')}" ${ink(3)}/><path d="M60,-40 q30,-6 40,12 M60,-36 q24,10 30,30" stroke="#3a3266" stroke-width="7" fill="none"/>`,
  flower: (p) =>
    `<g ${ink(2)}>${[-50, -25, 0, 25, 50].map((x, i) => `<circle cx="${x}" cy="${-78 + Math.abs(x) * 0.3}" r="11" fill="${['#ff8fb0', '#ffd36a', '#ffffff', '#b38cff', '#ff7a7a'][i]}"/>`).join('')}</g>`,
  turban: (p) =>
    `<path d="M-62,-40 C-66,-100 66,-100 62,-40 C40,-60 -40,-60 -62,-40Z" fill="${p.fill('#ff9a3c')}" ${ink(3)}/>`,
  sombrero: (p) =>
    `<ellipse cx="0" cy="-66" rx="110" ry="22" fill="${p.fill('#f0cc7a')}" ${ink(3)}/><path d="M-36,-70 C-34,-130 34,-130 36,-70Z" fill="${p.fill('#e9b85a')}" ${ink(3)}/><path d="M-36,-80 H36" stroke="#e05a7a" stroke-width="7"/>`,
  candles: (p) =>
    `<path d="M-60,-66 C-30,-80 30,-80 60,-66" fill="none" stroke="#3f9f5f" stroke-width="16"/>${[-48, -24, 0, 24, 48].map((x) => `<rect x="${x - 5}" y="${-112 + Math.abs(x) * 0.3}" width="10" height="40" rx="3" fill="#fff6f0" stroke="#2b1f3f" stroke-width="2"/><circle cx="${x}" cy="${-122 + Math.abs(x) * 0.3}" r="16" fill="${p.glow('#ffd36a', 0.8)}"/><path d="M${x},${-130 + Math.abs(x) * 0.3} q6,8 0,12 q-6,-4 0,-12Z" fill="#ffb84a"/>`).join('')}`,
  beanie: (p) =>
    `<path d="M-64,-40 C-64,-110 64,-110 64,-40Z" fill="${p.fill('#e05a5a')}" ${ink(3)}/><rect x="-66" y="-48" width="132" height="18" rx="9" fill="#fff6e3" ${ink(3)}/><circle cx="0" cy="-106" r="14" fill="#fff6e3" ${ink(3)}/>`,
};

const ears = {
  pointy: (c, inner) =>
    `<path d="M-52,-58 L-62,-122 L-16,-82Z" fill="${c}" ${ink(3.5)}/><path d="M52,-58 L62,-122 L16,-82Z" fill="${c}" ${ink(3.5)}/><path d="M-48,-72 L-56,-108 L-28,-84Z M48,-72 L56,-108 L28,-84Z" fill="${inner}"/>`,
  round: (c, inner) =>
    `<circle cx="-48" cy="-74" r="24" fill="${c}" ${ink(3.5)}/><circle cx="48" cy="-74" r="24" fill="${c}" ${ink(3.5)}/><circle cx="-48" cy="-72" r="12" fill="${inner}"/><circle cx="48" cy="-72" r="12" fill="${inner}"/>`,
  long: (c, inner) =>
    `<ellipse cx="-26" cy="-120" rx="17" ry="52" transform="rotate(-10 -26 -120)" fill="${c}" ${ink(3.5)}/><ellipse cx="26" cy="-120" rx="17" ry="52" transform="rotate(10 26 -120)" fill="${c}" ${ink(3.5)}/><ellipse cx="-26" cy="-116" rx="8" ry="36" transform="rotate(-10 -26 -116)" fill="${inner}"/><ellipse cx="26" cy="-116" rx="8" ry="36" transform="rotate(10 26 -116)" fill="${inner}"/>`,
  floppy: (c) =>
    `<path d="M-50,-60 C-90,-60 -96,10 -70,20 C-56,-6 -50,-30 -40,-50Z" fill="${dark(c, 0.15)}" ${ink(3.5)}/><path d="M50,-60 C90,-60 96,10 70,20 C56,-6 50,-30 40,-50Z" fill="${dark(c, 0.15)}" ${ink(3.5)}/>`,
  big: (c, inner) =>
    `<ellipse cx="-80" cy="-30" rx="44" ry="56" fill="${c}" ${ink(3.5)}/><ellipse cx="80" cy="-30" rx="44" ry="56" fill="${c}" ${ink(3.5)}/><ellipse cx="-78" cy="-28" rx="26" ry="36" fill="${inner}"/><ellipse cx="78" cy="-28" rx="26" ry="36" fill="${inner}"/>`,
  tiny: (c) =>
    `<circle cx="-40" cy="-76" r="12" fill="${c}" ${ink(3)}/><circle cx="40" cy="-76" r="12" fill="${c}" ${ink(3)}/>`,
  horns: (c) =>
    `<path d="M-30,-70 C-40,-110 -60,-118 -66,-108 C-52,-100 -46,-86 -44,-66Z M30,-70 C40,-110 60,-118 66,-108 C52,-100 46,-86 44,-66Z" fill="#f3e2c0" ${ink(3)}/><path d="M-60,-50 l-26,-8 l14,20Z M60,-50 l26,-8 l-14,20Z" fill="${c}" ${ink(3)}/>`,
  antlers: (c) =>
    `<g fill="none" stroke="#a8743e" stroke-width="9" stroke-linecap="round"><path d="M-30,-74 C-40,-110 -60,-130 -70,-150 M-46,-110 l-30,-6 M-56,-130 l8,-26"/><path d="M30,-74 C40,-110 60,-130 70,-150 M46,-110 l30,-6 M56,-130 l-8,-26"/></g><path d="M-56,-56 l-30,-10 l14,24Z M56,-56 l30,-10 l-14,24Z" fill="${c}" ${ink(3)}/>`,
  comb: (c, inner, o) =>
    `<path d="M-26,-70 C-34,-96 -14,-104 -8,-88 C-6,-112 18,-114 16,-90 C26,-104 44,-94 30,-70Z" fill="${o.combColor ?? '#e8443a'}" ${ink(3)}/>`,
  banana: (c, inner) =>
    `<path d="M-30,-62 C-50,-100 -50,-140 -36,-150 C-22,-130 -16,-100 -14,-70Z M30,-62 C50,-100 50,-140 36,-150 C22,-130 16,-100 14,-70Z" fill="${c}" ${ink(3.5)}/><path d="M-30,-76 C-40,-100 -40,-124 -36,-134 C-28,-118 -24,-98 -22,-80Z M30,-76 C40,-100 40,-124 36,-134 C28,-118 24,-98 22,-80Z" fill="${inner}"/>`,
  nubs: (c, inner) =>
    `<ellipse cx="-44" cy="-76" rx="11" ry="20" transform="rotate(-28 -44 -76)" fill="${c}" ${ink(3)}/><ellipse cx="44" cy="-76" rx="11" ry="20" transform="rotate(28 44 -76)" fill="${c}" ${ink(3)}/><ellipse cx="-44" cy="-74" rx="5" ry="11" transform="rotate(-28 -44 -74)" fill="${inner}"/><ellipse cx="44" cy="-74" rx="5" ry="11" transform="rotate(28 44 -74)" fill="${inner}"/>`,
  bumps: (c) =>
    `<circle cx="-24" cy="-58" r="26" fill="${c}" ${ink(3.5)}/><circle cx="24" cy="-58" r="26" fill="${c}" ${ink(3.5)}/>`,
  none: () => '',
};

const tails = {
  bushy: (c, tip) =>
    `<path d="M50,90 C120,90 150,20 120,-20 C110,30 90,50 50,60Z" fill="${c}" ${ink(3.5)}/><path d="M120,-20 C134,0 136,20 128,34 C118,20 112,4 120,-20Z" fill="${tip}" ${ink(3)}/>`,
  puff: (c) => `<circle cx="62" cy="96" r="20" fill="${light(c, 0.5)}" ${ink(3)}/>`,
  thin: (c) =>
    `<path d="M54,100 C100,110 110,60 96,40" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><path d="M54,100 C100,110 110,60 96,40" fill="none" ${ink(2)} opacity="0.5"/>`,
  lion: (c) =>
    `<path d="M54,100 C100,110 116,70 110,50" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><circle cx="110" cy="44" r="14" fill="#c8742e" ${ink(3)}/>`,
  curl: (c) =>
    `<path d="M54,100 C110,110 120,40 90,40 C70,40 74,70 92,66" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`,
  dragon: (c) =>
    `<path d="M50,110 C110,130 150,90 160,50 L176,60 L162,30 L140,48 C130,80 100,96 56,86Z" fill="${c}" ${ink(3.5)}/>`,
  pig: (c) =>
    `<path d="M56,84 C80,84 82,62 70,62 C60,62 62,78 76,76 C92,74 96,60 92,52" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M56,84 C80,84 82,62 70,62 C60,62 62,78 76,76 C92,74 96,60 92,52" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  rooster: (c, tip) =>
    `<g ${ink(3)}><path d="M40,70 C70,-40 160,-50 170,20 C140,-10 100,0 60,80Z" fill="${tip}"/><path d="M44,76 C90,-10 160,0 160,60 C130,30 100,40 60,90Z" fill="${dark(tip, 0.25)}"/><path d="M46,84 C96,30 150,50 140,96 C120,70 96,76 62,98Z" fill="${light(tip, 0.25)}"/></g>`,
  hen: (c) =>
    `<path d="M48,60 C70,10 110,0 120,10 C110,30 112,50 118,70 C100,90 70,96 50,90Z" fill="${dark(c, 0.12)}" ${ink(3.5)}/>`,
  fan: (c, tip) =>
    `<path d="M-30,96 L-50,140 L-16,132 L0,146 L16,132 L50,140 L30,96Z" fill="${tip}" ${ink(3.5)}/>`,
  flat: (c) =>
    `<ellipse cx="96" cy="96" rx="58" ry="28" transform="rotate(-24 96 96)" fill="${dark(c, 0.35)}" ${ink(3.5)}/><path d="M60,96 l70,-30 M70,114 l64,-28 M80,80 l26,46 M104,72 l26,46" stroke="${dark(c, 0.6)}" stroke-width="2.5" opacity="0.6"/>`,
  croc: (c) =>
    `<path d="M50,112 C110,130 170,110 200,70 C170,84 120,90 56,80Z" fill="${c}" ${ink(3.5)}/><path d="M90,104 l10,-16 l10,14 M124,100 l10,-16 l10,12 M158,90 l10,-14 l8,10" fill="${dark(c, 0.2)}" ${ink(2.5)}/>`,
  none: () => '',
};

/**
 * A soft round story creature. Pick its look with ears, snout, tail, markings
 * and extras (wings, mane, horn, shell, spikes, trunk, neck, glasses, scarf...).
 */
export function critter(p, o) {
  const c = o.color;
  const belly = o.belly ?? light(c, 0.6);
  const inner = o.inner ?? '#f6b3b3';
  const extras = new Set(o.extras ?? []);
  const back = [];
  const front = [];
  if (extras.has('wings'))
    back.push(
      `<g fill="${p.fill(o.wingColor ?? light(c, 0.2))}" ${ink(3.5)}><path d="M-40,20 C-120,-60 -170,0 -150,40 C-130,30 -110,40 -100,60 C-80,50 -60,60 -46,60Z"/><path d="M40,20 C120,-60 170,0 150,40 C130,30 110,40 100,60 C80,50 60,60 46,60Z"/></g>`,
    );
  if (extras.has('bugwings'))
    back.push(
      `<g fill="${o.wingColor ?? '#e8f4ff'}" opacity="0.85" ${ink(3)}><ellipse cx="-70" cy="-10" rx="60" ry="34" transform="rotate(-30 -70 -10)"/><ellipse cx="70" cy="-10" rx="60" ry="34" transform="rotate(30 70 -10)"/></g>`,
    );
  if (extras.has('shell'))
    back.push(
      `<path d="M-90,80 C-100,-20 100,-20 90,80Z" fill="${p.fill(o.shellColor ?? '#7aa85a')}" ${ink(4)}/><path d="M-60,30 L-20,10 L20,10 L60,30 M-30,70 L-20,10 M30,70 L20,10 M-70,60 H70" fill="none" ${ink(2.5)} opacity="0.6"/>`,
    );
  if (extras.has('spikes'))
    back.push(
      `<g fill="${p.fill(o.spikeColor ?? dark(c, 0.25))}" ${ink(3)}>${[-70, -40, -10, 20, 50, 80].map((x, i) => `<path d="M${x - 22},${-50 + Math.abs(x) * 0.5} L${x},${-120 + Math.abs(x) * 0.6 - (i % 2) * 10} L${x + 22},${-50 + Math.abs(x) * 0.5}Z"/>`).join('')}</g>`,
    );
  if (extras.has('plates'))
    back.push(
      `<g fill="${p.fill(o.spikeColor ?? '#ff9a6a')}" ${ink(3)}>${[-50, -20, 10, 40].map((x) => `<path d="M${x - 16},-80 L${x},-118 L${x + 16},-80Z"/>`).join('')}</g>`,
    );
  if (extras.has('mane'))
    back.push(
      `<g fill="${o.maneColor ?? '#c8742e'}" ${ink(3)}>${Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI * 2 * i) / 12;
        return `<circle cx="${f(Math.cos(a) * 66)}" cy="${f(-20 + Math.sin(a) * 66)}" r="26"/>`;
      }).join('')}</g>`,
    );
  if (extras.has('fluff'))
    back.push(
      `<g fill="${p.fill(o.fluffColor ?? '#fffaf0')}" ${ink(3)}>${Array.from(
        { length: 14 },
        (_, i) => {
          const a = (Math.PI * 2 * i) / 14;
          return `<circle cx="${f(Math.cos(a) * 62)}" cy="${f(50 + Math.sin(a) * 58)}" r="24"/>`;
        },
      ).join('')}</g>`,
    );
  if (extras.has('elytra'))
    back.push(
      `<g fill="${p.fill(o.shellColor ?? '#e8443a')}" ${ink(4)}><path d="M0,-20 C-70,-30 -110,40 -90,110 C-60,124 -20,120 0,110Z"/><path d="M0,-20 C70,-30 110,40 90,110 C60,124 20,120 0,110Z"/></g><g fill="${INK}" opacity="0.85"><circle cx="-62" cy="20" r="11"/><circle cx="-76" cy="76" r="9"/><circle cx="62" cy="20" r="11"/><circle cx="76" cy="76" r="9"/></g>`,
    );
  if (extras.has('abdomen'))
    back.push(
      `<ellipse cx="62" cy="96" rx="58" ry="40" transform="rotate(-20 62 96)" fill="${p.fill(c)}" ${ink(4)}/><path d="M50,64 q14,30 0,64 M80,62 q12,24 4,54" fill="none" stroke="${dark(c, 0.3)}" stroke-width="3" opacity="0.6"/>`,
    );
  if (extras.has('hoppers'))
    back.push(
      `<g fill="${p.fill(dark(c, 0.08))}" ${ink(3.5)}><path d="M-40,108 C-80,60 -100,10 -96,-16 C-80,-18 -64,20 -40,60Z M40,108 C80,60 100,10 96,-16 C80,-18 64,20 40,60Z"/></g><path d="M-96,-14 L-74,116 M96,-14 L74,116" fill="none" ${ink(9)}/><path d="M-96,-14 L-74,116 M96,-14 L74,116" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    );
  if (extras.has('legs6'))
    back.push(
      `<path d="M-50,70 L-92,82 L-100,112 M50,70 L92,82 L100,112" fill="none" ${ink(9)}/><path d="M-50,70 L-92,82 L-100,112 M50,70 L92,82 L100,112" fill="none" stroke="${dark(c, 0.15)}" stroke-width="4" stroke-linecap="round"/>`,
    );
  if (extras.has('hump'))
    back.push(
      `<path d="M-50,20 C-50,-50 10,-50 10,10 C10,-40 60,-40 60,20Z" fill="${p.fill(c)}" ${ink(4)}/>`,
    );
  const antennae = extras.has('antennae')
    ? `<path d="M-24,-70 C-30,-100 -40,-110 -46,-120 M24,-70 C30,-100 40,-110 46,-120" fill="none" ${ink(4)}/><circle cx="-46" cy="-122" r="10" fill="#ffd36a" ${ink(3)}/><circle cx="46" cy="-122" r="10" fill="#ffd36a" ${ink(3)}/>`
    : '';
  const feelers = extras.has('feelers')
    ? `<g fill="none"><path d="M-20,-70 L-34,-112 L-64,-124 M20,-70 L34,-112 L64,-124" ${ink(8)}/><path d="M-20,-70 L-34,-112 L-64,-124 M20,-70 L34,-112 L64,-124" stroke="${o.headColor ?? c}" stroke-width="3" stroke-linecap="round"/></g>`
    : extras.has('whiskers')
      ? `<path d="M-18,-70 C-30,-130 -70,-160 -110,-150 M18,-70 C30,-130 70,-160 110,-150" fill="none" ${ink(4)}/>`
      : '';
  const nh = o.neckH ?? 160;
  const nw = o.neckW ?? 22;
  const neck = extras.has('neck')
    ? `<path d="M${-nw},40 C${-nw - 2},-40 ${-nw + 2},${-nh * 0.75} ${-nw + 4},${-nh} L${nw - 4},${-nh} C${nw - 2},${-nh * 0.75} ${nw + 2},-40 ${nw},40Z" fill="${p.fill(c)}" ${ink(3.5)}/>`
    : '';
  const headY = extras.has('neck') ? -40 - nh : -40;
  const body = `<ellipse cx="0" cy="60" rx="${o.wide ? 82 : 62}" ry="58" fill="${p.fill(c)}" ${ink(4)}/><ellipse cx="0" cy="72" rx="${o.wide ? 52 : 38}" ry="38" fill="${belly}"/>`;
  const toes = (x, y) =>
    `<path d="M${x},${y} l-16,12 M${x},${y} l0,14 M${x},${y} l16,12" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${x},${y} l-16,12 M${x},${y} l0,14 M${x},${y} l16,12" fill="none" stroke="${o.legColor ?? '#ffa63c'}" stroke-width="4" stroke-linecap="round"/>`;
  const leg = (x, top) =>
    `<path d="M${x},${top} V114" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M${x},${top} V114" fill="none" stroke="${o.legColor ?? '#ffa63c'}" stroke-width="6" stroke-linecap="round"/>${toes(x, 114)}`;
  const lift = o.feet === 'stilts' ? 70 : 0;
  const feet =
    o.feet === 'stilts'
      ? leg(-22, 40) + leg(22, 40)
      : o.feet === 'bird'
        ? leg(-28, 96) + leg(28, 96)
        : o.feet === 'webbed'
          ? `<path d="M-40,112 l-20,10 h40Z M40,112 l20,10 h-40Z" fill="#ffa63c" ${ink(3)}/>`
          : `<ellipse cx="-30" cy="114" rx="22" ry="13" fill="${p.fill(dark(c, 0.08))}" ${ink(3.5)}/><ellipse cx="30" cy="114" rx="22" ry="13" fill="${p.fill(dark(c, 0.08))}" ${ink(3.5)}/>`;
  const armsSvg =
    o.arms === 'none'
      ? ''
      : `<path d="M-56,40 C-76,56 -74,76 -60,80" fill="${c}" ${ink(3.5)}/><path d="M56,40 C${o.arms === 'up' ? '80,20 88,0 82,-14' : '76,56 74,76 60,80'}" fill="none" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`;
  const pattern = {
    stripes: `<g fill="none" stroke="${o.patternColor ?? '#2b1f3f'}" stroke-width="7" stroke-linecap="round" opacity="0.85"><path d="M-48,30 q10,8 4,20 M48,30 q-10,8 -4,20 M-56,70 q12,6 6,18 M56,70 q-12,6 -6,18"/></g>`,
    spots: `<g fill="${o.patternColor ?? dark(c, 0.3)}" opacity="0.8"><circle cx="-36" cy="30" r="9"/><circle cx="40" cy="50" r="11"/><circle cx="-44" cy="80" r="7"/><circle cx="46" cy="94" r="8"/></g>`,
    none: '',
  }[o.pattern ?? 'none'];
  const headPattern =
    o.pattern === 'stripes'
      ? `<path d="M-14,-96 v20 M0,-100 v24 M14,-96 v20" stroke="${o.patternColor ?? INK}" stroke-width="6" stroke-linecap="round" opacity="0.85"/>`
      : '';
  const snout = {
    fox: `<path d="M-26,0 C-14,24 14,24 26,0 C14,-6 -14,-6 -26,0Z" fill="${belly}"/><ellipse cx="0" cy="2" rx="8" ry="6" fill="${INK}"/>`,
    round: `<ellipse cx="0" cy="10" rx="26" ry="18" fill="${belly}" ${ink(3)}/><ellipse cx="0" cy="2" rx="9" ry="6.5" fill="${INK}"/>`,
    beak: `<path d="M-14,4 L0,24 L14,4Z" fill="#ffa63c" ${ink(3)}/>`,
    duck: `<ellipse cx="0" cy="12" rx="22" ry="10" fill="#ffa63c" ${ink(3)}/>`,
    trunk: `<path d="M-14,0 C-16,40 -6,70 20,74 C26,64 14,62 10,54 C8,40 12,20 14,0Z" fill="${p.fill(c)}" ${ink(3.5)}/>`,
    long: `<ellipse cx="0" cy="16" rx="34" ry="26" fill="${belly}" ${ink(3)}/><circle cx="-10" cy="14" r="4" fill="${INK}"/><circle cx="10" cy="14" r="4" fill="${INK}"/>`,
    hippo: `<ellipse cx="0" cy="22" rx="50" ry="30" fill="${light(c, 0.2)}" ${ink(3)}/><circle cx="-14" cy="14" r="5" fill="${INK}"/><circle cx="14" cy="14" r="5" fill="${INK}"/>`,
    pig: `<ellipse cx="0" cy="10" rx="24" ry="17" fill="${p.ball(light(c, 0.25))}" ${ink(3)}/><ellipse cx="-8" cy="10" rx="4" ry="6" fill="${dark(c, 0.45)}"/><ellipse cx="8" cy="10" rx="4" ry="6" fill="${dark(c, 0.45)}"/><path d="M-10,34 q10,8 20,0" fill="none" ${ink(2.5)}/>`,
    chicken: `<path d="M-14,0 L0,22 L14,0Z" fill="${o.beakColor ?? '#ffa63c'}" ${ink(3)}/><path d="M-8,20 C-12,44 4,48 6,30 C10,40 18,34 12,20Z" fill="${o.combColor ?? '#e8443a'}" ${ink(2.5)}/>`,
    hook: `<path d="M-18,-6 C-10,-14 16,-12 20,4 C24,20 14,34 4,38 C8,28 6,20 0,18 C-10,16 -18,8 -18,-6Z" fill="${p.fill(o.beakColor ?? '#ffc23a')}" ${ink(3)}/>`,
    dagger: `<path d="M-14,-2 C-6,-8 8,-8 14,-2 L2,42Z" fill="${o.beakColor ?? '#4a4a58'}" ${ink(3)}/>`,
    longbeak: `<path d="M-6,-4 C10,-12 30,-6 96,22 C40,18 10,16 -6,10Z" fill="${o.beakColor ?? '#f0b03a'}" ${ink(3)}/>`,
    croc: `<path d="M-16,18 C20,26 80,28 112,24 C122,30 114,40 102,40 C60,42 10,40 -16,30Z" fill="${belly}" ${ink(3)}/><path d="M6,20 l6,8 l6,-7 l6,8 l6,-7 l6,8 l6,-7 l6,8 l6,-7 l6,8 l6,-7 l6,8 l6,-7 l6,7" fill="#fff" ${ink(2)}/><path d="M-30,-6 C10,-18 90,-16 120,-6 C134,-2 134,16 120,20 C80,24 20,24 -30,16Z" fill="${p.fill(c)}" ${ink(3.5)}/><circle cx="118" cy="-6" r="6" fill="${c}" ${ink(2.5)}/><circle cx="118" cy="-6" r="2.5" fill="${INK}"/>`,
    rhino: `<ellipse cx="0" cy="22" rx="46" ry="28" fill="${light(c, 0.2)}" ${ink(3)}/><path d="M-16,4 C-14,-30 -4,-56 10,-66 C12,-34 16,-10 16,4Z" fill="${p.fill('#f3e2c0')}" ${ink(3)}/><circle cx="-14" cy="20" r="4.5" fill="${INK}"/><circle cx="14" cy="20" r="4.5" fill="${INK}"/><path d="M-10,36 q10,6 20,0" fill="none" ${ink(2.5)}/>`,
    beaver: `<ellipse cx="0" cy="10" rx="26" ry="18" fill="${belly}" ${ink(3)}/><ellipse cx="0" cy="2" rx="9" ry="6.5" fill="${INK}"/><rect x="-9" y="22" width="18" height="16" rx="3" fill="#fffaf0" ${ink(2.5)}/><path d="M0,22 v16" ${ink(2)}/>`,
    none: '',
  }[o.snout ?? 'round'];
  const horn = extras.has('horn')
    ? `<path d="M-12,-92 L0,-160 L12,-92Z" fill="${p.fill('#f3c37e', { from: 0.5 })}" ${ink(3)}/><path d="M-8,-110 l16,-6 M-6,-128 l12,-5" stroke="${INK}" stroke-width="2"/>`
    : '';
  const forelock =
    extras.has('horn') || extras.has('hairtuft')
      ? `<path d="M-30,-82 C-10,-110 30,-110 44,-70 C26,-84 6,-84 -6,-70 C-14,-80 -22,-82 -30,-82Z" fill="${o.maneColor ?? '#ff9ad0'}" ${ink(3)}/>`
      : '';
  const brows = extras.has('brows')
    ? `<path d="M-38,-46 L-10,-40 M38,-46 L10,-40" fill="none" ${ink(5)}/>`
    : '';
  const glasses = extras.has('glasses')
    ? `<g fill="none" ${ink(3)}><circle cx="-22" cy="-10" r="17"/><circle cx="22" cy="-10" r="17"/><path d="M-5,-10 H5"/></g>`
    : '';
  const scarf = extras.has('scarf')
    ? `<path d="M-50,6 C-20,24 20,24 50,6 L50,22 C20,40 -20,40 -50,22Z M20,30 l10,44 l20,-6 l-10,-36Z" fill="${p.fill(o.scarfColor ?? '#e05a5a')}" ${ink(3)}/>`
    : '';
  const head = `<g transform="translate(0 ${headY})">${antennae}${feelers}${ears[o.ears ?? 'round'](o.headColor ?? c, inner, o)}<ellipse cx="0" cy="-20" rx="${o.headW ?? 64}" ry="${o.headH ?? 58}" fill="${p.ball(o.headColor ?? c)}" ${ink(4)}/>${o.facePatch ? `<path d="M-50,-10 C-56,-60 -20,-70 0,-50 C20,-70 56,-60 50,-10 C44,24 -44,24 -50,-10Z" fill="${o.facePatch}"/>` : ''}${o.mask ? `<path d="M-50,-20 C-40,-40 -10,-36 0,-24 C10,-36 40,-40 50,-20 C40,0 10,-4 0,-12 C-10,-4 -40,0 -50,-20Z" fill="${o.mask}" opacity="0.9"/>` : ''}${headPattern}${horn}${forelock}${extras.has('cap') ? `<ellipse cx="0" cy="${-6 - (o.headH ?? 58)}" rx="24" ry="13" fill="${o.capColor ?? '#e0303a'}" ${ink(3)}/>` : ''}${face(p, { y: -24, gap: 22, sleepy: o.sleepy, mouth: o.mouth ?? 'none', size: 1 })}<g transform="translate(0 ${o.snout === 'trunk' || o.snout === 'hippo' || o.snout === 'rhino' ? -6 : 4})">${snout}</g>${brows}${o.snout === 'fox' || o.snout === 'round' ? `<path d="M-8,${o.snout === 'fox' ? 16 : 20} q8,7 16,0" fill="none" ${ink(2.5)}/>` : ''}${glasses}</g>`;
  const extrasFront = o.hat ? (hats[o.hat]?.(p) ?? '') : '';
  const lifted = `${back.join('')}${tails[o.tail ?? 'none'](c, o.tailTip ?? '#fffaf0')}${lift ? '' : feet}${neck}${body}${pattern}${armsSvg}${scarf}${head}<g transform="translate(0 ${headY + 20 + (o.hatDy ?? 0)})">${extrasFront}</g>${front.join('')}`;
  return `<g filter="url(#ink)">${lift ? `${feet}<g transform="translate(0 ${-lift})">${lifted}</g>` : lifted}</g>`;
}

/** Animal presets for the critter body plan. */
export const animals = {
  fox: {
    color: '#f08a3c',
    belly: '#fff3e0',
    ears: 'pointy',
    snout: 'fox',
    tail: 'bushy',
    inner: '#3a2a3a',
  },
  bunny: {
    color: '#f3ece6',
    belly: '#ffffff',
    ears: 'long',
    snout: 'round',
    tail: 'puff',
    inner: '#f6b3c3',
  },
  moonrabbit: {
    color: '#f8f4ff',
    belly: '#ffffff',
    ears: 'long',
    snout: 'round',
    tail: 'puff',
    inner: '#f6c3d8',
  },
  pup: { color: '#d9b48c', belly: '#fff3e0', ears: 'floppy', snout: 'round', tail: 'thin' },
  cat: {
    color: '#9aa0b8',
    belly: '#eef0f8',
    ears: 'pointy',
    snout: 'round',
    tail: 'thin',
    inner: '#f6b3c3',
  },
  wolf: {
    color: '#8c96b4',
    belly: '#e8ecf6',
    ears: 'pointy',
    snout: 'fox',
    tail: 'bushy',
    inner: '#5a5a7a',
  },
  bear: { color: '#a8724a', belly: '#f0d2b0', ears: 'round', snout: 'round', wide: true },
  moonbear: {
    color: '#c8c2e8',
    belly: '#f4f0ff',
    ears: 'round',
    snout: 'round',
    wide: true,
    inner: '#a99ad8',
  },
  mouse: {
    color: '#b8b0c4',
    belly: '#f4eef6',
    ears: 'big',
    snout: 'round',
    tail: 'thin',
    inner: '#f6b3c3',
  },
  badger: {
    color: '#8a8a96',
    belly: '#f2f2f2',
    ears: 'tiny',
    snout: 'round',
    mask: '#2b2b38',
    wide: true,
  },
  raccoon: {
    color: '#9a96a8',
    belly: '#ece8f0',
    ears: 'pointy',
    snout: 'round',
    mask: '#3a3448',
    tail: 'bushy',
    tailTip: '#3a3448',
  },
  lion: {
    color: '#f2b45a',
    belly: '#fff0cc',
    ears: 'round',
    snout: 'round',
    tail: 'lion',
    extras: ['mane'],
    maneColor: '#c8742e',
  },
  tiger: {
    color: '#f59a3c',
    belly: '#fff3e0',
    ears: 'round',
    snout: 'round',
    tail: 'thin',
    pattern: 'stripes',
  },
  zebra: {
    color: '#f6f4fa',
    belly: '#ffffff',
    ears: 'pointy',
    snout: 'long',
    tail: 'thin',
    pattern: 'stripes',
    extras: ['hairtuft'],
    maneColor: '#2b2b38',
  },
  elephant: {
    color: '#a8b0cc',
    belly: '#d8dcec',
    ears: 'big',
    snout: 'trunk',
    wide: true,
    inner: '#f2c0cc',
  },
  hippo: { color: '#a89ccc', belly: '#d8cff0', ears: 'tiny', snout: 'hippo', wide: true },
  giraffe: {
    color: '#f3c35a',
    belly: '#fff0c4',
    ears: 'pointy',
    snout: 'long',
    pattern: 'spots',
    patternColor: '#c8742e',
    extras: ['neck'],
    tail: 'thin',
  },
  goat: { color: '#f2ece2', belly: '#ffffff', ears: 'horns', snout: 'long', tail: 'puff' },
  sheep: {
    color: '#f6efe4',
    belly: '#ffffff',
    ears: 'floppy',
    snout: 'round',
    extras: ['fluff'],
    headW: 52,
    headH: 48,
  },
  reindeer: { color: '#b07a4a', belly: '#f0d6b4', ears: 'antlers', snout: 'round', tail: 'puff' },
  squirrel: {
    color: '#d07a3c',
    belly: '#ffe8cc',
    ears: 'pointy',
    snout: 'round',
    tail: 'curl',
    inner: '#f6b3b3',
  },
  hedgehog: {
    color: '#c8a07a',
    belly: '#fff0dc',
    ears: 'tiny',
    snout: 'round',
    extras: ['spikes'],
    spikeColor: '#8a5a3c',
  },
  porcupine: {
    color: '#b48a6a',
    belly: '#f6e4cc',
    ears: 'tiny',
    snout: 'round',
    extras: ['spikes'],
    spikeColor: '#6a4a3a',
  },
  sloth: {
    color: '#b49a7a',
    belly: '#e8d8c0',
    ears: 'none',
    snout: 'round',
    mask: '#7a5a44',
    sleepy: true,
  },
  otter: { color: '#9a6a4a', belly: '#f0dcc4', ears: 'tiny', snout: 'round', tail: 'thin' },
  kangaroo: {
    color: '#d8945a',
    belly: '#f6dcc0',
    ears: 'long',
    snout: 'long',
    tail: 'thin',
    inner: '#f6b3b3',
  },
  camel: {
    color: '#e0b47a',
    belly: '#f6e0c0',
    ears: 'tiny',
    snout: 'long',
    extras: ['hump'],
    tail: 'thin',
  },
  dragon: {
    color: '#6cc48a',
    belly: '#f6e8a8',
    ears: 'horns',
    snout: 'long',
    tail: 'dragon',
    extras: ['wings', 'plates'],
    wingColor: '#9ad8b0',
  },
  dino: {
    color: '#7ac46a',
    belly: '#f0f0b0',
    ears: 'none',
    snout: 'long',
    tail: 'dragon',
    extras: ['plates'],
    spikeColor: '#ffb06a',
    wide: true,
  },
  unicorn: {
    color: '#fbf4ff',
    belly: '#ffffff',
    ears: 'pointy',
    snout: 'long',
    tail: 'thin',
    extras: ['horn'],
    maneColor: '#ff9ad0',
    inner: '#f6c3e0',
  },
  yeti: {
    color: '#f2f4ff',
    belly: '#dfe6ff',
    ears: 'tiny',
    snout: 'round',
    extras: ['fluff'],
    fluffColor: '#ffffff',
    wide: true,
    mask: '#c9d4f6',
  },
  chameleon: {
    color: '#7ad08a',
    belly: '#d8f4b0',
    ears: 'none',
    snout: 'none',
    tail: 'curl',
    pattern: 'spots',
    patternColor: '#4aa0d8',
  },
  frog: {
    color: '#7ac45a',
    belly: '#e0f4b0',
    ears: 'none',
    snout: 'none',
    headW: 70,
    headH: 50,
    mouth: 'smile',
    extras: ['crown'],
  },
  owl: {
    color: '#a8845a',
    belly: '#f0dcc0',
    ears: 'pointy',
    snout: 'beak',
    extras: ['bugwings'],
    wingColor: '#c8a47a',
    inner: '#7a5a3a',
  },
  penguin: {
    color: '#3a3f6a',
    belly: '#ffffff',
    facePatch: '#ffffff',
    ears: 'none',
    snout: 'beak',
    feet: 'webbed',
    arms: 'none',
  },
  duck: {
    color: '#ffd84a',
    belly: '#fff3b0',
    ears: 'none',
    snout: 'duck',
    feet: 'webbed',
    arms: 'none',
  },
  swan: {
    color: '#f6f4ff',
    belly: '#ffffff',
    ears: 'none',
    snout: 'beak',
    feet: 'webbed',
    arms: 'none',
    extras: ['wings'],
    wingColor: '#ffffff',
  },
  flamingo: {
    color: '#ff9ab8',
    belly: '#ffd0dc',
    ears: 'none',
    snout: 'beak',
    extras: ['neck'],
    arms: 'none',
  },
  bird: {
    color: '#6aa8e8',
    belly: '#e0f0ff',
    ears: 'none',
    snout: 'beak',
    arms: 'none',
    extras: ['wings'],
  },
  magpie: {
    color: '#3a3f6a',
    belly: '#ffffff',
    facePatch: '#ffffff',
    ears: 'none',
    snout: 'beak',
    arms: 'none',
    extras: ['wings'],
    wingColor: '#5a7ad8',
  },
  bee: {
    color: '#ffd23a',
    belly: '#fff3a0',
    ears: 'none',
    snout: 'none',
    pattern: 'stripes',
    extras: ['bugwings'],
    mouth: 'smile',
  },
  moth: {
    color: '#cfc4f0',
    belly: '#f4f0ff',
    ears: 'none',
    snout: 'none',
    extras: ['bugwings'],
    wingColor: '#e8e0ff',
    mouth: 'smile',
  },
  firefly: {
    color: '#6a7ac8',
    belly: '#ffe680',
    ears: 'none',
    snout: 'none',
    extras: ['bugwings'],
    wingColor: '#e0f0ff',
    mouth: 'smile',
  },
  turtle: {
    color: '#8ad08a',
    belly: '#e8f4c0',
    ears: 'none',
    snout: 'none',
    extras: ['shell'],
    mouth: 'smile',
  },
  tortoise: {
    color: '#a8c07a',
    belly: '#f0f0c0',
    ears: 'none',
    snout: 'none',
    extras: ['shell'],
    shellColor: '#a87a4a',
    mouth: 'smile',
  },
  hare: { color: '#c89a6a', belly: '#f6e4cc', ears: 'long', snout: 'round', tail: 'puff' },
  horse: {
    color: '#c8844a',
    belly: '#f0d0a8',
    ears: 'pointy',
    snout: 'long',
    tail: 'thin',
    extras: ['hairtuft'],
    maneColor: '#5a3a2a',
  },
  poodle: {
    color: '#ffd0e0',
    belly: '#fff0f6',
    ears: 'floppy',
    snout: 'round',
    extras: ['fluff'],
    fluffColor: '#ffe0ee',
    tail: 'puff',
  },
  cow: {
    color: '#f6f2f0',
    belly: '#ffd8d8',
    ears: 'horns',
    snout: 'hippo',
    pattern: 'spots',
    patternColor: '#3a3448',
  },
  mole: { color: '#6a5a6a', belly: '#b8a8b8', ears: 'none', snout: 'round', extras: ['glasses'] },
  monkey: {
    color: '#a8744a',
    belly: '#f0d0a8',
    ears: 'round',
    snout: 'round',
    tail: 'curl',
    inner: '#f0d0a8',
  },
  joey: {
    color: '#d8945a',
    belly: '#f6dcc0',
    ears: 'long',
    snout: 'round',
    tail: 'thin',
    inner: '#f6b3b3',
  },
  redpanda: {
    color: '#d8643a',
    belly: '#3a2a3a',
    ears: 'pointy',
    snout: 'round',
    tail: 'bushy',
    tailTip: '#8a3a2a',
    mask: '#fff6e3',
    inner: '#fff6e3',
  },
  donkey: {
    color: '#a8a0b0',
    belly: '#e8e4ec',
    ears: 'long',
    snout: 'long',
    tail: 'thin',
    inner: '#d8c8d8',
  },
  peacock: {
    color: '#3a8ac8',
    belly: '#7ad0c8',
    ears: 'none',
    snout: 'beak',
    arms: 'none',
    extras: ['wings'],
    wingColor: '#3fb08a',
  },
  goose: {
    color: '#fffaf0',
    belly: '#ffffff',
    ears: 'none',
    snout: 'duck',
    feet: 'webbed',
    arms: 'none',
    extras: ['glasses'],
  },
  cygnet: {
    color: '#b8b4c8',
    belly: '#dcd8e8',
    ears: 'none',
    snout: 'duck',
    feet: 'webbed',
    arms: 'none',
  },
  crab: {
    color: '#ff7a5a',
    belly: '#ffb8a0',
    ears: 'none',
    snout: 'none',
    wide: true,
    arms: 'up',
    mouth: 'smile',
  },
  monster: {
    color: '#9a7ae0',
    belly: '#d8c8ff',
    ears: 'horns',
    snout: 'none',
    mouth: 'open',
    wide: true,
  },
  blob: {
    color: '#b8b4c8',
    belly: '#dcd8e8',
    ears: 'none',
    snout: 'none',
    mouth: 'smile',
    wide: true,
    arms: 'none',
  },
  alien: {
    color: '#8ae0a0',
    belly: '#d8ffe0',
    ears: 'none',
    snout: 'none',
    mouth: 'open',
    extras: ['antennae'],
  },
  pig: {
    color: '#f6b0c0',
    belly: '#ffe0e8',
    ears: 'pointy',
    inner: '#e8849c',
    snout: 'pig',
    tail: 'pig',
    wide: true,
  },
  rooster: {
    color: '#fff6ea',
    belly: '#ffffff',
    ears: 'comb',
    snout: 'chicken',
    tail: 'rooster',
    tailTip: '#3f8a6a',
    feet: 'bird',
    arms: 'none',
    extras: ['wings'],
    wingColor: '#e8843a',
  },
  hen: {
    color: '#d8945a',
    belly: '#f6dcc0',
    ears: 'comb',
    snout: 'chicken',
    tail: 'hen',
    feet: 'bird',
    arms: 'none',
    extras: ['wings'],
    wingColor: '#c07a42',
  },
  eagle: {
    color: '#8a5a3a',
    belly: '#c89a6a',
    headColor: '#fffaf0',
    ears: 'none',
    snout: 'hook',
    tail: 'fan',
    feet: 'bird',
    arms: 'none',
    extras: ['wings', 'brows'],
    wingColor: '#6a4230',
  },
  crow: {
    color: '#3a3a4e',
    belly: '#5a5a70',
    ears: 'none',
    snout: 'dagger',
    tail: 'fan',
    tailTip: '#2e2e40',
    feet: 'bird',
    legColor: '#5a5a6a',
    arms: 'none',
    extras: ['wings'],
    wingColor: '#2e2e40',
  },
  crane: {
    color: '#f6f4fa',
    belly: '#ffffff',
    ears: 'none',
    snout: 'longbeak',
    feet: 'stilts',
    legColor: '#5a5a6a',
    arms: 'none',
    extras: ['wings', 'neck'],
    wingColor: '#3a3a4e',
    neckH: 80,
    neckW: 14,
    headW: 50,
    headH: 46,
    hatDy: 12,
  },
  crocodile: {
    color: '#6aa85a',
    belly: '#e0eeb0',
    ears: 'bumps',
    snout: 'croc',
    tail: 'croc',
    pattern: 'spots',
    patternColor: '#4a8a4a',
    headW: 62,
    headH: 50,
    wide: true,
  },
  rhino: {
    color: '#a8a8b8',
    belly: '#d8d8e4',
    ears: 'nubs',
    inner: '#d8c0c8',
    snout: 'rhino',
    tail: 'thin',
    wide: true,
  },
  llama: {
    color: '#f2e6d0',
    belly: '#fffaf0',
    ears: 'banana',
    inner: '#d8b8a0',
    snout: 'long',
    extras: ['neck', 'fluff', 'hairtuft'],
    fluffColor: '#f6ecd8',
    maneColor: '#f6ecd8',
    neckH: 70,
    neckW: 26,
    headW: 50,
    headH: 50,
    hatDy: 8,
  },
  beaver: {
    color: '#9a6440',
    belly: '#e8c8a0',
    ears: 'tiny',
    snout: 'beaver',
    tail: 'flat',
    wide: true,
  },
  ant: {
    color: '#b0503a',
    belly: '#d8806a',
    ears: 'none',
    snout: 'none',
    mouth: 'smile',
    extras: ['feelers', 'abdomen', 'legs6'],
  },
  grasshopper: {
    color: '#8ac84a',
    belly: '#d8f0a0',
    ears: 'none',
    snout: 'none',
    mouth: 'smile',
    extras: ['whiskers', 'hoppers'],
    headH: 52,
  },
  beetle: {
    color: '#3a3a5a',
    belly: '#6a6a8a',
    ears: 'none',
    snout: 'none',
    mouth: 'smile',
    extras: ['feelers', 'elytra'],
    shellColor: '#e8443a',
  },
};

/** A creature from a preset, with any changes. */
export const animal = (p, name, over = {}) => {
  const base = animals[name];
  const extras = [...(base.extras ?? []), ...(over.extras ?? [])];
  return critter(p, { ...base, ...over, extras });
};

/** A whale (or big fish) swimming to the left, with a spout. */
export function whale(p, { color = '#5a7ad8', spout = true, sleepy = false } = {}) {
  return `<g filter="url(#ink)">${spout ? `<g fill="#cfeeff" ${ink(3)}><path d="M-60,-120 C-80,-170 -110,-170 -120,-150 C-100,-150 -84,-140 -70,-118Z"/><path d="M-50,-120 C-40,-180 -10,-180 0,-160 C-20,-156 -34,-140 -40,-118Z"/></g>` : ''}
<path d="M-150,10 C-150,-90 60,-120 130,-30 C150,-10 170,-20 190,-60 C210,-40 200,0 180,10 C200,30 210,60 190,70 C170,40 150,40 130,50 C60,120 -150,110 -150,10Z" fill="${p.fill(color)}" ${ink(4)}/>
<path d="M-140,30 C-80,90 40,90 110,46 C40,60 -60,60 -140,30Z" fill="${light(color, 0.55)}"/>
<path d="M-60,40 C-40,70 -10,76 10,60" fill="none" ${ink(3)} opacity="0.5"/>
${face(p, { x: -80, y: -10, gap: 16, sleepy, mouth: 'smile' })}</g>`;
}

/** A friendly snake coiled in a pile, head up, with a forked tongue. */
export function snake(
  p,
  {
    color = '#7ac45a',
    belly = '#f0f0a8',
    patternColor,
    pattern = 'diamonds',
    sleepy = false,
    mouth = 'smile',
    tongue = true,
    hat,
  } = {},
) {
  const spots = patternColor ?? dark(color, 0.3);
  const coil = (cy, rx, ry) =>
    `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" fill="${p.fill(color)}" ${ink(4)}/>${
      pattern === 'none'
        ? ''
        : [-0.6, -0.2, 0.2, 0.6]
            .map(
              (t) =>
                `<path d="M${f(t * rx - 9)},${cy + ry * 0.35} l9,-9 l9,9 l-9,9Z" fill="${spots}" opacity="0.8"/>`,
            )
            .join('')
    }`;
  const neck = 'M-6,40 C-40,0 40,-20 10,-70';
  return `<g filter="url(#ink)"><path d="M90,110 C120,122 140,120 160,104 C150,128 120,136 84,124Z" fill="${p.fill(color)}" ${ink(3.5)}/>${coil(100, 112, 34)}${coil(64, 92, 32)}${coil(32, 70, 28)}
<path d="${neck}" fill="none" stroke="${INK}" stroke-width="48" stroke-linecap="round"/><path d="${neck}" fill="none" stroke="${color}" stroke-width="40" stroke-linecap="round"/><path d="${neck}" fill="none" stroke="${belly}" stroke-width="16" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="10" cy="-84" rx="58" ry="44" fill="${p.ball(color)}" ${ink(4)}/>
${face(p, { x: 10, y: -92, gap: 18, size: 0.85, sleepy, mouth })}${tongue && !sleepy && (mouth === 'smile' || mouth === 'open') ? `<path d="M10,-72 V-48 l-8,9 M10,-48 l8,9" fill="none" stroke="#e05a7a" stroke-width="5" stroke-linecap="round"/>` : ''}${hat ? `<g transform="translate(10 -44) scale(0.85)">${hats[hat]?.(p) ?? ''}</g>` : ''}</g>`;
}

export function fish(p, { color = '#ff8a4a', fin = '#ffd36a', stripes = false } = {}) {
  return `<g filter="url(#ink)"><path d="M70,0 L130,-50 L120,0 L130,50Z" fill="${p.fill(fin)}" ${ink(3.5)}/><ellipse cx="0" cy="0" rx="90" ry="62" fill="${p.ball(color)}" ${ink(4)}/>${stripes ? `<path d="M-20,-58 C-30,-20 -30,20 -20,58 M20,-56 C10,-20 10,20 20,56" fill="none" stroke="#fff" stroke-width="12"/>` : ''}<path d="M-10,-60 C10,-90 50,-80 50,-50Z" fill="${fin}" ${ink(3)}/>${face(p, { x: -40, y: -8, gap: 14, mouth: 'smile', size: 0.9 })}</g>`;
}

export function octopus(p, { color = '#e57ab8' } = {}) {
  const legs = [-90, -54, -18, 18, 54, 90]
    .map(
      (x, i) =>
        `<path d="M${x * 0.6},30 C${x},80 ${x + (i % 2 ? 30 : -30)},110 ${x + (i % 2 ? 10 : -10)},140" fill="none" stroke="${color}" stroke-width="24" stroke-linecap="round"/>`,
    )
    .join('');
  return `<g filter="url(#ink)">${legs}<path d="M-80,40 C-110,-120 110,-120 80,40 C40,60 -40,60 -80,40Z" fill="${p.ball(color)}" ${ink(4)}/>${face(p, { y: -10, gap: 24, mouth: 'smile' })}</g>`;
}

/** A friendly boxy robot with a screen face and an antenna light. */
export function robot(
  p,
  {
    color = '#9ab8e0',
    accent = '#ffb04a',
    screen = '#2a3a6a',
    sleepy = false,
    wobbly = false,
  } = {},
) {
  return `<g filter="url(#ink)">
<path d="M-30,110 v40 h-26 M30,110 v40 h26" fill="none" ${ink(10)}/><path d="M-30,110 v40 h-26 M30,110 v40 h26" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>
<rect x="-70" y="10" width="140" height="110" rx="22" fill="${p.fill(color)}" ${ink(4)}/>
<circle cx="-30" cy="60" r="12" fill="${accent}" ${ink(3)}/><rect x="0" y="48" width="40" height="10" rx="5" fill="${light(color, 0.5)}" ${ink(2)}/><rect x="0" y="66" width="30" height="10" rx="5" fill="${light(color, 0.5)}" ${ink(2)}/>
<path d="M-70,40 C-100,40 -110,70 -100,90 M70,40 C100,30 112,0 108,-20" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M-70,40 C-100,40 -110,70 -100,90 M70,40 C100,30 112,0 108,-20" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round"/>
<g transform="rotate(${wobbly ? -8 : 0})"><path d="M0,-110 V-150" ${ink(4)}/><circle cx="0" cy="-156" r="12" fill="${p.ball(accent)}" ${ink(3)}/><circle cx="0" cy="-156" r="30" fill="${p.glow(accent, 0.6)}"/>
<rect x="-80" y="-112" width="160" height="120" rx="30" fill="${p.fill(color)}" ${ink(4)}/><rect x="-60" y="-92" width="120" height="80" rx="20" fill="${screen}" ${ink(3)}/>
<g transform="translate(0 -52)">${sleepy ? `<path d="M-34,0 q10,8 20,0 M14,0 q10,8 20,0" fill="none" stroke="#9ff0ff" stroke-width="5" stroke-linecap="round"/>` : `<circle cx="-24" cy="-4" r="10" fill="#9ff0ff"/><circle cx="24" cy="-4" r="10" fill="#9ff0ff"/>`}<path d="M-14,16 q14,10 28,0" fill="none" stroke="#9ff0ff" stroke-width="5" stroke-linecap="round"/></g>
<circle cx="-86" cy="-52" r="12" fill="${accent}" ${ink(3)}/><circle cx="86" cy="-52" r="12" fill="${accent}" ${ink(3)}/></g></g>`;
}

export function snowman(p, { scarf = '#e05a5a', hat = true } = {}) {
  return `<g filter="url(#ink)"><circle cx="0" cy="80" r="80" fill="${p.ball('#ffffff')}" ${ink(4)}/><circle cx="0" cy="-40" r="58" fill="${p.ball('#ffffff')}" ${ink(4)}/>
<path d="M-60,0 C-100,-20 -120,-40 -130,-70 M60,0 C100,-20 120,-40 130,-70" fill="none" stroke="#7a4a2a" stroke-width="7" stroke-linecap="round"/>
<path d="M-52,4 C-20,20 20,20 52,4 L50,20 C20,36 -20,36 -50,20Z M20,26 l6,50 l20,-4 l-6,-44Z" fill="${p.fill(scarf)}" ${ink(3)}/>
${face(p, { y: -50, gap: 18, mouth: 'smile' })}<path d="M0,-38 L40,-30 L0,-26Z" fill="#ff9a3c" ${ink(2.5)}/>
<g fill="${INK}"><circle cx="0" cy="56" r="6"/><circle cx="0" cy="86" r="6"/><circle cx="0" cy="116" r="6"/></g>
${hat ? `<rect x="-40" y="-130" width="80" height="50" rx="6" fill="${p.fill('#3a3266')}" ${ink(3)}/><rect x="-60" y="-86" width="120" height="14" rx="7" fill="#3a3266" ${ink(3)}/>` : ''}</g>`;
}

export function mermaid(p, { look = kids[0], tail = '#4fc4b8' } = {}) {
  return `<g filter="url(#ink)"><path d="M-40,60 C-50,140 -10,200 40,220 C70,240 90,230 110,250 C120,220 100,190 70,200 C40,180 30,120 40,60Z" fill="${p.fill(tail)}" ${ink(4)}/>
<path d="M-30,100 q10,8 20,0 M-26,130 q10,8 20,0 M-10,160 q10,8 20,0" fill="none" stroke="${light(tail, 0.5)}" stroke-width="3"/>
<g transform="translate(0 -30) scale(0.95)">${child(p, { look, outfit: '#c58cff', pose: 'up', mouth: 'smile' }).replace(/<path d="M-24,150[^>]*\/>/, '')}</g></g>`;
}

export function butterfly(p, { color = '#ff9ad0', color2 = '#ffd36a' } = {}) {
  return `<g filter="url(#ink)"><g ${ink(3.5)}><path d="M0,0 C-60,-110 -150,-60 -110,10 C-90,40 -30,30 0,0Z" fill="${p.fill(color)}"/><path d="M0,0 C60,-110 150,-60 110,10 C90,40 30,30 0,0Z" fill="${p.fill(color)}"/><path d="M0,10 C-40,30 -90,80 -50,100 C-20,110 -6,60 0,10Z" fill="${p.fill(color2)}"/><path d="M0,10 C40,30 90,80 50,100 C20,110 6,60 0,10Z" fill="${p.fill(color2)}"/></g>
<g fill="#fff" opacity="0.6"><circle cx="-80" cy="-30" r="12"/><circle cx="80" cy="-30" r="12"/></g>
<ellipse cx="0" cy="20" rx="12" ry="56" fill="${p.fill('#6a4a8a')}" ${ink(3)}/><circle cx="0" cy="-42" r="18" fill="${p.ball('#6a4a8a')}" ${ink(3)}/><path d="M-6,-56 C-20,-90 -30,-96 -36,-92 M6,-56 C20,-90 30,-96 36,-92" fill="none" ${ink(3)}/>${face(p, { y: -44, gap: 8, size: 0.5, mouth: 'smile' })}</g>`;
}

export function snail(p, { shell = '#f2a05a', body = '#c8e08a' } = {}) {
  return `<g filter="url(#ink)"><path d="M-130,60 C-120,20 -70,20 -60,-10 L-40,-30 C-60,-40 -70,-60 -60,-70 M-40,-30 C-30,-50 -20,-70 -10,-74" fill="none" ${ink(4)}/>
<path d="M-140,80 C-140,40 -100,30 -60,30 L120,30 C140,30 150,80 120,80Z" fill="${p.fill(body)}" ${ink(4)}/>
<circle cx="30" cy="-20" r="90" fill="${p.ball(shell)}" ${ink(4)}/><path d="M30,-20 m0,-60 a60,60 0 1 1 -1,0 m1,22 a38,38 0 1 0 1,0 m-1,18 a20,20 0 1 1 -1,0" fill="none" ${ink(3)} opacity="0.7"/>
<circle cx="-110" cy="40" r="40" fill="${p.ball(body)}" ${ink(4)}/>${face(p, { x: -110, y: 36, gap: 12, size: 0.7, mouth: 'smile' })}<circle cx="-60" cy="-70" r="7" fill="${INK}"/><circle cx="-10" cy="-74" r="7" fill="${INK}"/></g>`;
}

export function ghost(p, { color = '#f6f2ff' } = {}) {
  return `<g filter="url(#ink)"><path d="M-80,100 C-90,-20 -60,-110 0,-110 C60,-110 90,-20 80,100 C60,80 50,110 30,96 C10,110 -10,90 -30,104 C-50,90 -60,110 -80,100Z" fill="${p.fill(color)}" ${ink(4)}/>${face(p, { y: -30, gap: 26, mouth: 'o' })}</g>`;
}

/** A friendly mummy, neatly wrapped, with one loose end trailing. */
export function mummy(p, { color = '#f1e4c8' } = {}) {
  const strip = (d) => `<path d="${d}" fill="none" ${ink(2.5)} opacity="0.55"/>`;
  return `<g filter="url(#ink)"><path d="M60,70 C110,70 90,120 140,112" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round"/>
<path d="M-30,90 L-30,140 M30,90 L30,140" stroke="${dark(color, 0.08)}" stroke-width="38" stroke-linecap="round"/>
<path d="M-56,10 L-104,-26" stroke="${dark(color, 0.05)}" stroke-width="30" stroke-linecap="round"/><path d="M56,14 L88,58" stroke="${dark(color, 0.05)}" stroke-width="30" stroke-linecap="round"/>
<path d="M-62,-6 C-72,60 -60,110 0,110 C60,110 72,60 62,-6Z" fill="${p.fill(color)}" ${ink(4)}/>${strip('M-64,26 Q0,46 64,20')}${strip('M-64,56 Q0,40 64,62')}${strip('M-58,82 Q0,98 58,80')}
<ellipse cx="0" cy="-70" rx="74" ry="72" fill="${p.ball(color)}" ${ink(4)}/>${strip('M-58,-114 Q0,-92 60,-112')}${strip('M-50,-22 Q0,-10 52,-24')}${strip('M-30,-134 Q10,-122 40,-130')}
<path d="M-66,-88 Q0,-104 66,-88 L68,-56 Q0,-42 -68,-56Z" fill="${dark(color, 0.18)}" opacity="0.6"/>${face(p, { y: -72, gap: 26, mouth: 'smile' })}</g>`;
}

/** A kindly inventor in goggles and a lab coat, his hair standing out with static. */
export function inventor(p, { coat = '#3f9c97', skin = '#d9a47c', hair = '#d5d3dc' } = {}) {
  const strands = Array.from({ length: 25 }, (_, i) => {
    const angle = Math.PI * (1.1 + (i / 24) * 0.8) + (i % 2 ? 0.02 : -0.02);
    const reach = i % 2 ? 150 : 134;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    return `M${(cos * 56).toFixed(1)},${(-66 + sin * 56).toFixed(1)} L${(cos * reach).toFixed(1)},${(-66 + sin * reach).toFixed(1)}`;
  }).join(' ');
  const goggle = (x) =>
    `<circle cx="${x}" cy="-126" r="21" fill="#cfeef2" stroke="#8a5a34" stroke-width="8"/>`;
  return `<g filter="url(#ink)"><path d="${strands}" fill="none" stroke="${dark(hair, 0.35)}" stroke-width="11" stroke-linecap="round"/><path d="${strands}" fill="none" stroke="${hair}" stroke-width="6" stroke-linecap="round"/>
<path d="M-24,120 L-24,150 M24,120 L24,150" stroke="#4b4a63" stroke-width="28" stroke-linecap="round"/>
<path d="M-50,18 L-104,-20" stroke="${dark(coat, 0.1)}" stroke-width="30" stroke-linecap="round"/><path d="M50,18 L104,-20" stroke="${dark(coat, 0.1)}" stroke-width="30" stroke-linecap="round"/>
<circle cx="-112" cy="-28" r="15" fill="${skin}" ${ink(3)}/><circle cx="112" cy="-28" r="15" fill="${skin}" ${ink(3)}/>
<path d="M-54,-8 C-60,50 -68,90 -72,128 L72,128 C68,90 60,50 54,-8Z" fill="${p.fill(coat)}" ${ink(4)}/><path d="M0,14 L0,126" ${ink(3)}/>
<path d="M0,8 L-24,-4 L-24,20Z M0,8 L24,-4 L24,20Z" fill="#f2b84b" ${ink(3)}/>
<circle cx="0" cy="-66" r="68" fill="${p.ball(skin)}" ${ink(4)}/><path d="M-66,-118 Q0,-138 66,-118" fill="none" stroke="#8a5a34" stroke-width="9"/>${goggle(-26)}${goggle(26)}${face(p, { y: -58, gap: 26, mouth: 'open' })}</g>`;
}
