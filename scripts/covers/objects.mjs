// Story objects (a runaway cake, a dreidel, a lantern...) and the small props
// scattered around a cover (confetti, bubbles, snow, music notes...).
import { face } from './characters.mjs';
import { INK, W, H, at, dark, f, ink, light, pick, starPath, blobPath } from './lib.mjs';

const legs = (y = 60, c = INK) =>
  `<path d="M-24,${y} l-8,50 l-18,4 M24,${y} l8,50 l18,4" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const happy = (p, y, o = {}) =>
  face(p, { y, gap: 22, mouth: o.mouth ?? 'smile', sleepy: o.sleepy, ...o });

export const objects = {
  cake: (p, o) => `<g filter="url(#ink)">${o.legs ? legs(80) : ''}
<rect x="-110" y="0" width="220" height="90" rx="16" fill="${p.fill(o.color ?? '#ff9ec0')}" ${ink(4)}/>
<rect x="-84" y="-80" width="168" height="84" rx="14" fill="${p.fill(o.color2 ?? '#ffd0e0')}" ${ink(4)}/>
<path d="M-110,10 q18,26 36,0 q18,26 36,0 q18,26 36,0 q18,26 36,0 q18,26 36,0 q18,26 36,0 v-14 h-220Z" fill="#fff6f0" ${ink(3)}/>
<path d="M-84,-70 q14,22 28,0 q14,22 28,0 q14,22 28,0 q14,22 28,0 q14,22 28,0 q14,22 28,0 v-14 h-168Z" fill="#fff6f0" ${ink(3)}/>
${[-50, 0, 50].map((x) => `<rect x="${x - 6}" y="-128" width="12" height="48" rx="4" fill="${['#8ac4ff', '#ffd36a', '#b38cff'][(x + 50) / 50]}" ${ink(2.5)}/><path d="M${x},-150 q10,12 0,20 q-10,-8 0,-20Z" fill="#ffb84a"/><circle cx="${x}" cy="-140" r="18" fill="${p.glow('#ffd36a', 0.7)}"/>`).join('')}
<circle cx="0" cy="-92" r="0"/>${o.cherry ? `<circle cx="70" cy="-92" r="14" fill="${p.ball('#e0304a')}" ${ink(3)}/>` : ''}
${o.face !== false ? happy(p, 40, { mouth: o.mouth ?? 'open' }) : ''}
${[
  [-90, 60],
  [80, 30],
  [-30, 70],
  [50, 70],
]
  .map(
    ([x, y], i) =>
      `<rect x="${x}" y="${y}" width="10" height="5" rx="2" transform="rotate(${i * 40} ${x} ${y})" fill="${['#ffd36a', '#8ac4ff', '#9ae08a', '#b38cff'][i]}"/>`,
  )
  .join('')}</g>`,

  cupcake: (
    p,
    o,
  ) => `<g filter="url(#ink)">${o.legs ? legs(60) : ''}<path d="M-70,0 L-54,80 H54 L70,0Z" fill="${p.fill(o.color ?? '#8ac4ff')}" ${ink(4)}/><path d="M-50,10 v62 M-25,10 v66 M0,10 v66 M25,10 v66 M50,10 v62" stroke="${INK}" stroke-width="2" opacity="0.3"/>
<path d="M-84,6 C-100,-30 -60,-50 -40,-56 C-40,-90 0,-110 20,-90 C50,-100 80,-70 70,-46 C100,-40 100,0 84,6Z" fill="${p.fill(o.frosting ?? '#ffb8d8')}" ${ink(4)}/><circle cx="10" cy="-104" r="16" fill="${p.ball('#e0304a')}" ${ink(3)}/>${o.face !== false ? happy(p, -26, { mouth: o.mouth ?? 'open', size: 0.9 }) : ''}</g>`,

  dreidel: (p, o) =>
    `<g filter="url(#ink)"><rect x="-10" y="-150" width="20" height="60" rx="8" fill="${p.fill('#c8a06a')}" ${ink(3.5)}/><path d="M-70,-90 H70 V20 L0,110 L-70,20Z" fill="${p.fill(o.color ?? '#5a8ae0', { diagonal: true })}" ${ink(4)}/><path d="M0,-90 V110" ${ink(2.5)} opacity="0.4"/><path d="M-36,-46 h30 v40 M14,-50 h22 v46" fill="none" stroke="#f3c37e" stroke-width="7" stroke-linecap="round"/></g>`,

  menorah: (p, o) => {
    const cups = [-120, -90, -60, -30, 0, 30, 60, 90, 120];
    return `<g filter="url(#ink)"><path d="M0,0 V120 M-60,150 H60" fill="none" stroke="#e9b85a" stroke-width="14" stroke-linecap="round"/>${[30, 60, 90, 120].map((r) => `<path d="M${-r},-20 C${-r},${r * 0.9} ${r},${r * 0.9} ${r},-20" fill="none" stroke="#e9b85a" stroke-width="9"/>`).join('')}
${cups.map((x) => `<rect x="${x - 7}" y="${x === 0 ? -70 : -56}" width="14" height="36" rx="3" fill="#f6f0ff" ${ink(2)}/><circle cx="${x}" cy="${x === 0 ? -84 : -70}" r="20" fill="${p.glow('#ffd36a', 0.8)}"/><path d="M${x},${x === 0 ? -96 : -82} q8,10 0,16 q-8,-6 0,-16Z" fill="#ffb84a"/>`).join('')}</g>`;
  },

  lantern: (
    p,
    o,
  ) => `<g filter="url(#ink)"><circle r="${o.glowR ?? 150}" fill="${p.glow(o.light ?? '#ffcf6a', 0.6)}"/><path d="M0,-130 V-96" ${ink(4)}/><rect x="-36" y="-100" width="72" height="16" rx="6" fill="${p.fill('#c8902a')}" ${ink(3)}/>
<ellipse cx="0" cy="0" rx="${o.round === false ? 60 : 82}" ry="90" fill="${p.ball(o.color ?? '#e8443a')}" ${ink(4)}/><path d="M-40,-80 C-60,-30 -60,30 -40,80 M0,-90 V90 M40,-80 C60,-30 60,30 40,80" fill="none" ${ink(2.5)} opacity="0.45"/>
<rect x="-36" y="84" width="72" height="16" rx="6" fill="${p.fill('#c8902a')}" ${ink(3)}/><path d="M-12,100 v40 M0,100 v50 M12,100 v40" stroke="#f3c37e" stroke-width="5" stroke-linecap="round"/>${o.face ? happy(p, -6, { mouth: 'smile' }) : ''}</g>`,

  paperLantern: (p, o) =>
    `<g filter="url(#ink)"><circle r="120" fill="${p.glow('#ffe08a', 0.6)}"/><path d="M0,-110 V-80" ${ink(3)}/><path d="M-40,-80 H40 L56,70 H-56Z" fill="${p.fill(o.color ?? '#ffd36a')}" ${ink(4)}/><path d="M-48,-20 H48 M-52,20 H52" ${ink(2)} opacity="0.4"/><path d="${starPath(18)}" transform="translate(0 0)" fill="#fff6d0" opacity="0.9"/></g>`,

  pumpkin: (
    p,
    o,
  ) => `<g filter="url(#ink)">${o.glow ? `<circle r="150" fill="${p.glow('#ffb84a', 0.55)}"/>` : ''}<path d="M0,-80 C-4,-100 6,-116 22,-120" fill="none" stroke="#5a8a3a" stroke-width="12" stroke-linecap="round"/>
<ellipse cx="-50" cy="0" rx="56" ry="78" fill="${p.ball(o.color ?? '#f58a2a')}" ${ink(4)}/><ellipse cx="50" cy="0" rx="56" ry="78" fill="${p.ball(o.color ?? '#f58a2a')}" ${ink(4)}/><ellipse cx="0" cy="0" rx="56" ry="84" fill="${p.ball(light(o.color ?? '#f58a2a', 0.1))}" ${ink(4)}/>
${o.glow ? `<path d="M-50,-20 l18,-22 l18,22Z M14,-20 l18,-22 l18,22Z M-44,20 q44,40 88,0 q-44,16 -88,0Z" fill="#ffe08a" ${ink(2.5)}/>` : happy(p, -6, { mouth: 'smile' })}</g>`,

  hauntedHouse: (
    p,
    o,
  ) => `<g filter="url(#ink)"><rect x="-120" y="-120" width="240" height="200" fill="${p.fill(o.color ?? '#7a5aa8')}" ${ink(4)}/><path d="M-140,-116 L-30,-230 L0,-200 L40,-250 L140,-116Z" fill="${p.fill('#3a2f6a')}" ${ink(4)}/>
<rect x="20" y="-270" width="30" height="60" fill="${p.fill('#5a4a8a')}" ${ink(3)}/>
${[
  [-80, -80],
  [40, -80],
  [-80, -10],
  [40, -10],
]
  .map(
    ([x, y], i) =>
      `<rect x="${x}" y="${y}" width="44" height="50" rx="22" fill="#ffd36a" ${ink(3)}/>${i === 1 ? happy(p, y + 24, { size: 0.45, mouth: 'open', x: x + 22, gap: 18 }) : ''}`,
  )
  .join('')}
<path d="M-24,80 v-60 a24,24 0 0 1 48,0 v60Z" fill="#3a2f4a" ${ink(3)}/><circle r="220" fill="${p.glow('#ffb84a', 0.25)}"/></g>`,

  rocket: (
    p,
    o,
  ) => `<g filter="url(#ink)"><path d="M-30,110 C-30,170 0,200 0,220 C0,200 30,170 30,110Z" fill="#ffb84a" ${ink(3)}/><path d="M-16,110 C-16,150 0,170 0,180 C0,170 16,150 16,110Z" fill="#fff3a0"/>
<path d="M-50,40 L-100,120 L-46,110Z M50,40 L100,120 L46,110Z" fill="${p.fill(o.fin ?? '#e05a5a')}" ${ink(4)}/>
<path d="M0,-170 C70,-110 70,40 50,120 H-50 C-70,40 -70,-110 0,-170Z" fill="${p.fill(o.color ?? '#f2f0f8')}" ${ink(4)}/>
<circle cx="0" cy="-30" r="34" fill="${p.ball('#8ac4ff')}" ${ink(4)}/>${o.cardboard ? `<path d="M-40,40 l20,10 M30,0 l14,20 M-30,-80 l16,6" stroke="#a87a4a" stroke-width="4"/>` : ''}</g>`,

  balloon: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,${(o.r ?? 90) + 10} C-20,${(o.r ?? 90) + 60} 20,${(o.r ?? 90) + 100} 0,${(o.r ?? 90) + 170}" fill="none" ${ink(3)}/><ellipse cx="0" cy="0" rx="${o.r ?? 90}" ry="${(o.r ?? 90) * 1.15}" fill="${p.ball(o.color ?? '#e8443a')}" ${ink(4)}/><path d="M-10,${(o.r ?? 90) * 1.15} l10,14 l10,-14Z" fill="${o.color ?? '#e8443a'}" ${ink(3)}/><ellipse cx="${-(o.r ?? 90) * 0.4}" cy="${-(o.r ?? 90) * 0.5}" rx="${(o.r ?? 90) * 0.16}" ry="${(o.r ?? 90) * 0.28}" fill="#fff" opacity="0.6" transform="rotate(30 ${-(o.r ?? 90) * 0.4} ${-(o.r ?? 90) * 0.5})"/>${o.face ? happy(p, 0, { mouth: o.mouth ?? 'smile' }) : ''}</g>`,

  hotAirBalloon: (
    p,
    o,
  ) => `<g filter="url(#ink)"><path d="M-30,110 L-36,150 M30,110 L36,150" ${ink(3)}/><rect x="-44" y="146" width="88" height="60" rx="8" fill="${p.fill('#c8904a')}" ${ink(4)}/><path d="M-44,166 H44 M-44,186 H44" ${ink(2)} opacity="0.5"/>
<path d="M0,-150 C110,-150 130,-20 40,110 H-40 C-130,-20 -110,-150 0,-150Z" fill="${p.fill(o.color ?? '#ff7a6a')}" ${ink(4)}/><path d="M0,-150 C40,-120 40,40 16,110 M0,-150 C-40,-120 -40,40 -16,110" fill="${o.color2 ?? '#ffd36a'}" ${ink(3)}/>${o.face ? happy(p, -40, { mouth: o.mouth ?? 'o' }) : ''}</g>`,

  kite: (
    p,
    o,
  ) => `<g filter="url(#ink)"><path d="M0,140 C-30,190 30,230 -10,290 C-40,330 10,350 -20,400" fill="none" ${ink(3)}/>${[180, 240, 300, 360].map((y, i) => `<path d="M-14,${y} l14,-10 l14,10 l-14,10Z" fill="${['#ff7a6a', '#ffd36a', '#8ac4ff', '#9ae08a'][i]}" ${ink(2)}/>`).join('')}
<path d="M0,-150 L110,-10 L0,140 L-110,-10Z" fill="${p.fill(o.color ?? '#ff7a6a')}" ${ink(4)}/><path d="M0,-150 L0,140 M-110,-10 L110,-10" ${ink(3)}/><path d="M0,-150 L110,-10 L0,-10Z" fill="${o.color2 ?? '#ffd36a'}" opacity="0.85"/><path d="M0,140 L-110,-10 L0,-10Z" fill="${o.color3 ?? '#8ac4ff'}" opacity="0.85"/>${o.face ? happy(p, 10, {}) : ''}</g>`,

  star: (p, o) =>
    `<g filter="url(#ink)"><circle r="${(o.r ?? 100) * 2}" fill="${p.glow('#ffe7a0', 0.7)}"/><path d="${starPath(o.r ?? 100, 0.5)}" fill="${p.fill('#f6c66a', { from: 0.5 })}" ${ink(4)}/>${o.face !== false ? happy(p, 8, { sleepy: o.sleepy, mouth: o.mouth ?? 'smile' }) : ''}</g>`,

  bigMoon: (p, o) =>
    `<g filter="url(#ink)"><circle r="${(o.r ?? 120) * 2}" fill="${p.glow('#ffe9b8', 0.55)}"/><circle r="${o.r ?? 120}" fill="${p.ball('#f6d9a6')}" ${ink(4)}/><circle cx="50" cy="-40" r="16" fill="${dark('#f6d9a6', 0.1)}"/><circle cx="-60" cy="50" r="12" fill="${dark('#f6d9a6', 0.1)}"/>${happy(p, 0, { sleepy: o.sleepy ?? true, mouth: o.mouth ?? 'smile' })}${o.nightcap ? `<path d="M-90,-80 C-60,-150 40,-160 90,-110 C120,-60 130,-20 150,10 C110,-30 90,-60 60,-70 C10,-90 -50,-90 -90,-80Z" fill="${p.fill('#8a7ad8')}" ${ink(3)}/><circle cx="150" cy="14" r="16" fill="#fff6e3" ${ink(3)}/>` : ''}</g>`,

  planet: (p, o) =>
    `<g filter="url(#ink)"><circle r="${(o.r ?? 100) * 1.8}" fill="${p.glow(light(o.color ?? '#8ac4ff', 0.3), 0.45)}"/><circle r="${o.r ?? 100}" fill="${p.ball(o.color ?? '#8ac4ff')}" ${ink(4)}/>${o.ring ? `<ellipse rx="${(o.r ?? 100) * 1.7}" ry="${(o.r ?? 100) * 0.38}" fill="none" stroke="#f3c37e" stroke-width="14" transform="rotate(-14)"/><ellipse rx="${(o.r ?? 100) * 1.7}" ry="${(o.r ?? 100) * 0.38}" fill="none" ${ink(3)} transform="rotate(-14)"/>` : ''}${o.face !== false ? happy(p, 0, { sleepy: o.sleepy, mouth: o.mouth ?? 'smile' }) : ''}</g>`,

  book: (
    p,
    o,
  ) => `<g filter="url(#ink)">${o.glow !== false ? `<circle r="200" fill="${p.glow('#ffe7a0', 0.6)}"/>` : ''}<path d="M0,-70 C-50,-100 -120,-96 -150,-80 V70 C-120,56 -50,56 0,86Z" fill="${p.fill('#fff6e3')}" ${ink(4)}/><path d="M0,-70 C50,-100 120,-96 150,-80 V70 C120,56 50,56 0,86Z" fill="${p.fill('#fff6e3')}" ${ink(4)}/>
<path d="M-150,70 V90 C-120,76 -50,76 0,104 C50,76 120,76 150,90 V70" fill="${p.fill(o.color ?? '#6c5cb1')}" ${ink(4)}/>${[-50, -30, -10].map((y) => `<path d="M-130,${y} C-90,${y - 12} -40,${y - 10} -20,${y + 4} M20,${y + 4} C40,${y - 10} 90,${y - 12} 130,${y}" fill="none" stroke="${INK}" stroke-width="2" opacity="0.3"/>`).join('')}</g>`,

  jar: (
    p,
    o,
  ) => `<g filter="url(#ink)"><circle r="110" fill="${p.glow(o.color ?? '#c8b4ff', 0.55)}"/><rect x="-46" y="-110" width="92" height="26" rx="8" fill="${p.fill('#c8905a')}" ${ink(3.5)}/><path d="M-56,-84 H56 C80,-60 80,90 60,100 H-60 C-80,90 -80,-60 -56,-84Z" fill="#eaf4ff" fill-opacity="0.45" ${ink(4)}/>
<path d="M-30,40 C-40,0 20,-10 20,20 C20,40 -10,40 -6,20 C-4,6 10,10 6,20" fill="none" stroke="${o.color ?? '#c8b4ff'}" stroke-width="12" stroke-linecap="round"/><path d="M-40,-60 C-48,-20 -48,40 -40,70" stroke="#fff" stroke-width="7" opacity="0.6" fill="none"/></g>`,

  teapot: (
    p,
    o,
  ) => `<g filter="url(#ink)"><path d="M90,-10 C150,-40 160,-80 170,-90 C176,-60 150,10 100,40" fill="${p.fill(o.color ?? '#8ac4ff')}" ${ink(4)}/><path d="M-96,-20 C-150,-30 -150,60 -90,50" fill="none" ${ink(14)}/><path d="M-96,-20 C-150,-30 -150,60 -90,50" fill="none" stroke="${o.color ?? '#8ac4ff'}" stroke-width="8"/>
<ellipse cx="0" cy="20" rx="110" ry="90" fill="${p.ball(o.color ?? '#8ac4ff')}" ${ink(4)}/><path d="M-60,-60 C-40,-90 40,-90 60,-60Z" fill="${p.fill(light(o.color ?? '#8ac4ff', 0.2))}" ${ink(3.5)}/><circle cx="0" cy="-84" r="12" fill="#f3c37e" ${ink(3)}/>
${[
  [-60, 60],
  [50, 70],
  [0, 90],
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" opacity="0.7"/>`)
  .join('')}${o.face !== false ? happy(p, 14, { mouth: o.mouth ?? 'open' }) : ''}</g>`,

  teacup: (p, o) =>
    `<g filter="url(#ink)"><ellipse cx="0" cy="80" rx="130" ry="26" fill="${p.fill('#fff6e3')}" ${ink(4)}/><path d="M100,-10 C160,-20 160,60 96,50" fill="none" ${ink(14)}/><path d="M100,-10 C160,-20 160,60 96,50" fill="none" stroke="${o.color ?? '#ff9ec0'}" stroke-width="8"/><path d="M-110,-30 H110 C110,40 70,76 0,76 C-70,76 -110,40 -110,-30Z" fill="${p.fill(o.color ?? '#ff9ec0')}" ${ink(4)}/><ellipse cx="0" cy="-30" rx="110" ry="22" fill="${o.inside ?? '#c88a5a'}" ${ink(3.5)}/>${o.window ? `<circle cx="0" cy="20" r="26" fill="#8ad8ff" ${ink(3)}/>` : ''}</g>`,

  bed: (p, o) =>
    `<g filter="url(#ink)"><rect x="-170" y="-60" width="24" height="170" rx="8" fill="${p.fill('#a8743e')}" ${ink(3.5)}/><rect x="146" y="-10" width="24" height="120" rx="8" fill="${p.fill('#a8743e')}" ${ink(3.5)}/><rect x="-150" y="20" width="300" height="60" rx="14" fill="${p.fill(o.color ?? '#8a7ad8')}" ${ink(4)}/><ellipse cx="-100" cy="10" rx="50" ry="24" fill="${p.fill('#fff6e3')}" ${ink(3.5)}/><path d="M-60,20 C-40,-10 120,-14 150,20 V60 H-60Z" fill="${p.fill(o.quilt ?? '#ff9ec0')}" ${ink(4)}/></g>`,

  house: (
    p,
    o,
  ) => `<g filter="url(#ink)">${o.legs ? `<path d="M-60,90 l-12,60 l-20,4 M60,90 l12,60 l20,4" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>` : ''}<rect x="-110" y="-60" width="220" height="160" fill="${p.fill(o.color ?? '#f3d9b1')}" ${ink(4)}/><path d="M-136,-56 L0,-170 L136,-56Z" fill="${p.fill(o.roof ?? '#d95b5b')}" ${ink(4)}/><rect x="50" y="-160" width="30" height="60" fill="${p.fill('#a86a4a')}" ${ink(3)}/>
${o.pattern ? `<g opacity="0.85">${Array.from({ length: 10 }, (_, i) => `<path d="M${-100 + i * 22},-50 l11,20 l11,-20 M${-100 + i * 22},80 l11,-20 l11,20" fill="none" stroke="${['#e05a5a', '#5a8ae0', '#3fa07a'][i % 3]}" stroke-width="6"/>`).join('')}</g>` : ''}
<rect x="-80" y="-30" width="50" height="50" rx="25" fill="#ffd98a" ${ink(3)}/><rect x="30" y="-30" width="50" height="50" rx="25" fill="#ffd98a" ${ink(3)}/><path d="M-26,100 v-56 a26,26 0 0 1 52,0 v56Z" fill="${dark(o.color ?? '#f3d9b1', 0.45)}" ${ink(3)}/>${o.face ? `<g transform="translate(0 -6)">${face(p, { y: 0, gap: 55, size: 0.9, mouth: 'none' })}</g>` : ''}</g>`,

  lighthouse: (p, o) =>
    `<g filter="url(#ink)"><path d="M-160,-150 L-30,-190 L-30,-150Z M160,-150 L30,-190 L30,-150Z" fill="#fff3b0" opacity="0.4"/><circle cx="0" cy="-170" r="90" fill="${p.glow('#ffe08a', 0.7)}"/><path d="M-60,160 L-36,-120 H36 L60,160Z" fill="${p.fill('#f6f2ff')}" ${ink(4)}/><path d="M-52,60 L52,60 L48,20 L-48,20Z M-44,-40 L44,-40 L41,-80 L-41,-80Z" fill="#e05a5a" ${ink(3)}/><rect x="-40" y="-190" width="80" height="70" rx="8" fill="#ffe08a" ${ink(4)}/><path d="M-50,-190 H50 L0,-240Z" fill="${p.fill('#e05a5a')}" ${ink(4)}/>${o.notes ? '' : ''}</g>`,

  boat: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-170 V40" ${ink(5)}/><path d="M6,-160 C80,-120 100,-40 90,20 H6Z" fill="${p.fill(o.sail ?? '#e8443a')}" ${ink(4)}/><path d="M-6,-130 C-50,-90 -66,-30 -70,20 H-6Z" fill="${p.fill(o.sail2 ?? '#fff6e3')}" ${ink(4)}/><path d="M-140,30 H140 L100,100 H-100Z" fill="${p.fill(o.color ?? '#a8743e')}" ${ink(4)}/>${o.face ? happy(p, 60, { size: 0.8, mouth: 'smile' }) : ''}</g>`,

  train: (
    p,
    o,
  ) => `<g filter="url(#ink)"><rect x="-170" y="-40" width="140" height="100" rx="14" fill="${p.fill(o.color ?? '#5a6fc4')}" ${ink(4)}/><rect x="-150" y="-20" width="44" height="40" rx="8" fill="#ffd98a" ${ink(3)}/><rect x="-90" y="-20" width="44" height="40" rx="8" fill="#ffd98a" ${ink(3)}/>
<rect x="-10" y="-90" width="110" height="150" rx="14" fill="${p.fill(o.color2 ?? '#e05a5a')}" ${ink(4)}/><rect x="100" y="-20" width="80" height="80" rx="14" fill="${p.fill(o.color2 ?? '#e05a5a')}" ${ink(4)}/><rect x="130" y="-80" width="30" height="60" fill="${p.fill('#3a3266')}" ${ink(3)}/><rect x="10" y="-70" width="70" height="50" rx="10" fill="#ffd98a" ${ink(3)}/>
${[-140, -60, 30, 140].map((x) => `<circle cx="${x}" cy="70" r="24" fill="${p.ball('#3a3266')}" ${ink(3.5)}/><circle cx="${x}" cy="70" r="8" fill="#f3c37e"/>`).join('')}${[0, 1, 2].map((i) => `<circle cx="${150 + i * 26}" cy="${-110 - i * 30}" r="${18 + i * 6}" fill="#f6f2ff" opacity="${0.8 - i * 0.2}" ${ink(2.5)}/>`).join('')}</g>`,

  car: (p, o) =>
    `<g filter="url(#ink)"><path d="M-160,40 C-160,-10 -120,-20 -80,-24 L-40,-80 H60 L100,-24 C140,-20 170,0 170,40 Z" fill="${p.fill(o.color ?? '#e05a5a')}" ${ink(4)}/><path d="M-30,-66 H50 L80,-26 H-60Z" fill="#bfe3ff" ${ink(3)}/>${[-100, 110].map((x) => `<circle cx="${x}" cy="44" r="${o.big ? 54 : 32}" fill="${p.ball('#3a3266')}" ${ink(4)}/><circle cx="${x}" cy="44" r="${o.big ? 18 : 12}" fill="#c8c8d8"/>`).join('')}${o.face ? happy(p, 0, { size: 0.7, x: 120, gap: 14, mouth: 'smile' }) : ''}</g>`,

  digger: (
    p,
    o,
  ) => `<g filter="url(#ink)"><rect x="-140" y="20" width="200" height="60" rx="30" fill="${p.fill('#5a5a6a')}" ${ink(4)}/>${[-110, -40, 30].map((x) => `<circle cx="${x}" cy="50" r="20" fill="#8a8a9a" ${ink(3)}/>`).join('')}<rect x="-130" y="-80" width="150" height="100" rx="14" fill="${p.fill('#ffc23a')}" ${ink(4)}/><rect x="-110" y="-64" width="70" height="56" rx="8" fill="#bfe3ff" ${ink(3)}/>
<path d="M20,-40 L120,-120 L170,-40" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M20,-40 L120,-120 L170,-40" fill="none" stroke="#ffc23a" stroke-width="18" stroke-linecap="round"/><path d="M140,-40 L200,-40 L190,20 L150,10Z" fill="${p.fill('#c8c8d8')}" ${ink(4)}/>${happy(p, -40, { x: -75, gap: 14, size: 0.6 })}</g>`,

  shoe: (p, o) =>
    `<g filter="url(#ink)">${o.legs ? legs(40) : ''}<path d="M-100,0 C-100,-70 -50,-80 -30,-60 C0,-30 60,-10 100,0 C120,10 120,40 100,40 H-100Z" fill="${p.fill(o.color ?? '#e05a5a')}" ${ink(4)}/><rect x="-104" y="34" width="210" height="16" rx="8" fill="#fff6e3" ${ink(3)}/>${[-40, -20, 0].map((x) => `<path d="M${x},-50 l20,10" ${ink(3)}/>`).join('')}${o.face ? happy(p, -10, { x: 40, gap: 16, size: 0.7 }) : ''}</g>`,

  sock: (p, o) =>
    `<g filter="url(#ink)"><path d="M-40,-120 H40 V40 C40,80 80,80 100,90 C130,110 110,150 70,150 H-20 C-50,150 -40,100 -40,60Z" fill="${p.fill(o.color ?? '#ff9ec0')}" ${ink(4)}/><rect x="-46" y="-130" width="92" height="30" rx="10" fill="${p.fill('#fff6e3')}" ${ink(3)}/>${[-60, -20, 20, 60].map((y) => `<path d="M-40,${y} H40" stroke="${o.stripe ?? '#8ac4ff'}" stroke-width="12"/>`).join('')}${o.face ? happy(p, -60, { mouth: 'smile', size: 0.8 }) : ''}</g>`,

  pancakes: (p, o) =>
    `<g filter="url(#ink)">${Array.from({ length: o.n ?? 6 }, (_, i) => `<ellipse cx="${(i % 2) * 6 - 3}" cy="${60 - i * 30}" rx="120" ry="30" fill="${p.fill('#e9a85a')}" ${ink(3.5)}/>`).join('')}<path d="M-60,${60 - (o.n ?? 6) * 30 + 10} C-40,${60 - (o.n ?? 6) * 30 - 30} 40,${60 - (o.n ?? 6) * 30 - 30} 60,${60 - (o.n ?? 6) * 30 + 10} C70,${60 - (o.n ?? 6) * 30 + 40} 50,${60 - (o.n ?? 6) * 30 + 30} 40,${60 - (o.n ?? 6) * 30 + 60} C30,${60 - (o.n ?? 6) * 30 + 30} -50,${60 - (o.n ?? 6) * 30 + 40} -60,${60 - (o.n ?? 6) * 30 + 10}Z" fill="#c8641e" opacity="0.85"/><rect x="-24" y="${60 - (o.n ?? 6) * 30 - 30}" width="48" height="30" rx="6" fill="#fff3a0" ${ink(3)}/><ellipse cx="0" cy="96" rx="150" ry="22" fill="${p.fill('#f6f2ff')}" ${ink(3.5)}/></g>`,

  popcorn: (p, o) =>
    `<g filter="url(#ink)"><path d="M-80,-40 L-60,120 H60 L80,-40Z" fill="#fff6f0" ${ink(4)}/>${[-60, -20, 20, 60].map((x) => `<path d="M${x - 10},-40 L${x * 0.75 - 8},120 H${x * 0.75 + 8} L${x + 10},-40Z" fill="#e8443a"/>`).join('')}${Array.from({ length: 14 }, (_, i) => `<circle cx="${-70 + (i % 7) * 23}" cy="${-50 - Math.floor(i / 7) * 26 - (i % 3) * 6}" r="18" fill="${p.ball('#fff3c8')}" ${ink(2.5)}/>`).join('')}</g>`,

  icecream: (p, o) =>
    `<g filter="url(#ink)"><path d="M-50,0 L0,150 L50,0Z" fill="${p.fill('#e9b46a')}" ${ink(4)}/><path d="M-36,30 l60,0 M-26,60 l44,0 M-30,10 l50,80 M30,10 l-50,80" stroke="${INK}" stroke-width="2" opacity="0.35"/>${(o.scoops ?? ['#ff9ec0', '#fff3d0', '#9ad8a0']).map((c, i) => `<circle cx="${(i % 2) * 10 - 5}" cy="${-30 - i * 56}" r="58" fill="${p.ball(c)}" ${ink(4)}/>`).join('')}<circle cx="0" cy="${-30 - (o.scoops?.length ?? 3) * 56 + 6}" r="14" fill="${p.ball('#e0304a')}" ${ink(3)}/>${o.face ? happy(p, -40, { mouth: o.mouth ?? 'smile' }) : ''}</g>`,

  toaster: (p, o) =>
    `<g filter="url(#ink)"><rect x="-40" y="-170" width="60" height="70" rx="10" fill="${p.fill('#e9b46a')}" ${ink(3.5)}/><rect x="10" y="-200" width="60" height="70" rx="10" fill="${p.fill('#e9b46a')}" ${ink(3.5)}/><rect x="-120" y="-90" width="240" height="160" rx="40" fill="${p.fill('#c8d4e8')}" ${ink(4)}/><path d="M-60,-90 V-80 M40,-90 V-80" ${ink(6)}/><rect x="110" y="-20" width="30" height="16" rx="6" fill="#3a3266" ${ink(2)}/>${happy(p, -10, { mouth: 'open' })}</g>`,

  vacuum: (p, o) =>
    `<g filter="url(#ink)"><path d="M-40,-20 C-120,-60 -150,-140 -100,-180" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M-40,-20 C-120,-60 -150,-140 -100,-180" fill="none" stroke="#5a6fc4" stroke-width="18" stroke-linecap="round"/><ellipse cx="20" cy="20" rx="110" ry="90" fill="${p.ball(o.color ?? '#e05a5a')}" ${ink(4)}/><circle cx="-60" cy="100" r="22" fill="#3a3266" ${ink(3)}/><circle cx="90" cy="100" r="22" fill="#3a3266" ${ink(3)}/>${happy(p, 10, { x: 30, mouth: 'open' })}</g>`,

  fridge: (p, o) =>
    `<g filter="url(#ink)"><rect x="-90" y="-170" width="180" height="320" rx="24" fill="${p.fill('#e8f4ff')}" ${ink(4)}/><path d="M-90,-50 H90" ${ink(3)}/><rect x="56" y="-140" width="12" height="60" rx="6" fill="#a8b8d0" ${ink(2)}/><rect x="56" y="-20" width="12" height="80" rx="6" fill="#a8b8d0" ${ink(2)}/>${happy(p, 30, { mouth: 'o' })}</g>`,

  shoppingCart: (p, o) =>
    `<g filter="url(#ink)"><path d="M-170,-120 H-130 L-90,60 H110" fill="none" ${ink(8)}/><path d="M-130,-90 H150 L120,30 H-104Z" fill="${p.fill('#c8d4e8')}" fill-opacity="0.85" ${ink(4)}/>${[-100, -50, 0, 50, 100].map((x) => `<path d="M${x},-90 L${x * 0.85},30" ${ink(2)} opacity="0.6"/>`).join('')}<circle cx="-70" cy="90" r="24" fill="${p.ball('#3a3266')}" ${ink(3)}/><circle cx="90" cy="90" r="24" fill="${p.ball('#3a3266')}" ${ink(3)}/><circle cx="-40" cy="-120" r="34" fill="${p.ball('#e8443a')}" ${ink(3)}/><rect x="10" y="-150" width="60" height="70" rx="8" fill="${p.fill('#ffd36a')}" ${ink(3)}/><path d="M80,-110 C80,-170 130,-170 130,-110Z" fill="#9ae08a" ${ink(3)}/></g>`,

  castle: (p, o) =>
    `<g filter="url(#ink)">${o.bouncy ? `<path d="M-200,100 C-200,-40 200,-40 200,100Z" fill="none"/>` : ''}${[
      [-120, 70, 170],
      [120, 70, 170],
      [0, 96, 240],
    ]
      .map(
        ([x, w, h]) =>
          `<rect x="${x - w / 2}" y="${100 - h}" width="${w}" height="${h}" rx="${o.bouncy ? 30 : 4}" fill="${p.fill(o.bouncy ? ['#ff7a9a', '#8ac4ff', '#ffd36a'][(x + 120) / 120] : (o.color ?? '#efe3cf'))}" ${ink(4)}/><path d="M${x - w / 2 - 10},${100 - h} L${x},${100 - h - w} L${x + w / 2 + 10},${100 - h}Z" fill="${p.fill(o.bouncy ? '#b38cff' : (o.roof ?? '#d95b5b'))}" ${ink(4)}/><path d="M${x},${100 - h - w} V${100 - h - w - 30} l26,10 l-26,10" fill="#ffd36a" ${ink(2.5)}/>`,
      )
      .join(
        '',
      )}<rect x="-170" y="-20" width="340" height="120" rx="${o.bouncy ? 30 : 4}" fill="${p.fill(o.bouncy ? '#ffd36a' : (o.color ?? '#efe3cf'))}" ${ink(4)}/><path d="M-34,100 v-60 a34,34 0 0 1 68,0 v60Z" fill="${o.bouncy ? '#ff7a9a' : '#6a4a3a'}" ${ink(3.5)}/></g>`,

  tower: (p, o) =>
    `<g filter="url(#ink)"><rect x="-60" y="-260" width="120" height="400" fill="${p.fill(o.color ?? '#d9cfe8')}" ${ink(4)}/><path d="M-84,-256 L0,-380 L84,-256Z" fill="${p.fill(o.roof ?? '#6c5cb1')}" ${ink(4)}/><rect x="-22" y="-220" width="44" height="60" rx="22" fill="#ffd98a" ${ink(3)}/>${o.hair ? `<path d="M10,-170 C60,-60 -40,20 20,140" fill="none" stroke="#f3c37e" stroke-width="22" stroke-linecap="round"/><path d="M10,-170 C60,-60 -40,20 20,140" fill="none" ${ink(3)} opacity="0.6"/>` : ''}</g>`,

  volcano: (p, o) =>
    `<g filter="url(#ink)"><path d="M-220,140 L-60,-100 C-30,-120 30,-120 60,-100 L220,140Z" fill="${p.fill('#9a6a5a')}" ${ink(4)}/><path d="M-60,-100 C-30,-80 30,-80 60,-100 C40,-60 30,-40 40,-20 C10,-40 -10,-30 -20,-10 C-30,-40 -40,-60 -60,-100Z" fill="#ff8a4a" ${ink(3)}/>${happy(p, 20, { mouth: 'smile', size: 1.1 })}${[0, 1, 2].map((i) => `<circle cx="${-30 + i * 34}" cy="${-150 - i * 20}" r="${26 + i * 6}" fill="#f2eef8" opacity="0.85" ${ink(2.5)}/>`).join('')}</g>`,

  tree: (p, o) =>
    `<g filter="url(#ink)"><path d="M-30,160 C-20,60 -26,-40 -10,-120 H10 C26,-40 20,60 30,160Z" fill="${p.fill('#8a5a3c')}" ${ink(4)}/>${[
      [-60, -150, 80],
      [60, -150, 80],
      [0, -220, 96],
      [-100, -80, 60],
      [100, -80, 60],
    ]
      .map(
        ([x, y, r]) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.ball(o.color ?? '#5fb070')}" ${ink(4)}/>`,
      )
      .join('')}${
      o.fruit
        ? [
            [-60, -150],
            [40, -190],
            [90, -90],
            [-100, -70],
            [10, -120],
          ]
            .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${o.fruit}" ${ink(2)}/>`)
            .join('')
        : ''
    }</g>`,

  flower: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,40 C-10,100 10,160 0,220" fill="none" stroke="#4f9f5f" stroke-width="12"/><path d="M0,140 C-40,110 -80,120 -90,140 C-60,160 -30,160 0,140Z" fill="#6ab868" ${ink(3)}/>${Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-60" rx="34" ry="58" transform="rotate(${i * 45})" fill="${p.fill(o.color ?? '#ff8fb0')}" ${ink(3.5)}/>`).join('')}<circle r="44" fill="${p.ball(o.center ?? '#ffd36a')}" ${ink(4)}/>${o.face !== false ? happy(p, -4, { size: 0.8 }) : ''}</g>`,

  seed: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-70 C-10,-110 -50,-120 -60,-100 C-40,-80 -20,-80 0,-70Z M0,-70 C10,-120 60,-130 70,-104 C40,-84 20,-80 0,-70Z" fill="#7ac45a" ${ink(3)}/><ellipse cx="0" cy="0" rx="62" ry="78" fill="${p.ball('#c8904a')}" ${ink(4)}/>${happy(p, 0, { mouth: o.mouth ?? 'o', size: 0.8 })}</g>`,

  egg: (p, o) =>
    `<g filter="url(#ink)"><ellipse cx="0" cy="0" rx="90" ry="118" fill="${p.ball(o.color ?? '#b8e0ff')}" ${ink(4)}/><path d="M-88,-10 q22,-20 44,0 q22,20 44,0 q22,-20 44,0 q22,20 44,0" fill="none" stroke="${o.stripe ?? '#ff8fb0'}" stroke-width="12"/><path d="M-80,40 q20,14 40,0 q20,-14 40,0 q20,14 40,0 q20,-14 40,0" fill="none" stroke="${o.stripe2 ?? '#ffd36a'}" stroke-width="10"/>${[
      [-30, -60],
      [20, -80],
      [40, -40],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff"/>`)
      .join('')}</g>`,

  drum: (p, o) =>
    `<g filter="url(#ink)"><path d="M-110,-40 V60 C-110,110 110,110 110,60 V-40" fill="${p.fill(o.color ?? '#e05a5a')}" ${ink(4)}/><path d="M-110,-30 L-60,80 L0,-30 L60,80 L110,-30" fill="none" stroke="#f3c37e" stroke-width="6"/><ellipse cx="0" cy="-40" rx="110" ry="36" fill="${p.fill('#f6ead0')}" ${ink(4)}/>${o.steel ? `<ellipse cx="0" cy="-40" rx="70" ry="20" fill="none" ${ink(2)} opacity="0.5"/>` : `<path d="M-160,-150 L-40,-50 M160,-150 L40,-50" stroke="#a8743e" stroke-width="12" stroke-linecap="round"/><circle cx="-160" cy="-150" r="14" fill="#fff6e3" ${ink(3)}/><circle cx="160" cy="-150" r="14" fill="#fff6e3" ${ink(3)}/>`}</g>`,

  soup: (p, o) =>
    `<g filter="url(#ink)">${[0, 1, 2].map((i) => `<path d="M${-40 + i * 40},-60 q-20,-30 0,-60 q20,-30 0,-60" fill="none" stroke="#fff" stroke-width="7" opacity="0.6" stroke-linecap="round"/>`).join('')}<path d="M-140,-20 H140 C140,80 80,120 0,120 C-80,120 -140,80 -140,-20Z" fill="${p.fill(o.bowl ?? '#5a8ae0')}" ${ink(4)}/><ellipse cx="0" cy="-20" rx="140" ry="32" fill="${p.fill(o.color ?? '#f2a03a')}" ${ink(4)}/>${[
      [-60, -24],
      [30, -18],
      [70, -28],
      [-10, -30],
    ]
      .map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="10" fill="${['#9ae08a', '#ff7a6a', '#fff3a0', '#9ae08a'][i]}" ${ink(2)}/>`,
      )
      .join(
        '',
      )}<path d="M80,-40 L180,-160" ${ink(12)}/><path d="M80,-40 L180,-160" stroke="#c8a06a" stroke-width="7" stroke-linecap="round"/></g>`,

  pot: (p, o) =>
    `<g filter="url(#ink)">${[0, 1, 2, 3].map((i) => `<circle cx="${-60 + i * 40}" cy="${-70 - (i % 2) * 30}" r="${26 + (i % 2) * 10}" fill="${o.bubble ?? '#f6f2ff'}" ${ink(3)}/>`).join('')}<path d="M-120,-40 H120 V60 C120,110 -120,110 -120,60Z" fill="${p.fill(o.color ?? '#5a5a7a')}" ${ink(4)}/><ellipse cx="0" cy="-40" rx="120" ry="26" fill="${o.inside ?? '#ff9a4a'}" ${ink(3.5)}/><path d="M-120,-10 H-160 M120,-10 H160" ${ink(12)}/></g>`,

  pinata: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-200 V-120" ${ink(3)}/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${-130 + i * 52},-40 l0,150" stroke="${['#ff7a9a', '#ffd36a', '#8ac4ff', '#9ae08a', '#b38cff'][i]}" stroke-width="18"/>`).join('')}<path d="M-120,-80 C-120,-130 -60,-130 -40,-100 C-20,-150 20,-150 40,-100 C60,-130 120,-130 120,-80 V40 H-120Z" fill="${p.fill('#ffb8d8')}" ${ink(4)}/>${Array.from({ length: 7 }, (_, i) => `<path d="M-120,${-70 + i * 16} H120" stroke="${['#ff7a9a', '#ffd36a', '#8ac4ff', '#9ae08a', '#b38cff', '#ff9a4a', '#5ad8c8'][i]}" stroke-width="10"/>`).join('')}<path d="M-120,-80 C-120,-130 -60,-130 -40,-100 C-20,-150 20,-150 40,-100 C60,-130 120,-130 120,-80 V40 H-120Z" fill="none" ${ink(4)}/>${happy(p, -30, { mouth: 'smile' })}</g>`,

  snowGlobe: (p, o) =>
    `<g filter="url(#ink)"><path d="M-110,90 H110 L90,150 H-90Z" fill="${p.fill('#a8743e')}" ${ink(4)}/><circle cx="0" cy="-20" r="130" fill="${p.fill('#c8dcff', { from: 0.5 })}" fill-opacity="0.75" ${ink(4)}/><path d="M-100,40 C-50,20 50,20 100,40 C80,90 -80,90 -100,40Z" fill="#ffffff" ${ink(3)}/><path d="M-20,40 L0,-20 L20,40Z M-40,40 L-30,0 L-20,40Z" fill="#5a9f7a" ${ink(2.5)}/>${Array.from({ length: 18 }, (_, i) => `<circle cx="${f(Math.cos(i * 2.4) * (40 + (i % 4) * 22))}" cy="${f(-30 + Math.sin(i * 2.4) * (40 + (i % 4) * 18))}" r="4" fill="#fff"/>`).join('')}<path d="M-80,-90 C-100,-60 -104,-20 -96,10" stroke="#fff" stroke-width="10" opacity="0.6" fill="none"/></g>`,

  musicBox: (
    p,
    o,
  ) => `<g filter="url(#ink)"><path d="M-130,-40 L-130,-150 L130,-150 L130,-40" fill="${p.fill('#ffb8d8')}" ${ink(4)}/><rect x="-140" y="-40" width="280" height="130" rx="10" fill="${p.fill('#c86a8a')}" ${ink(4)}/><path d="M-120,0 H120 M-120,40 H120" stroke="#f3c37e" stroke-width="5"/><ellipse cx="0" cy="-50" rx="50" ry="12" fill="#f3c37e" ${ink(3)}/>
<g transform="translate(0 -140)"><path d="M-40,40 C-30,10 30,10 40,40Z" fill="${p.fill('#fff6f0')}" ${ink(3)}/><path d="M0,10 L-8,-40 M0,10 L8,-40" ${ink(3)}/><circle cy="-58" r="16" fill="${p.ball('#f6d2b8')}" ${ink(3)}/><path d="M-14,-20 C-40,-40 -50,-60 -46,-76 M14,-20 C40,-40 50,-60 46,-76" fill="none" ${ink(3)}/></g></g>`,

  clock: (p, o) =>
    `<g filter="url(#ink)"><circle r="120" fill="${p.fill('#c8904a')}" ${ink(4)}/><circle r="100" fill="${p.ball('#fff6e3')}" ${ink(3)}/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${f(Math.cos((i * Math.PI) / 6) * 82)}" cy="${f(Math.sin((i * Math.PI) / 6) * 82)}" r="5" fill="${INK}"/>`).join('')}<path d="M0,0 L-40,-40 M0,0 L50,10" ${ink(7)}/><circle r="8" fill="${INK}"/>${o.backwards ? `<path d="M140,-60 C170,0 150,60 110,90 M110,90 l4,-26 M110,90 l26,-4" fill="none" ${ink(5)}/>` : ''}</g>`,

  mirror: (p, o) =>
    `<g filter="url(#ink)"><ellipse cx="0" cy="0" rx="110" ry="150" fill="${p.fill('#e9b85a')}" ${ink(4)}/><ellipse cx="0" cy="0" rx="86" ry="124" fill="${p.fill('#cfe6ff', { from: 0.5 })}" ${ink(3)}/><path d="M-50,-80 C-60,-40 -60,0 -54,30" stroke="#fff" stroke-width="12" opacity="0.6" fill="none"/>${happy(p, 0, { mouth: 'open' })}</g>`,

  map: (p, o) =>
    `<g filter="url(#ink)"><path d="M-160,-110 L-60,-130 L50,-100 L160,-120 V110 L50,130 L-60,100 L-160,120Z" fill="${p.fill('#f6e2b4')}" ${ink(4)}/><path d="M-60,-130 V100 M50,-100 V130" ${ink(2)} opacity="0.4"/><path d="M-120,60 C-80,20 -40,60 0,20 C40,-20 80,20 110,-60" fill="none" stroke="#e05a5a" stroke-width="6" stroke-dasharray="14 12"/><path d="M96,-74 l28,28 M124,-74 l-28,28" ${ink(6)}/><path d="M-110,-60 C-80,-90 -40,-70 -50,-40 C-70,-20 -110,-30 -110,-60Z" fill="#9ae08a" ${ink(2.5)}/></g>`,

  paintbrush: (p, o) =>
    `<g filter="url(#ink)"><rect x="-130" y="-160" width="160" height="260" rx="10" fill="${p.fill(o.door ?? '#5ac4b8')}" ${ink(4)}/><circle cx="0" cy="-20" r="12" fill="#f3c37e" ${ink(3)}/><rect x="-110" y="-140" width="120" height="100" rx="8" fill="none" ${ink(2.5)} opacity="0.5"/><g transform="translate(110 20) rotate(30)"><rect x="-12" y="-40" width="24" height="170" rx="10" fill="${p.fill('#c8904a')}" ${ink(3.5)}/><rect x="-16" y="-70" width="32" height="34" fill="#c8c8d8" ${ink(3)}/><path d="M-16,-70 C-20,-110 0,-140 0,-150 C0,-140 20,-110 16,-70Z" fill="${o.paint ?? '#ff7a9a'}" ${ink(3)}/></g></g>`,

  crayon: (p, o) =>
    `<g filter="url(#ink)"><rect x="-40" y="-120" width="80" height="230" rx="10" fill="${p.fill(o.color ?? '#5a8ae0')}" ${ink(4)}/><path d="M-40,-120 L0,-190 L40,-120Z" fill="${p.fill(o.color ?? '#5a8ae0')}" ${ink(4)}/><rect x="-40" y="-60" width="80" height="60" fill="#fff6e3" opacity="0.6" ${ink(2.5)}/>${happy(p, 40, { size: 0.7, gap: 18, mouth: 'smile' })}</g>`,

  puzzle: (p, o) =>
    `<g filter="url(#ink)"><path d="M-80,-80 H-20 C-20,-120 20,-120 20,-80 H80 V-20 C120,-20 120,20 80,20 V80 H20 C20,40 -20,40 -20,80 H-80 V20 C-120,20 -120,-20 -80,-20Z" fill="${p.fill(o.color ?? '#ff9a4a')}" ${ink(4)}/>${happy(p, 0, { size: 0.9 })}</g>`,

  sandcastle: (p, o) =>
    `<g filter="url(#ink)">${[
      [-90, 60, 110],
      [90, 60, 110],
      [0, 80, 170],
    ]
      .map(
        ([x, w, h]) =>
          `<rect x="${x - w / 2}" y="${100 - h}" width="${w}" height="${h}" fill="${p.fill('#f0cc8a')}" ${ink(4)}/><path d="M${x - w / 2},${100 - h} v-14 h${w / 4} v14 h${w / 4} v-14 h${w / 4} v14 h${w / 4} v-14" fill="${p.fill('#f0cc8a')}" ${ink(3)}/>`,
      )
      .join(
        '',
      )}<path d="M0,-70 V-120 l30,12 l-30,12" fill="#ff7a6a" ${ink(3)}/>${happy(p, 50, { size: 0.8 })}${o.legs ? legs(100) : ''}</g>`,

  sandwich: (p, o) =>
    `<g filter="url(#ink)">${['#f0cc8a', '#9ae08a', '#ff7a6a', '#ffd36a', '#f0cc8a', '#c8a06a', '#9ae08a', '#ff9ec0', '#f0cc8a'].map((c, i) => `<rect x="${-110 + (i % 2) * 8}" y="${120 - i * 34}" width="220" height="${c === '#f0cc8a' ? 36 : 22}" rx="${c === '#f0cc8a' ? 16 : 10}" fill="${p.fill(c)}" ${ink(3.5)}/>`).join('')}<path d="M0,-190 V-170" ${ink(4)}/><path d="M0,-200 l30,8 l-30,8Z" fill="#ff7a6a" ${ink(2)}/></g>`,

  soccer: (p, o) =>
    `<g filter="url(#ink)"><circle r="100" fill="${p.ball('#ffffff')}" ${ink(4)}/><path d="${starPath(36, 0.8)}" fill="${INK}"/><path d="M0,-36 L0,-100 M34,11 L90,40 M21,29 L50,90 M-21,29 L-50,90 M-34,11 L-90,40" ${ink(3)}/>${happy(p, 20, { size: 0.6, gap: 22, mouth: 'smile' })}</g>`,

  rainbow: (p, o) =>
    `<g filter="url(#ink)">${['#ff6f6f', '#ffa64a', '#ffd84a', '#7ad07a', '#5aa8e8', '#9a7ae0'].map((c, i) => `<path d="M${-200 + i * 22},100 A${200 - i * 22},${200 - i * 22} 0 0 1 ${200 - i * 22},100" fill="none" stroke="${o.faded ? light(c, 0.65) : c}" stroke-width="24"/>`).join('')}<path d="M-200,100 A200,200 0 0 1 200,100 M-90,100 A90,90 0 0 1 90,100" fill="none" ${ink(3.5)}/>${o.face ? happy(p, 20, { size: 1 }) : ''}</g>`,

  quilt: (p, o) =>
    `<g filter="url(#ink)"><path d="M-170,-120 L170,-110 L160,130 L-160,120Z" fill="${p.fill('#fff6e3')}" ${ink(4)}/>${Array.from({ length: 16 }, (_, i) => `<rect x="${-160 + (i % 4) * 80}" y="${-112 + Math.floor(i / 4) * 60}" width="72" height="54" rx="6" fill="${['#ff9ec0', '#8ac4ff', '#ffd36a', '#b38cff', '#9ae08a', '#f6c3a0'][i % 6]}" opacity="0.9"/>`).join('')}${Array.from({ length: 16 }, (_, i) => `<path d="${starPath(10)}" transform="translate(${-124 + (i % 4) * 80} ${-85 + Math.floor(i / 4) * 60})" fill="#fff" opacity="0.7"/>`).join('')}<path d="M-170,-120 L170,-110 L160,130 L-160,120Z" fill="none" ${ink(4)} stroke-dasharray="10 8"/></g>`,

  wheat: (p, o) =>
    `<g filter="url(#ink)">${[-80, -40, 0, 40, 80].map((x, i) => `<path d="M${x},140 C${x + 10},40 ${x - 10},-40 ${x + (i - 2) * 10},-120" fill="none" stroke="#d8a84a" stroke-width="6"/>${Array.from({ length: 6 }, (_, k) => `<ellipse cx="${x + (i - 2) * 10 + (k % 2 ? 10 : -10)}" cy="${-110 + k * 14}" rx="8" ry="14" transform="rotate(${k % 2 ? 30 : -30} ${x + (i - 2) * 10 + (k % 2 ? 10 : -10)} ${-110 + k * 14})" fill="${p.fill('#f0c66a')}" ${ink(2)}/>`).join('')}`).join('')}</g>`,

  bubble: (p, o) =>
    `<g filter="url(#ink)"><circle r="${o.r ?? 130}" fill="${p.ball(o.color ?? '#dff4ff')}" fill-opacity="${o.color ? 0.6 : 0.45}" ${ink(3.5)}/><path d="M${-(o.r ?? 130) * 0.6},${-(o.r ?? 130) * 0.3} A${(o.r ?? 130) * 0.7},${(o.r ?? 130) * 0.7} 0 0 1 ${-(o.r ?? 130) * 0.1},${-(o.r ?? 130) * 0.7}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="0.8"/><circle r="${o.r ?? 130}" fill="none" stroke="#ff9ad0" stroke-width="6" opacity="0.35" transform="rotate(40) scale(0.97)"/><circle r="${o.r ?? 130}" fill="none" stroke="#8ae0ff" stroke-width="6" opacity="0.35" transform="rotate(-20) scale(0.94)"/></g>`,

  cloudFriend: (p, o) =>
    `<g filter="url(#ink)"><g fill="${p.fill(o.color ?? '#ffffff', { from: 0.4, to: 0.15 })}" ${ink(4)}>${[
      [-90, 20, 60],
      [-40, -30, 74],
      [30, -40, 80],
      [96, 10, 60],
      [0, 40, 70],
    ]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
      .join('')}</g><g fill="${p.fill(o.color ?? '#ffffff', { from: 0.4, to: 0.15 })}">${[
      [-90, 20, 56],
      [-40, -30, 70],
      [30, -40, 76],
      [96, 10, 56],
      [0, 40, 66],
    ]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
      .join(
        '',
      )}</g>${o.storm ? `<path d="M-20,90 L-40,150 L-10,140 L-30,200" fill="none" stroke="#ffd36a" stroke-width="10" stroke-linejoin="round"/>` : ''}${happy(p, 0, { sleepy: o.sleepy, mouth: o.mouth ?? 'smile' })}${o.horns ? `<path d="M-60,-90 C-80,-130 -60,-150 -40,-130 M60,-90 C80,-130 60,-150 40,-130" fill="none" stroke="#f3e2c0" stroke-width="12" stroke-linecap="round"/>` : ''}</g>`,

  island: (p, o) =>
    `<g filter="url(#ink)"><path d="M-200,40 C-160,-40 160,-40 200,40 C120,70 -120,70 -200,40Z" fill="${p.fill(o.turtle ? '#7aa85a' : '#f0cc8a')}" ${ink(4)}/>${o.turtle ? `<path d="M-140,10 L-80,-20 L0,-26 L80,-20 L140,10" fill="none" ${ink(3)} opacity="0.6"/><circle cx="-230" cy="40" r="46" fill="${p.ball('#8ad08a')}" ${ink(4)}/>${face(p, { x: -230, y: 36, gap: 14, size: 0.7, mouth: 'smile' })}` : ''}<path d="M20,-20 C10,-100 30,-160 40,-200" fill="none" stroke="#a8743e" stroke-width="14" stroke-linecap="round"/>${[-60, -10, 40, 90].map((a) => `<path d="M40,-200 C${40 + Math.cos(a * 0.0174) * 60},${-230 + Math.sin(a * 0.0174) * 10} ${40 + Math.cos(a * 0.0174) * 110},${-200 + Math.sin(a * 0.0174) * 40} ${40 + Math.cos(a * 0.0174) * 120},${-170 + Math.sin(a * 0.0174) * 50}" fill="none" stroke="#4f9f5f" stroke-width="16" stroke-linecap="round"/>`).join('')}<path d="M40,-200 C-20,-230 -70,-200 -80,-170" fill="none" stroke="#4f9f5f" stroke-width="16" stroke-linecap="round"/></g>`,

  hat: (p, o) =>
    `<g filter="url(#ink)">${o.legs ? legs(40) : ''}<ellipse cx="0" cy="30" rx="150" ry="34" fill="${p.fill(o.color ?? '#5a4bb0')}" ${ink(4)}/><path d="M-80,30 C-70,-60 -20,-160 40,-230 C40,-160 60,-60 80,30Z" fill="${p.fill(o.color ?? '#5a4bb0')}" ${ink(4)}/>${[
      [0, -60],
      [30, -130],
      [-30, 0],
    ]
      .map(
        ([x, y]) =>
          `<path d="${starPath(14)}" transform="translate(${x} ${y})" fill="#f3c37e" ${ink(2)}/>`,
      )
      .join('')}${o.face ? happy(p, -40, { size: 0.7, gap: 18 }) : ''}</g>`,

  mustache: (p, o) =>
    `<g filter="url(#ink)">${legs(10)}<path d="M0,-10 C-30,-50 -90,-50 -120,-20 C-150,10 -170,0 -170,-20 C-160,40 -60,40 0,10 C60,40 160,40 170,-20 C170,0 150,10 120,-20 C90,-50 30,-50 0,-10Z" fill="${p.fill('#6a4a3a')}" ${ink(4)}/>${face(p, { y: -60, gap: 30, size: 0.8, mouth: 'none' })}</g>`,

  jelly: (p, o) =>
    `<g filter="url(#ink)"><ellipse cx="0" cy="100" rx="170" ry="26" fill="${p.fill('#f6f2ff')}" ${ink(4)}/><path d="M-130,90 C-140,10 -110,-80 -90,-90 H90 C110,-80 140,10 130,90Z" fill="${p.fill(o.color ?? '#ff6f8f')}" fill-opacity="0.9" ${ink(4)}/><path d="M-90,-90 C-60,-110 60,-110 90,-90" fill="none" ${ink(3)}/><path d="M-90,-50 C-100,0 -100,40 -90,70" stroke="#fff" stroke-width="12" opacity="0.5" fill="none"/>${happy(p, 0, { mouth: 'open' })}</g>`,

  spaghetti: (p, o) =>
    `<g filter="url(#ink)"><ellipse cx="0" cy="60" rx="170" ry="40" fill="${p.fill('#f6f2ff')}" ${ink(4)}/>${Array.from({ length: 8 }, (_, i) => `<path d="M${-120 + i * 30},40 C${-100 + i * 26},-40 ${-60 + i * 20},-80 ${-140 + i * 40},${-150 - (i % 3) * 20}" fill="none" stroke="#f6d27a" stroke-width="10" stroke-linecap="round"/>`).join('')}<path d="M-120,40 C-60,0 60,0 120,40" fill="#e8443a" ${ink(3)}/>${[
      [-40, 10],
      [40, 14],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="${p.ball('#a85a3a')}" ${ink(3)}/>`)
      .join('')}</g>`,

  carrot: (p, o) =>
    `<g filter="url(#ink)">${[-30, 0, 30].map((x) => `<path d="M${x * 0.5},-180 C${x},-240 ${x * 2},-260 ${x * 1.5},-280" fill="none" stroke="#5fb070" stroke-width="18" stroke-linecap="round"/>`).join('')}<path d="M-80,-180 C-80,-220 80,-220 80,-180 C70,-60 20,120 0,180 C-20,120 -70,-60 -80,-180Z" fill="${p.fill('#ff8a2a')}" ${ink(4)}/>${[-120, -60, 0, 60].map((y) => `<path d="M-50,${y} q16,6 30,0" fill="none" ${ink(3)} opacity="0.5"/>`).join('')}${happy(p, -120, { size: 0.8 })}</g>`,

  potato: (p, o) =>
    `<g filter="url(#ink)"><path d="${'M-110,-10 C-120,-80 -40,-110 20,-100 C100,-90 130,-30 120,30 C110,90 40,110 -20,100 C-90,90 -104,50 -110,-10Z'}" fill="${p.ball('#d0a46a')}" ${ink(4)}/>${[
      [-60, -40],
      [60, 40],
      [20, -70],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#a8743e"/>`)
      .join(
        '',
      )}${happy(p, 0, {})}${o.crown ? `<g transform="translate(0 -60)">${hatCrown(p)}</g>` : ''}</g>`,

  yam: (p, o) =>
    `<g filter="url(#ink)"><path d="M-200,10 C-200,-70 -80,-90 40,-80 C150,-70 210,-30 200,20 C190,70 80,90 -40,80 C-150,70 -200,60 -200,10Z" fill="${p.ball('#a8643a')}" ${ink(4)}/>${[
      [-120, -20],
      [60, 30],
      [140, -10],
      [-40, 40],
    ]
      .map(([x, y]) => `<path d="M${x},${y} q10,-6 20,0" fill="none" ${ink(2.5)} opacity="0.6"/>`)
      .join('')}</g>`,

  acorn: (p, o) =>
    `<g filter="url(#ink)"><path d="M-80,-10 C-80,90 -20,140 0,150 C20,140 80,90 80,-10Z" fill="${p.ball('#c8843a')}" ${ink(4)}/><path d="M-96,0 C-100,-80 100,-80 96,0Z" fill="${p.fill('#8a5a3a')}" ${ink(4)}/><path d="M-70,-30 l20,20 M-30,-50 l20,20 M10,-50 l20,20 M50,-30 l20,20" ${ink(2)} opacity="0.5"/><path d="M0,-60 C0,-90 20,-100 30,-104" fill="none" stroke="#6a4a2a" stroke-width="10" stroke-linecap="round"/></g>`,

  leaf: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,140 C0,80 4,40 0,0" fill="none" stroke="#8a5a3a" stroke-width="8"/><path d="M0,10 C-120,-20 -110,-160 0,-200 C110,-160 120,-20 0,10Z" fill="${p.fill(o.color ?? '#f08a3a')}" ${ink(4)}/><path d="M0,10 V-190 M0,-60 l-50,-30 M0,-100 l50,-30 M0,-140 l-36,-24" fill="none" ${ink(2.5)} opacity="0.5"/>${happy(p, -80, { size: 0.8, mouth: o.mouth ?? 'smile' })}</g>`,

  raindrop: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-150 C40,-80 100,-20 100,40 C100,100 50,140 0,140 C-50,140 -100,100 -100,40 C-100,-20 -40,-80 0,-150Z" fill="${p.fill(o.color ?? '#8ad0ff', { from: 0.5 })}" fill-opacity="0.85" ${ink(4)}/><path d="M-60,20 C-64,50 -50,80 -30,94" stroke="#fff" stroke-width="10" fill="none" opacity="0.7" stroke-linecap="round"/>${o.castle ? `<g transform="translate(0 50) scale(0.35)">${objects.castle(p, { color: '#e8f4ff', roof: '#5a8ae0' })}</g>` : happy(p, 40, {})}</g>`,

  seashell: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,110 C-120,100 -150,-20 -110,-80 C-70,-140 70,-140 110,-80 C150,-20 120,100 0,110Z" fill="${p.fill(o.color ?? '#ffc8c0')}" ${ink(4)}/>${[-90, -50, -16, 16, 50, 90].map((x) => `<path d="M0,100 C${x * 0.4},40 ${x},-40 ${x * 1.1},-90" fill="none" ${ink(2.5)} opacity="0.6"/>`).join('')}<path d="M-40,100 h80 l-14,30 h-52Z" fill="${p.fill(o.color ?? '#ffc8c0')}" ${ink(3.5)}/></g>`,

  well: (p, o) =>
    `<g filter="url(#ink)"><circle cy="20" r="140" fill="${p.glow('#ffe08a', 0.4)}"/><path d="M-120,-120 L0,-200 L120,-120Z" fill="${p.fill('#d95b5b')}" ${ink(4)}/><path d="M-100,-120 V40 M100,-120 V40" stroke="#8a5a3c" stroke-width="16"/><path d="M-100,-120 V40 M100,-120 V40" ${ink(3)} fill="none"/><path d="M-130,30 H130 V120 C130,150 -130,150 -130,120Z" fill="${p.fill('#b8b0c8')}" ${ink(4)}/><ellipse cx="0" cy="30" rx="130" ry="24" fill="#3a4a8a" ${ink(3.5)}/><path d="M-110,60 h40 M-50,80 h50 M30,60 h50 M60,100 h40" ${ink(2.5)} opacity="0.5"/></g>`,

  glassFlower: (p, o) =>
    `<g filter="url(#ink)">${[-90, 0, 90].map((x, i) => `<path d="M${x},${160 - i * 10} V${-20 - i * 20}" stroke="#7ad0b0" stroke-width="8"/>${Array.from({ length: 6 }, (_, k) => `<ellipse cx="${x}" cy="${-60 - i * 20}" rx="22" ry="44" transform="rotate(${k * 60} ${x} ${-20 - i * 20})" fill="${['#b8e8ff', '#ffc8f0', '#d8c8ff'][i]}" fill-opacity="0.7" ${ink(2.5)}/>`).join('')}<circle cx="${x}" cy="${-20 - i * 20}" r="14" fill="#fff6d0" ${ink(2.5)}/>`).join('')}</g>`,

  beanstalk: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,300 C-60,200 60,120 0,20 C-60,-80 40,-160 10,-300" fill="none" stroke="#4f9f5f" stroke-width="30" stroke-linecap="round"/><path d="M0,300 C-60,200 60,120 0,20 C-60,-80 40,-160 10,-300" fill="none" ${ink(3)} opacity="0.5"/>${[
      [30, 200, 30],
      [-40, 120, -30],
      [40, 30, 40],
      [-30, -60, -40],
      [30, -160, 30],
    ]
      .map(
        ([x, y, r]) =>
          `<path d="M${x * 0.3},${y} C${x},${y - 30} ${x * 2.4},${y - 20} ${x * 2.6},${y}C${x * 2},${y + 20} ${x},${y + 10} ${x * 0.3},${y}Z" fill="#7ac46a" ${ink(3)}/>`,
      )
      .join('')}${[
      [-80, -200],
      [70, -110],
      [-60, 40],
    ]
      .map(
        ([x, y]) =>
          `<path d="${starPath(18)}" transform="translate(${x} ${y})" fill="#f6c66a" ${ink(2)}/>`,
      )
      .join('')}</g>`,

  hive: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-150 V-120" ${ink(5)}/>${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="${-100 + i * 50}" rx="${70 + Math.sin((i / 4) * Math.PI) * 50}" ry="32" fill="${p.fill('#f6c24a')}" ${ink(3.5)}/>`).join('')}<ellipse cx="0" cy="40" rx="24" ry="20" fill="#5a3a2a" ${ink(3)}/></g>`,

  kinara: (p, o) =>
    `<g filter="url(#ink)"><path d="M-160,40 C-160,90 160,90 160,40Z" fill="${p.fill('#8a5a3c')}" ${ink(4)}/>${[-135, -90, -45, 0, 45, 90, 135].map((x, i) => `<rect x="${x - 12}" y="${-60 - (3 - Math.abs(i - 3)) * 10}" width="24" height="${100 + (3 - Math.abs(i - 3)) * 10}" rx="4" fill="${i < 3 ? '#e8443a' : i === 3 ? '#2b2b38' : '#3fa05a'}" ${ink(2.5)}/>${o.missing === i ? '' : `<circle cx="${x}" cy="${-76 - (3 - Math.abs(i - 3)) * 10}" r="20" fill="${p.glow('#ffd36a', 0.8)}"/><path d="M${x},${-90 - (3 - Math.abs(i - 3)) * 10} q8,10 0,16 q-8,-6 0,-16Z" fill="#ffb84a"/>`}`).join('')}</g>`,

  diya: (p, o) =>
    `<g filter="url(#ink)"><circle cy="-60" r="160" fill="${p.glow('#ffcf6a', 0.65)}"/><path d="M-120,0 C-110,70 110,70 120,0 C60,20 -60,20 -120,0Z" fill="${p.fill('#d8743a')}" ${ink(4)}/><path d="M-120,0 C-60,-20 60,-20 120,0 C60,20 -60,20 -120,0Z" fill="#a84a2a" ${ink(3)}/><path d="M100,-4 C120,-30 130,-30 140,-20" fill="none" ${ink(3)}/><path d="M0,-10 C30,-50 14,-100 0,-120 C-14,-100 -30,-50 0,-10Z" fill="${o.lit === false ? 'none' : '#ffc24a'}" ${o.lit === false ? ink(2) : ''}/><path d="M0,-20 C12,-40 6,-70 0,-80 C-6,-70 -12,-40 0,-20Z" fill="${o.lit === false ? 'none' : '#fff3a0'}"/>${[
      [-60, 30],
      [0, 40],
      [60, 30],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f3c37e"/>`)
      .join('')}${happy(p, 26, { size: 0.6, gap: 20 })}</g>`,

  heart: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,120 C-170,0 -130,-130 -50,-120 C-20,-116 -4,-90 0,-70 C4,-90 20,-116 50,-120 C130,-130 170,0 0,120Z" fill="${p.ball(o.color ?? '#ff6f8f')}" ${ink(4)}/>${o.face !== false ? happy(p, -20, {}) : ''}</g>`,

  kenteCloth: (p, o) =>
    `<g filter="url(#ink)"><path d="M-170,-120 L170,-130 L160,120 L-160,130Z" fill="${p.fill('#ffc23a')}" ${ink(4)}/>${Array.from({ length: 6 }, (_, i) => `<rect x="${-160 + i * 55}" y="-125" width="24" height="250" fill="${['#2f8a4a', '#e8443a', '#2b2b38'][i % 3]}" opacity="0.9"/>`).join('')}${Array.from({ length: 5 }, (_, i) => `<rect x="-165" y="${-110 + i * 50}" width="330" height="14" fill="${['#e8443a', '#2f8a4a', '#2b2b38'][i % 3]}" opacity="0.85"/>`).join('')}<path d="M-170,-120 L170,-130 L160,120 L-160,130Z" fill="none" ${ink(4)}/></g>`,

  broom: (p, o) =>
    `<g filter="url(#ink)"><path d="M120,-200 L-20,60" stroke="#a8743e" stroke-width="16" stroke-linecap="round"/><path d="M120,-200 L-20,60" ${ink(3)} fill="none"/><path d="M-10,40 L-110,90 L-80,170 L40,80Z" fill="${p.fill('#e8c46a')}" ${ink(4)}/><path d="M-60,80 L-40,150 M-30,64 L0,130 M-90,100 L-70,160" ${ink(2)} opacity="0.5"/><path d="M-30,50 L30,74" stroke="#e8443a" stroke-width="10"/></g>`,

  rakhi: (p, o) =>
    `<g filter="url(#ink)"><path d="M-200,10 C-100,-20 100,-20 200,10" fill="none" stroke="#e8443a" stroke-width="12" stroke-linecap="round"/>${Array.from({ length: 12 }, (_, i) => `<ellipse cx="0" cy="-54" rx="20" ry="42" transform="rotate(${i * 30})" fill="${i % 2 ? '#ffc23a' : '#ff7a3a'}" ${ink(2.5)}/>`).join('')}<circle r="40" fill="${p.ball('#e8443a')}" ${ink(3.5)}/><circle r="16" fill="#f3c37e" ${ink(2)}/></g>`,

  slipper: (p, o) =>
    `<g filter="url(#ink)"><path d="M-150,30 C-160,-30 -100,-50 -40,-40 C40,-30 120,-20 150,10 C170,40 140,60 100,60 H-120 C-150,60 -150,50 -150,30Z" fill="${p.fill(o.color ?? '#e8443a')}" ${ink(4)}/><path d="M-40,-40 C-20,-80 60,-70 80,-20" fill="${p.fill(light(o.color ?? '#e8443a', 0.2))}" ${ink(4)}/>${[-20, 20, 60].map((x) => `<path d="${starPath(10)}" transform="translate(${x} -30)" fill="#f3c37e"/>`).join('')}<path d="M130,0 C160,-40 140,-60 120,-50" fill="none" stroke="#f3c37e" stroke-width="7" stroke-linecap="round"/></g>`,

  mooncake: (p, o) =>
    `<g filter="url(#ink)"><circle r="120" fill="${p.ball('#d8944a')}" ${ink(4)}/><circle r="90" fill="none" ${ink(3)} opacity="0.6"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${f(Math.cos((i * Math.PI) / 6) * 100)},${f(Math.sin((i * Math.PI) / 6) * 100)} q${f(Math.cos((i * Math.PI) / 6) * 14)},${f(Math.sin((i * Math.PI) / 6) * 14)} 0,0" ${ink(3)}/>`).join('')}<path d="M-40,-20 C-20,-60 20,-60 40,-20 C60,20 20,50 0,40 C-20,50 -60,20 -40,-20Z" fill="none" ${ink(3)} opacity="0.6"/></g>`,

  pea: (p, o) =>
    `<g filter="url(#ink)"><circle r="160" fill="${p.glow('#c8ffb0', 0.5)}"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="-150" y="${60 - i * 30}" width="300" height="34" rx="14" fill="${['#ff9ec0', '#8ac4ff', '#ffd36a', '#b38cff', '#9ae08a', '#ffc8a0'][i]}" ${ink(3)}/>`).join('')}<circle cx="0" cy="-150" r="20" fill="${p.ball('#7ad05a')}" ${ink(3)}/><circle cx="0" cy="-150" r="44" fill="${p.glow('#e0ffb0', 0.9)}"/></g>`,

  steelDrum: (p, o) => objects.drum(p, { color: '#c8d4e8', steel: true }),

  sticks: (p, o) =>
    `<g filter="url(#ink)">${[-1, 1].map((d) => `<g transform="rotate(${d * 24})"><rect x="-12" y="-170" width="24" height="320" rx="10" fill="${p.fill(o.color ?? '#e8443a')}" ${ink(4)}/>${[-120, -60, 0, 60, 120].map((y) => `<rect x="-12" y="${y}" width="24" height="16" fill="#f3c37e"/>`).join('')}<path d="M-12,-170 h24" ${ink(3)}/></g>`).join('')}${legs(110)}${happy(p, -40, { size: 0.6, gap: 40 })}</g>`,

  carpStreamer: (p, o) =>
    `<g filter="url(#ink)"><path d="M-220,-200 V200" stroke="#a8743e" stroke-width="12"/><path d="M-210,-140 C-120,-170 0,-140 60,-120 C120,-100 180,-120 200,-140 L180,-90 L200,-40 C160,-60 120,-60 60,-60 C0,-50 -120,-60 -210,-50Z" fill="${p.fill(o.color ?? '#e8443a')}" ${ink(4)}/>${[-140, -80, -20, 40].map((x) => `<path d="M${x},-120 q20,30 0,56" fill="none" ${ink(2.5)} opacity="0.5"/>`).join('')}<circle cx="-170" cy="-96" r="22" fill="#fff" ${ink(3)}/><circle cx="-170" cy="-96" r="10" fill="${INK}"/></g>`,

  menorahWindow: (p, o) =>
    `<g filter="url(#ink)"><rect x="-150" y="-180" width="300" height="300" rx="20" fill="${p.fill('#2a2f6a')}" ${ink(5)}/><path d="M0,-180 V120 M-150,-30 H150" ${ink(4)}/><g transform="translate(0 40) scale(0.9)">${objects.menorah(p, {})}</g></g>`,

  homework: (p, o) =>
    `<g filter="url(#ink)">${[2, 1, 0].map((i) => `<path d="M-110,-140 L110,-150 L120,140 L-100,150Z" transform="rotate(${i * 7 - 6})" fill="${p.fill('#fffaf0')}" ${ink(3.5)}/>`).join('')}${[-90, -50, -10, 30, 70].map((y) => `<path d="M-80,${y} H80" stroke="#8ac4ff" stroke-width="3"/>`).join('')}<path d="M-60,-70 l20,30 l40,-50 M-40,20 C-20,0 20,40 50,10" fill="none" stroke="#e8443a" stroke-width="5" stroke-linecap="round"/><path d="M120,140 l-30,-40 l-20,30 l-30,-30 l-20,40" fill="#3a3266" opacity="0.15"/></g>`,

  fossil: (p, o) =>
    `<g filter="url(#ink)"><path d="M-170,60 C-170,-60 170,-60 170,60Z" fill="${p.fill('#e9c99a')}" ${ink(4)}/><g fill="${p.fill('#fff6e3')}" ${ink(3)}><path d="M-120,10 C-120,-20 -80,-30 -60,-10 L-40,10 L-50,30 L-80,20 C-100,40 -120,30 -120,10Z"/>${[-30, -10, 10, 30, 50, 70].map((x, i) => `<ellipse cx="${x}" cy="${0 - Math.sin(i / 2) * 10}" rx="9" ry="12"/>`).join('')}${[-10, 10, 30, 50].map((x) => `<path d="M${x},14 q4,20 -6,30 M${x},-12 q4,-20 -6,-30" fill="none"/>`).join('')}<path d="M80,0 C110,-10 130,10 150,0"/></g></g>`,

  tooth: (p, o) =>
    `<g filter="url(#ink)"><circle r="150" fill="${p.glow('#fff6d0', 0.6)}"/><path d="M-70,-90 C-40,-110 -10,-90 0,-80 C10,-90 40,-110 70,-90 C100,-60 80,0 60,40 C50,80 40,110 26,110 C10,110 10,60 0,60 C-10,60 -10,110 -26,110 C-40,110 -50,80 -60,40 C-80,0 -100,-60 -70,-90Z" fill="${p.ball('#ffffff')}" ${ink(4)}/>${happy(p, -30, { size: 0.8 })}</g>`,

  nightLight: (p, o) =>
    `<g filter="url(#ink)"><circle r="170" fill="${p.glow('#ffd98a', o.dim ? 0.25 : 0.65)}"/><rect x="-40" y="60" width="80" height="60" rx="12" fill="${p.fill('#c8d4e8')}" ${ink(4)}/><path d="M-80,60 C-100,-60 -40,-110 0,-110 C40,-110 100,-60 80,60Z" fill="${p.ball('#fff0b8')}" ${ink(4)}/>${happy(p, -10, { sleepy: o.sleepy, mouth: o.mouth ?? 'smile' })}</g>`,

  pillowFort: (p, o) =>
    `<g filter="url(#ink)">${[
      [-120, 40],
      [0, 50],
      [120, 40],
      [-70, -30],
      [70, -30],
      [0, -100],
    ]
      .map(
        ([x, y], i) =>
          `<rect x="${x - 70}" y="${y - 40}" width="140" height="80" rx="34" fill="${p.fill(['#ff9ec0', '#8ac4ff', '#ffd36a', '#b38cff', '#9ae08a', '#ffc8a0'][i])}" ${ink(4)}/>`,
      )
      .join(
        '',
      )}<path d="M0,-140 V-200 l40,14 l-40,14" fill="#ff7a6a" ${ink(3)}/><path d="M-200,100 C-120,60 120,60 200,100" fill="none" stroke="#fff" stroke-width="0"/></g>`,

  bathtub: (p, o) =>
    `<g filter="url(#ink)"><path d="M-200,-20 H200 V40 C200,110 140,130 0,130 C-140,130 -200,110 -200,40Z" fill="${p.fill('#f6f2ff')}" ${ink(4)}/><rect x="-210" y="-34" width="420" height="24" rx="12" fill="#f6f2ff" ${ink(3.5)}/>${[
      [-170, 140],
      [170, 140],
    ]
      .map(([x, y]) => `<path d="M${x},${y - 20} l-10,30 h20Z" fill="#c8a06a" ${ink(3)}/>`)
      .join(
        '',
      )}${Array.from({ length: 9 }, (_, i) => `<circle cx="${-170 + i * 42}" cy="${-36 - (i % 3) * 12}" r="${18 + (i % 2) * 8}" fill="#fff" ${ink(2.5)}/>`).join('')}<g transform="translate(20 -100) scale(0.6)">${objects.boat(p, { sail: '#3a3266', sail2: '#fff6e3' })}</g></g>`,

  submarineCup: (p, o) => objects.teacup(p, { color: '#ffc8d8', window: true }),

  monsterTruck: (p, o) => objects.car(p, { color: '#5aa8e8', big: true, face: true }),

  table: (p, o) =>
    `<g filter="url(#ink)"><path d="M-30,20 V150 M30,20 V150" stroke="#8a5a3c" stroke-width="18"/><path d="M-60,150 H60" stroke="#8a5a3c" stroke-width="14" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="${o.w ?? 210}" ry="40" fill="${p.fill(o.color ?? '#fff6f0')}" ${ink(4)}/><path d="M${-(o.w ?? 210)},0 C${-(o.w ?? 210)},50 ${-(o.w ?? 210) + 20},70 ${-(o.w ?? 210) + 30},80 Q0,100 ${(o.w ?? 210) - 30},80 C${(o.w ?? 210) - 20},70 ${o.w ?? 210},50 ${o.w ?? 210},0" fill="${p.fill(o.color ?? '#fff6f0')}" ${ink(4)}/>${Array.from({ length: 7 }, (_, i) => `<circle cx="${-150 + i * 50}" cy="${70 + Math.sin(i) * 6}" r="7" fill="${o.dots ?? '#ff9ec0'}"/>`).join('')}</g>`,

  gem: (p, o) =>
    `<g filter="url(#ink)"><circle r="170" fill="${p.glow(o.color ?? '#c8e8ff', 0.7)}"/><path d="M-70,-40 L-30,-90 H30 L70,-40 L0,100Z" fill="${p.fill(o.color ?? '#a8d8ff', { from: 0.6 })}" ${ink(4)}/><path d="M-70,-40 H70 M-30,-90 L-20,-40 L0,100 L20,-40 L30,-90" fill="none" ${ink(2.5)} opacity="0.6"/><path d="M-40,-70 l14,-10" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`,

  scarecrow: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-60 V200" stroke="#a8743e" stroke-width="16"/><path d="M-150,-10 H150" stroke="#a8743e" stroke-width="14" stroke-linecap="round"/><path d="M-120,-30 L120,-30 L90,110 H-90Z" fill="${p.fill('#5a8ae0')}" ${ink(4)}/><rect x="-40" y="10" width="40" height="40" fill="#e8443a" ${ink(2.5)}/><path d="M-150,-10 l-20,10 l10,-24 M150,-10 l20,10 l-10,-24" stroke="#f0cc6a" stroke-width="6"/><circle cx="0" cy="-90" r="60" fill="${p.ball('#f6e2b0')}" ${ink(4)}/>${face(p, { y: -90, gap: 20, sleepy: true, mouth: 'smile', size: 0.9 })}${'<ellipse cx="0" cy="-140" rx="100" ry="20" fill="#f0cc7a" stroke="#2b1f3f" stroke-width="3"/><path d="M-50,-140 C-50,-190 50,-190 50,-140Z" fill="#e9b85a" stroke="#2b1f3f" stroke-width="3"/>'}</g>`,

  bamboo: (p, o) =>
    `<g filter="url(#ink)">${[-80, 0, 80].map((x, i) => `<rect x="${x - 22}" y="${-300 + i * 40}" width="44" height="${480 - i * 40}" rx="10" fill="${p.fill('#7ac46a')}" ${ink(3.5)}/>${[0, 1, 2, 3].map((k) => `<path d="M${x - 22},${-200 + k * 100 + i * 20} h44" ${ink(3)}/>`).join('')}`).join('')}<circle cx="0" cy="60" r="70" fill="${p.glow('#fff6c8', 0.9)}"/><circle cx="0" cy="60" r="20" fill="#fff6d0"/></g>`,

  matzah: (p, o) =>
    `<g filter="url(#ink)"><rect x="-120" y="-100" width="240" height="200" rx="10" fill="${p.fill('#f0d29a')}" ${ink(4)}/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${-100 + (i % 6) * 40}" cy="${-80 + Math.floor(i / 6) * 40}" r="3" fill="#a8743e"/>`).join('')}${[-60, -20, 20, 60].map((y) => `<path d="M-110,${y} H110" stroke="#c89a5a" stroke-width="3" opacity="0.6"/>`).join('')}<path d="M-140,-120 C-60,-150 60,-150 140,-120 L130,-90 C60,-120 -60,-120 -130,-90Z" fill="${p.fill('#ffffff')}" ${ink(3)} opacity="0.9"/></g>`,

  sukkah: (p, o) =>
    `<g filter="url(#ink)"><rect x="-170" y="-90" width="340" height="210" fill="${p.fill('#e9c99a')}" ${ink(4)}/><rect x="-120" y="-40" width="240" height="160" fill="${p.fill('#6a5a8a')}" ${ink(3)}/><path d="M-200,-90 H200" stroke="#a8743e" stroke-width="14"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${-190 + i * 42},-96 C${-170 + i * 42},-130 ${-150 + i * 42},-120 ${-140 + i * 42},-100" fill="none" stroke="#4f9f5f" stroke-width="14" stroke-linecap="round"/>`).join('')}${[
      [-80, -10, '#ff7a6a'],
      [0, -14, '#ffd36a'],
      [80, -10, '#9ae08a'],
    ]
      .map(
        ([x, y, c]) =>
          `<path d="M${x},-90 V${y}" ${ink(2)}/><circle cx="${x}" cy="${y + 8}" r="12" fill="${c}" ${ink(2)}/>`,
      )
      .join(
        '',
      )}${[-70, 0, 70].map((x) => `<path d="${starPath(10)}" transform="translate(${x} -150)" fill="#f6c66a"/>`).join('')}</g>`,

  wagon: (p, o) =>
    `<g filter="url(#ink)"><path d="M-180,-20 L-260,-60" ${ink(8)}/><rect x="-170" y="-60" width="340" height="90" rx="10" fill="${p.fill('#e8443a')}" ${ink(4)}/>${[-110, 110].map((x) => `<circle cx="${x}" cy="50" r="36" fill="${p.ball('#3a3266')}" ${ink(4)}/><circle cx="${x}" cy="50" r="12" fill="#c8c8d8"/>`).join('')}<g transform="translate(0 -110) scale(0.55)">${objects.cake(p, { color: '#c8304a', color2: '#e05a6a', face: false })}</g></g>`,

  krathong: (p, o) =>
    `<g filter="url(#ink)"><circle cy="-40" r="150" fill="${p.glow('#ffd98a', 0.55)}"/><ellipse cx="0" cy="30" rx="140" ry="40" fill="${p.fill('#7ac46a')}" ${ink(4)}/>${Array.from({ length: 10 }, (_, i) => `<path d="M${-120 + i * 26},20 L${-110 + i * 26},-30 L${-100 + i * 26},20Z" fill="${p.fill('#9ad87a')}" ${ink(2.5)}/>`).join('')}${[-50, 0, 50].map((x, i) => `<circle cx="${x}" cy="-30" r="26" fill="${['#ff9ec0', '#ffd36a', '#ff9ec0'][i]}" ${ink(2.5)}/>`).join('')}<rect x="-6" y="-100" width="12" height="50" fill="#fff6f0" ${ink(2)}/><path d="M0,-120 q8,10 0,16 q-8,-6 0,-16Z" fill="#ffb84a"/>${o.face ? face(p, { y: 30, gap: 24, size: 0.7 }) : ''}</g>`,

  magnifier: (p, o) =>
    `<g filter="url(#ink)"><path d="M80,80 L180,180" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M80,80 L180,180" stroke="#a8743e" stroke-width="24" stroke-linecap="round"/><circle r="120" fill="${p.fill('#d8f0ff', { from: 0.6 })}" fill-opacity="0.6" ${ink(5)}/><circle r="120" fill="none" stroke="#f3c37e" stroke-width="12"/><g transform="translate(0 20) scale(0.45)">${objects.raindrop(p, { castle: true })}</g></g>`,

  flag: (p, o) =>
    `<g filter="url(#ink)"><path d="M-80,-140 V160" stroke="#c8a06a" stroke-width="10"/><path d="M-80,-140 C-20,-170 40,-110 120,-140 V-30 C40,0 -20,-60 -80,-30Z" fill="${p.fill(o.color ?? '#e8443a')}" ${ink(4)}/></g>`,

  skeleton: (p, o) =>
    `<g filter="url(#ink)"><circle cx="0" cy="-80" r="50" fill="${p.ball('#fff6f0')}" ${ink(4)}/><circle cx="-18" cy="-84" r="12" fill="${INK}"/><circle cx="18" cy="-84" r="12" fill="${INK}"/><path d="M-12,-56 q12,8 24,0" fill="none" ${ink(3)}/><rect x="-30" y="-24" width="60" height="100" rx="20" fill="${p.fill('#fff6f0')}" ${ink(4)}/>${[0, 24, 48].map((y) => `<path d="M-24,${y} H24" ${ink(3)}/>`).join('')}<path d="M-30,0 L-80,-50 M30,0 L80,-50 M-14,76 L-24,140 M14,76 L24,140" stroke="#fff6f0" stroke-width="14" stroke-linecap="round"/></g>`,

  backpack: (p, o) =>
    `<g filter="url(#ink)">${[
      [-60, -130, '#b8b0c8', 30],
      [20, -150, '#e8443a', 0],
      [70, -120, '#5a8ae0', -20],
    ]
      .map(([x, y, c, r]) => `<circle cx="${x}" cy="${y}" r="34" fill="${p.ball(c)}" ${ink(3)}/>`)
      .join(
        '',
      )}<rect x="-100" y="-100" width="200" height="220" rx="40" fill="${p.fill(o.color ?? '#3fa05a')}" ${ink(4)}/><rect x="-60" y="10" width="120" height="70" rx="16" fill="${p.fill(light(o.color ?? '#3fa05a', 0.2))}" ${ink(3)}/></g>`,

  jellyBean: (p, o) => '',

  pants: (p, o) =>
    `<g filter="url(#ink)">${legs(150)}<path d="M-90,-120 H90 L110,150 H20 L0,-10 L-20,150 H-110Z" fill="${p.fill(o.color ?? '#b38cff')}" ${ink(4)}/><rect x="-94" y="-140" width="188" height="30" rx="8" fill="${p.fill('#3a3266')}" ${ink(3)}/>${Array.from({ length: 14 }, (_, i) => `<path d="${starPath(7)}" transform="translate(${-80 + (i % 5) * 40} ${-80 + Math.floor(i / 5) * 70})" fill="#fff6d0"/>`).join('')}</g>`,

  frame: (p, o) =>
    `<g filter="url(#ink)"><rect x="-150" y="-120" width="300" height="240" rx="10" fill="${p.fill('#e9b85a')}" ${ink(4)}/><rect x="-120" y="-90" width="240" height="180" fill="${p.fill(o.color ?? '#fff6e3')}" ${ink(3)}/>${o.inner ?? `<path d="M-60,-20 C-40,-60 40,-40 30,10 C20,60 -70,40 -60,-20Z" fill="#5a8ae0" opacity="0.8"/><path d="M40,30 C60,10 80,40 60,60" fill="none" stroke="#5a8ae0" stroke-width="10"/>`}</g>`,

  spinningWheel: (p, o) =>
    `<g filter="url(#ink)"><circle r="220" fill="${p.glow('#ffd36a', 0.5)}"/><circle cx="0" cy="-40" r="120" fill="none" stroke="#a8743e" stroke-width="14"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0,-40 L${f(Math.cos(i * 0.785) * 120)},${f(-40 + Math.sin(i * 0.785) * 120)}" stroke="#a8743e" stroke-width="7"/>`).join('')}<circle cx="0" cy="-40" r="120" fill="none" ${ink(3)}/><circle cx="0" cy="-40" r="16" fill="#f3c37e" ${ink(3)}/><path d="M-100,160 L0,-40 L100,160 M-140,160 H140" stroke="#8a5a3c" stroke-width="16" stroke-linecap="round"/><path d="M120,-60 C160,-80 190,-40 220,-60" fill="none" stroke="#f6c66a" stroke-width="8"/></g>`,

  mattress: (p, o) => objects.pea(p, o),

  squareCake: (p, o) =>
    `<g filter="url(#ink)"><path d="M-110,-60 L0,-110 L110,-60 L0,-10Z" fill="${p.fill('#5fb070')}" ${ink(4)}/><path d="M-110,-60 V60 L0,110 V-10Z" fill="${p.fill('#3f8f4a')}" ${ink(4)}/><path d="M110,-60 V60 L0,110 V-10Z" fill="${p.fill('#4f9f5a')}" ${ink(4)}/><path d="M-60,-84 L60,-34 V86 M60,-84 L-60,-34 V86" fill="none" stroke="#f6e2a0" stroke-width="6"/>${o.face ? face(p, { x: 54, y: 30, gap: 18, size: 0.6 }) : ''}</g>`,
  pizza: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,140 L-120,-100 C-60,-130 60,-130 120,-100Z" fill="${p.fill('#ffd36a')}" ${ink(4)}/><path d="M-120,-100 C-60,-130 60,-130 120,-100 L110,-80 C60,-106 -60,-106 -110,-80Z" fill="${p.fill('#d8944a')}" ${ink(3.5)}/>${[
      [-40, -50],
      [30, -40],
      [0, 20],
      [-20, -10],
      [40, -80],
    ]
      .map(
        ([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="${p.ball('#e0304a')}" ${ink(2.5)}/>`,
      )
      .join('')}${[
      [-60, -70],
      [10, -70],
      [20, 60],
    ]
      .map(
        ([x, y]) =>
          `<path d="M${x},${y} q10,-10 20,0" fill="none" stroke="#4f9f5f" stroke-width="5"/>`,
      )
      .join('')}</g>`,

  ufo: (p, o) =>
    `<g filter="url(#ink)"><path d="M-60,40 L-120,220 H120 L60,40Z" fill="#fff6b0" opacity="0.25"/><ellipse cx="0" cy="0" rx="170" ry="50" fill="${p.fill('#b8c4dc')}" ${ink(4)}/><path d="M-80,-10 C-70,-100 70,-100 80,-10Z" fill="${p.fill('#9ae0c8', { from: 0.5 })}" fill-opacity="0.85" ${ink(4)}/>${[-120, -60, 0, 60, 120].map((x) => `<circle cx="${x}" cy="16" r="11" fill="${p.ball('#ffd36a')}" ${ink(2.5)}/>`).join('')}</g>`,

  blocks: (p, o) =>
    `<g filter="url(#ink)">${[
      [-90, 60, '#ff7a6a', 'A'],
      [0, 60, '#8ac4ff', 'B'],
      [90, 60, '#9ae08a', 'C'],
      [-45, -30, '#ffd36a', ''],
      [45, -30, '#b38cff', ''],
      [0, -120, '#ff9ec0', ''],
    ]
      .map(
        ([x, y, c], i) =>
          `<rect x="${x - 44}" y="${y - 44}" width="88" height="88" rx="10" fill="${p.fill(c)}" transform="rotate(${(i % 3) * 7 - 7} ${x} ${y})" ${ink(4)}/><path d="${starPath(18)}" transform="translate(${x} ${y})" fill="#fff" opacity="0.7"/>`,
      )
      .join('')}</g>`,

  ringCake: (p, o) =>
    `<g filter="url(#ink)"><ellipse cx="0" cy="40" rx="190" ry="60" fill="${p.fill('#f6f2ff')}" ${ink(4)}/><path d="M-160,10 C-160,-60 160,-60 160,10 C160,70 -160,70 -160,10Z" fill="${p.fill('#e8a85a')}" ${ink(4)}/><ellipse cx="0" cy="0" rx="70" ry="22" fill="#f6f2ff" ${ink(3.5)}/>${[
      [-120, -10, '#e8443a'],
      [-70, -36, '#3fa05a'],
      [0, -44, '#ffd36a'],
      [70, -36, '#e8443a'],
      [120, -10, '#3fa05a'],
      [-90, 30, '#ffd36a'],
      [90, 30, '#e8443a'],
    ]
      .map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="10" fill="${c}" ${ink(2.5)}/>`)
      .join('')}${[
      [-40, -30],
      [40, -24],
      [-130, 20],
      [130, 16],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`)
      .join(
        '',
      )}<g transform="translate(0 -110) scale(0.9)"><path d="M-40,0 L-44,-40 L-22,-18 L0,-48 L22,-18 L44,-40 L40,0Z" fill="${p.fill('#f3c37e', { from: 0.45 })}" ${ink(3)}/></g></g>`,

  swing: (p, o) =>
    `<g filter="url(#ink)"><path d="M-200,-280 L-170,160 M200,-280 L170,160" stroke="#c8543a" stroke-width="18" stroke-linecap="round"/><path d="M-210,-280 H210" stroke="#c8543a" stroke-width="20" stroke-linecap="round"/><path d="M-200,-280 L-170,160 M200,-280 L170,160 M-210,-280 H210" fill="none" ${ink(3)}/><path d="M-70,-280 V60 M70,-280 V60" ${ink(4)}/><rect x="-90" y="56" width="180" height="22" rx="8" fill="${p.fill('#a8743e')}" ${ink(3.5)}/></g>`,

  ladder: (p, o) =>
    `<g filter="url(#ink)"><path d="M-50,300 L-30,-300 M50,300 L70,-300" stroke="#f6e2a0" stroke-width="12" stroke-linecap="round" opacity="0.9"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${-48 + i * 2},${260 - i * 60} H${52 + i * 2}" stroke="#f6e2a0" stroke-width="10" stroke-linecap="round"/>`).join('')}<path d="M-50,300 L-30,-300 M50,300 L70,-300" fill="none" ${ink(2)} opacity="0.5"/><path d="M0,300 L20,-300" stroke="#fff6d0" stroke-width="120" opacity="0.15"/></g>`,

  cheese: (p, o) =>
    `<g filter="url(#ink)"><circle r="150" fill="${p.glow('#ffe08a', 0.55)}"/><path d="M-110,20 V-20 L100,-70 L110,30 C40,70 -40,70 -110,20Z" fill="${p.fill('#ffc83a')}" ${ink(4)}/><path d="M-110,-20 C-40,10 40,10 110,-30 L100,-70Z" fill="${p.fill('#ffe07a')}" ${ink(4)}/>${[
      [-60, 20, 12],
      [0, 34, 9],
      [60, 14, 14],
      [-20, -6, 7],
    ]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e8a82a" ${ink(2)}/>`)
      .join('')}</g>`,

  carousel: (p, o) =>
    `<g filter="url(#ink)"><circle cy="-60" r="230" fill="${p.glow('#ffd98a', 0.4)}"/><path d="M-180,-120 L0,-230 L180,-120Z" fill="${p.fill('#e8443a')}" ${ink(4)}/>${[-150, -90, -30, 30, 90, 150].map((x, i) => `<path d="M${x - 30},-120 q30,30 60,0" fill="${i % 2 ? '#fff6e3' : '#e8443a'}" ${ink(3)}/>`).join('')}<path d="M0,-230 V-270" ${ink(4)}/><path d="M0,-270 l30,10 l-30,10Z" fill="#ffd36a" ${ink(2.5)}/>${[-130, 0, 130].map((x) => `<path d="M${x},-110 V100" stroke="#f3c37e" stroke-width="10"/>`).join('')}<ellipse cx="0" cy="110" rx="190" ry="40" fill="${p.fill('#b38cff')}" ${ink(4)}/>${[-130, 0, 130].map((x, i) => `<g transform="translate(${x} ${i === 1 ? 10 : 30})"><path d="M-40,0 C-40,-40 30,-40 40,-10 L56,-40 L60,-10 C60,20 30,30 -20,30 C-40,30 -40,10 -40,0Z" fill="${p.fill(['#fff6e3', '#ffd0e0', '#d0e8ff'][i])}" ${ink(3)}/><path d="M-20,30 v26 M30,26 v30" ${ink(4)}/></g>`).join('')}${Array.from({ length: 9 }, (_, i) => `<circle cx="${-160 + i * 40}" cy="-114" r="6" fill="#ffd98a"/>`).join('')}</g>`,

  xmasTree: (p, o) =>
    `<g filter="url(#ink)"><rect x="-20" y="120" width="40" height="50" fill="${p.fill('#8a5a3c')}" ${ink(3.5)}/>${[
      [0, 160, 120],
      [0, 60, 100],
      [0, -40, 76],
    ]
      .map(
        ([x, y, w], i) =>
          `<path d="M${-w - 20},${y - 20 + 40} L0,${y - 120} L${w + 20},${y + 20}Z" fill="${p.fill('#3f9f6a')}" ${ink(4)}/>`,
      )
      .join('')}${[
      [-60, 120, '#e8443a'],
      [50, 100, '#ffd36a'],
      [-30, 40, '#8ac4ff'],
      [40, 10, '#e8443a'],
      [-10, -50, '#ffd36a'],
      [70, 150, '#b38cff'],
    ]
      .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${p.ball(c)}" ${ink(2.5)}/>`)
      .join(
        '',
      )}<path d="M-90,90 C-30,120 40,70 90,90 M-70,10 C-20,30 30,0 70,10" fill="none" stroke="#f3c37e" stroke-width="5"/>${o.star === false ? `<path d="${starPath(30)}" transform="translate(0 -170)" fill="none" ${ink(3)} stroke-dasharray="8 8"/>` : `<g transform="translate(0 -170)"><circle r="60" fill="${p.glow('#ffe7a0', 0.8)}"/><path d="${starPath(30)}" fill="${p.fill('#f6c66a')}" ${ink(3)}/></g>`}</g>`,

  coach: (p, o) =>
    `<g filter="url(#ink)"><circle r="230" fill="${p.glow('#ffd98a', 0.35)}"/>${[-110, 110].map((x) => `<circle cx="${x}" cy="110" r="50" fill="none" stroke="#f3c37e" stroke-width="10"/><circle cx="${x}" cy="110" r="50" fill="none" ${ink(3)}/><path d="M${x - 50},110 H${x + 50} M${x},60 V160" stroke="#f3c37e" stroke-width="5"/>`).join('')}<ellipse cx="0" cy="-10" rx="170" ry="130" fill="${p.ball('#f8a03a')}" ${ink(4)}/><ellipse cx="-80" cy="-10" rx="60" ry="124" fill="none" ${ink(2.5)} opacity="0.5"/><ellipse cx="80" cy="-10" rx="60" ry="124" fill="none" ${ink(2.5)} opacity="0.5"/><path d="M-50,-30 v-40 a50,50 0 0 1 100,0 v40Z" fill="#ffe7a0" ${ink(3)}/><path d="M0,-140 C-10,-170 10,-190 24,-196" fill="none" stroke="#4f9f5f" stroke-width="12" stroke-linecap="round"/><path d="M-170,40 C-60,70 60,70 170,40" fill="none" stroke="#f3c37e" stroke-width="8"/></g>`,

  cookieJar: (p, o) =>
    `<g filter="url(#ink)"><path d="M-110,-60 C-130,40 -110,120 -60,130 H60 C110,120 130,40 110,-60Z" fill="${p.fill('#c8a07a')}" ${ink(4)}/><ellipse cx="0" cy="-70" rx="96" ry="34" fill="${p.fill('#a8805a')}" ${ink(4)}/><path d="M-60,-100 L-80,-150 L-40,-120 M60,-100 L80,-150 L40,-120" fill="${'#a8805a'}" ${ink(3.5)}/><circle cx="-40" cy="0" r="30" fill="#fff6e3" ${ink(3)}/><circle cx="40" cy="0" r="30" fill="#fff6e3" ${ink(3)}/><circle cx="-36" cy="4" r="12" fill="${INK}"/><circle cx="44" cy="4" r="12" fill="${INK}"/><path d="M-12,30 L0,46 L12,30Z" fill="#ffa63c" ${ink(2.5)}/><ellipse cx="0" cy="96" rx="60" ry="22" fill="#e8c8a0" ${ink(2.5)}/><path d="M100,-150 C130,-180 170,-180 180,-150 C190,-120 150,-110 130,-130" fill="#fff6e3" opacity="0.85" ${ink(3)}/></g>`,

  umbrella: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-60 V120 C0,140 -30,140 -30,120" fill="none" ${ink(7)}/><path d="M-150,-40 C-140,-140 140,-140 150,-40 C120,-60 90,-60 75,-40 C60,-60 20,-60 0,-40 C-20,-60 -60,-60 -75,-40 C-90,-60 -120,-60 -150,-40Z" fill="${p.fill(o.color ?? '#e8443a')}" ${ink(4)}/><path d="M0,-40 C0,-90 0,-120 0,-130 M-75,-40 C-70,-90 -40,-120 0,-130 M75,-40 C70,-90 40,-120 0,-130" fill="none" ${ink(2.5)} opacity="0.5"/></g>`,

  suitcase: (p, o) =>
    `<g filter="url(#ink)"><path d="M-30,-70 V-90 H30 V-70" fill="none" ${ink(7)}/><rect x="-100" y="-70" width="200" height="140" rx="16" fill="${p.fill(o.color ?? '#c8743e')}" ${ink(4)}/><path d="M-60,-70 V70 M60,-70 V70" stroke="#8a4a2a" stroke-width="10"/><path d="M-110,0 C-60,40 60,-40 110,0" stroke="#ff7aa8" stroke-width="10" fill="none"/></g>`,

  dumpling: (p, o) =>
    `<g filter="url(#ink)"><path d="M-128,60 C-150,-20 -80,-92 -20,-100 C-10,-116 10,-116 20,-100 C80,-92 150,-20 128,60 C116,112 -116,112 -128,60Z" fill="${p.ball('#fff4e2')}" ${ink(4)}/>${[-72, -48, -24, 0, 24, 48, 72].map((x) => `<path d="M${x * 0.22},-100 Q${x * 0.9},-84 ${x * 1.2},${-36 - Math.abs(x) * 0.1}" fill="none" ${ink(3)} opacity="0.55"/>`).join('')}${happy(p, 14, { size: 1.3, mouth: o.mouth ?? 'smile' })}</g>`,

  onion: (p, o) =>
    `<g filter="url(#ink)"><path d="M-14,-120 C-30,-170 -20,-200 -34,-226 M0,-124 V-240 M14,-120 C30,-170 20,-200 38,-222" fill="none" stroke="#7aa850" stroke-width="13" stroke-linecap="round"/><path d="M0,-150 C30,-96 130,-80 130,20 C130,100 60,132 0,132 C-60,132 -130,100 -130,20 C-130,-80 -30,-96 0,-150Z" fill="${p.ball(o.color ?? '#d9a0d8')}" ${ink(4)}/><path d="M0,-140 C-60,-70 -96,40 -52,124 M0,-140 C60,-70 96,40 52,124" fill="none" ${ink(2.5)} opacity="0.45"/>${[64, 96].map((y) => `<circle cx="0" cy="${y}" r="8" fill="#ffd36a" ${ink(2.5)}/>`).join('')}${happy(p, 0, { size: 1.3, mouth: o.mouth ?? 'smile' })}</g>`,

  toast: (p, o) =>
    `<g filter="url(#ink)">${o.cape ? `<path d="M-70,-60 C-150,0 -190,110 -170,170 L170,170 C190,110 150,0 70,-60Z" fill="${p.fill('#e0403a')}" ${ink(4)}/>` : ''}<path d="M-96,-50 C-140,-120 -70,-150 0,-140 C70,-150 140,-120 96,-50 V110 Q96,126 80,126 H-80 Q-96,126 -96,110Z" fill="${p.fill('#c8843a')}" ${ink(4)}/><path d="M-78,-54 C-110,-104 -60,-128 0,-120 C60,-128 110,-104 78,-54 V108 H-78Z" fill="${p.fill('#f4cf8a')}"/><rect x="-36" y="-104" width="72" height="48" rx="10" fill="${p.fill('#ffe45a')}" ${ink(3)} transform="rotate(-8)"/>${happy(p, -4, { size: 1.3, mouth: o.mouth ?? 'open' })}${o.cape ? `<path d="M0,24 C-20,14 -44,20 -50,4 C-46,34 -14,40 0,28 C14,40 46,34 50,4 C44,20 20,14 0,24Z" fill="${INK}"/>` : ''}</g>`,

  milkCarton: (p, o) =>
    `<g filter="url(#ink)"><path d="M-84,-80 L-56,-170 H56 L84,-80Z" fill="${p.fill('#8ac4ff')}" ${ink(4)}/><rect x="-60" y="-206" width="120" height="38" rx="6" fill="${p.fill('#eaf4ff')}" ${ink(4)}/><rect x="-84" y="-80" width="168" height="220" rx="8" fill="${p.fill('#ffffff')}" ${ink(4)}/><path d="M-82,70 q21,-22 41,0 q21,22 41,0 q21,-22 41,0 q21,22 41,0 V138 H-82Z" fill="#8ac4ff"/>${happy(p, -20, { size: 1.3, mouth: o.mouth ?? 'open' })}</g>`,

  greenBean: (p, o) =>
    `<g filter="url(#ink)"><path d="M-40,-200 C-60,-120 -64,60 -20,170 C-4,200 26,196 32,166 C44,60 56,-110 24,-196 C10,-222 -30,-222 -40,-200Z" fill="${p.ball('#6ab84a')}" ${ink(4)}/><path d="M4,186 C10,226 48,222 40,196" fill="none" stroke="#4a8a3a" stroke-width="10" stroke-linecap="round"/>${[-10, 60, 124].map((y) => `<path d="M-34,${y} q32,16 64,0" fill="none" ${ink(2.5)} opacity="0.4"/>`).join('')}<path d="M-40,-140 l28,8 M30,-146 l-26,6" ${ink(5)}/>${happy(p, -112, { size: 0.95, mouth: o.mouth ?? 'smile' })}</g>`,

  popcornSeed: (p, o) =>
    `<g filter="url(#ink)"><path d="M0,-120 C60,-110 116,-30 104,50 C94,116 40,130 0,130 C-40,130 -94,116 -104,50 C-116,-30 -60,-110 0,-120Z" fill="${p.ball('#ffc02a')}" ${ink(4)}/><path d="M-26,-100 Q0,-74 26,-100" fill="none" stroke="#fff3c8" stroke-width="12" stroke-linecap="round"/><path d="M-100,20 q-44,-20 -52,-64 M100,20 q44,-20 52,-64" fill="none" ${ink(9)}/>${happy(p, 0, { size: 1.4, mouth: o.mouth ?? 'open' })}</g>`,

  poppedCorn: (p, o) =>
    `<g filter="url(#ink)">${[
      [-70, 10, 62],
      [70, 14, 60],
      [-36, -58, 60],
      [44, -56, 58],
      [0, 58, 70],
      [0, 0, 74],
    ]
      .map(
        ([x, y, r]) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.ball('#fffaf0')}" ${ink(3.5)}/>`,
      )
      .join(
        '',
      )}<circle r="70" fill="${p.ball('#fffaf0')}"/>${happy(p, -4, { size: 1.2, mouth: o.mouth ?? 'smile' })}</g>`,

  broccoli: (p, o) =>
    `<g filter="url(#ink)"><path d="M-44,0 L-36,130 Q0,146 36,130 L44,0Z" fill="${p.fill('#a8d878')}" ${ink(4)}/>${[
      [-80, -40, 54],
      [80, -40, 54],
      [-44, -92, 58],
      [44, -92, 58],
      [0, -40, 66],
    ]
      .map(
        ([x, y, r]) =>
          `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.ball('#4a9a4a')}" ${ink(3.5)}/>`,
      )
      .join('')}${happy(p, 50, { mouth: o.mouth ?? 'smile' })}</g>`,

  burger: (p, o) =>
    `<g filter="url(#ink)"><path d="M-120,60 H120 Q120,110 80,110 H-80 Q-120,110 -120,60Z" fill="${p.fill('#e0a050')}" ${ink(4)}/><rect x="-128" y="28" width="256" height="40" rx="20" fill="${p.fill('#7a4a30')}" ${ink(4)}/><path d="M-130,20 q22,26 44,0 q22,26 44,0 q22,26 44,0 q22,26 44,0 q22,26 44,0 q18,20 40,0 L110,4 H-110Z" fill="${p.fill('#7ac85a')}" ${ink(3)}/><path d="M-120,10 C-124,-110 124,-110 120,10Z" fill="${p.ball('#e8a850')}" ${ink(4)}/>${[
      [-60, -52],
      [-20, -70],
      [26, -68],
      [66, -46],
    ]
      .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#fff3d0"/>`)
      .join('')}${happy(p, -26, { mouth: o.mouth ?? 'open' })}</g>`,

  lollipop: (p, o) =>
    `<g filter="url(#ink)"><rect x="-8" y="70" width="16" height="130" rx="8" fill="#fffaf0" ${ink(3)}/><circle r="92" fill="${p.ball('#ff7ab0')}" ${ink(4)}/><path d="M0,0 C20,-34 60,-10 50,30 C40,70 -40,76 -62,24 C-84,-36 -20,-86 34,-70" fill="none" stroke="#fff3f8" stroke-width="12" stroke-linecap="round" opacity="0.7"/>${happy(p, -6, { size: 1.1, mouth: o.mouth ?? 'open' })}</g>`,

  pingPongBall: (p, o) =>
    `<g filter="url(#ink)"><circle r="84" fill="${p.ball('#ffffff')}" ${ink(4)}/>${happy(p, -4, { size: 1.2, mouth: o.mouth ?? 'smile' })}</g>`,

  plainEgg: (p, o) =>
    `<g filter="url(#ink)"><ellipse rx="78" ry="104" fill="${p.ball(o.color ?? '#f0d2a8')}" ${ink(4)}/>${o.glasses ? `<circle cx="-24" cy="0" r="22" fill="none" ${ink(4)}/><circle cx="24" cy="0" r="22" fill="none" ${ink(4)}/>` : ''}${happy(p, 0, { mouth: o.mouth ?? 'none', cheeks: '#e8b890' })}</g>`,

  lunchCart: (p, o) =>
    `<g filter="url(#ink)"><path d="M-170,-40 H170 L150,70 H-150Z" fill="${p.fill('#c89058')}" ${ink(4)}/><path d="M-160,-6 H160" stroke="#fff3d0" stroke-width="12" opacity="0.8"/>${[-100, 100].map((x) => `<circle cx="${x}" cy="80" r="42" fill="${p.ball('#5a7ad8')}" ${ink(4)}/><circle cx="${x}" cy="80" r="14" fill="#ffd36a" ${ink(2.5)}/>`).join('')}</g>`,

  bottle: (p, o) =>
    `<g filter="url(#ink)"><path d="M-20,-120 V-80 C-60,-60 -60,-20 -60,20 V110 H60 V20 C60,-20 60,-60 20,-80 V-120Z" fill="${p.fill(o.color ?? '#8ae0c8', { from: 0.5 })}" fill-opacity="0.85" ${ink(4)}/><rect x="-26" y="-140" width="52" height="24" rx="6" fill="${p.fill('#e8443a')}" ${ink(3)}/><path d="M-36,0 C-40,40 -40,70 -36,96" stroke="#fff" stroke-width="10" opacity="0.6" fill="none"/></g>`,
};

function hatCrown(p) {
  return `<path d="M-40,0 L-44,-40 L-22,-18 L0,-48 L22,-18 L44,-40 L40,0Z" fill="${p.fill('#f3c37e', { from: 0.45 })}" ${ink(3)}/>`;
}

/** A spot near the edges, so scattered sparkles stay off the main subject. */
function edgeSpot(rand) {
  for (;;) {
    const x = rand() * W;
    const y = rand() * H * 0.85;
    if (y < 260 || ((x < 150 || x > 450) && y < 470)) return [x, y];
  }
}

/** Small scattered things, drawn over the scene. */
export const props = {
  confetti: (p, rand) =>
    Array.from(
      { length: 50 },
      () =>
        `<rect x="${f(rand() * W)}" y="${f(rand() * H * 0.85)}" width="${f(6 + rand() * 8)}" height="${f(4 + rand() * 4)}" rx="2" transform="rotate(${f(rand() * 180)} ${f(rand() * W)} ${f(rand() * H)})" fill="${pick(rand, ['#ff7a9a', '#ffd36a', '#8ac4ff', '#9ae08a', '#b38cff', '#ff9a4a'])}" opacity="0.9"/>`,
    ).join(''),
  bubbles: (p, rand) =>
    Array.from({ length: 16 }, () => {
      const r = 8 + rand() * 26;
      const x = rand() * W;
      const y = rand() * H * 0.8;
      return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#e8f8ff" fill-opacity="0.25" stroke="#ffffff" stroke-width="2.5" opacity="0.85"/><path d="M${f(x - r * 0.5)},${f(y - r * 0.2)} a${f(r * 0.55)},${f(r * 0.55)} 0 0 1 ${f(r * 0.4)},${f(-r * 0.4)}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }).join(''),
  sparkles: (p, rand) =>
    Array.from({ length: 16 }, () => {
      const s = 6 + rand() * 12;
      const [x, y] = edgeSpot(rand);
      return at(
        x,
        y,
        1,
        0,
        `<path d="M0,${-s}Q1.5,-1.5 ${s},0Q1.5,1.5 0,${s}Q-1.5,1.5 ${-s},0Q-1.5,-1.5 0,${-s}Z" fill="#fff6d6"/><circle r="${f(s * 1.8)}" fill="${p.glow('#fff1c0', 0.5)}"/>`,
      );
    }).join(''),
  snow: (p, rand) =>
    Array.from(
      { length: 70 },
      () =>
        `<circle cx="${f(rand() * W)}" cy="${f(rand() * H)}" r="${f(2 + rand() * 4)}" fill="#ffffff" opacity="${f(0.6 + rand() * 0.4)}"/>`,
    ).join(''),
  leaves: (p, rand) =>
    Array.from({ length: 14 }, () =>
      at(
        rand() * W,
        rand() * H * 0.85,
        0.6 + rand() * 0.5,
        rand() * 360,
        `<path d="M0,-18 C14,-10 14,10 0,18 C-14,10 -14,-10 0,-18Z" fill="${pick(rand, ['#f08a3a', '#e8c43a', '#d8543a'])}" ${ink(2)}/>`,
      ),
    ).join(''),
  petals: (p, rand) =>
    Array.from({ length: 22 }, () =>
      at(
        rand() * W,
        rand() * H * 0.85,
        0.6 + rand() * 0.5,
        rand() * 360,
        `<ellipse rx="7" ry="11" fill="${pick(rand, ['#ffb8d0', '#ffd8e8', '#fff0f4'])}" stroke="#d87a9a" stroke-width="1.5"/>`,
      ),
    ).join(''),
  marigolds: (p, rand) =>
    Array.from({ length: 22 }, () =>
      at(
        rand() * W,
        rand() * H * 0.9,
        0.6 + rand() * 0.5,
        rand() * 360,
        `<circle r="10" fill="${pick(rand, ['#ff9a1a', '#ffc21a'])}" ${ink(1.5)}/><circle r="4" fill="#e86a1a"/>`,
      ),
    ).join(''),
  hearts: (p, rand) =>
    Array.from({ length: 12 }, () =>
      at(
        rand() * W,
        rand() * H * 0.8,
        0.5 + rand() * 0.6,
        rand() * 40 - 20,
        `<path d="M0,16 C-26,0 -20,-20 -8,-18 C-3,-17 0,-13 0,-10 C0,-13 3,-17 8,-18 C20,-20 26,0 0,16Z" fill="${pick(rand, ['#ff6f8f', '#ff9ec0', '#ffc8d8'])}" ${ink(2)}/>`,
      ),
    ).join(''),
  notes: (p, rand) =>
    Array.from({ length: 9 }, () =>
      at(
        rand() * W,
        80 + rand() * H * 0.6,
        0.8 + rand() * 0.6,
        rand() * 30 - 15,
        `<g ${ink(2.5)}><path d="M8,8 V-26 L28,-32 V2" fill="none"/><ellipse cx="2" cy="10" rx="9" ry="7" fill="${INK}"/><ellipse cx="22" cy="4" rx="9" ry="7" fill="${INK}"/></g>`,
      ),
    ).join(''),
  fireflies: (p, rand) =>
    Array.from({ length: 22 }, () => {
      const x = rand() * W;
      const y = 200 + rand() * H * 0.65;
      return `<circle cx="${f(x)}" cy="${f(y)}" r="16" fill="${p.glow('#e8ff8a', 0.7)}"/><circle cx="${f(x)}" cy="${f(y)}" r="3.5" fill="#f8ffc0"/>`;
    }).join(''),
  zzz: (p, rand, o) =>
    `<g fill="none" stroke="#fff6e3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9">${[0, 1, 2].map((i) => `<path d="M${(o.x ?? 420) + i * 30},${(o.y ?? 200) - i * 40} h${16 + i * 6} l-${16 + i * 6},${16 + i * 6} h${16 + i * 6}" stroke-width="${4 + i}"/>`).join('')}</g>`,
  rain: (p, rand) =>
    Array.from({ length: 50 }, () => {
      const x = rand() * W;
      const y = rand() * H * 0.8;
      return `<path d="M${f(x)},${f(y)} l-4,16" stroke="#cfe8ff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`;
    }).join(''),
  lanterns: (p, rand, o) => {
    const colors = o.colors ?? ['#e8443a', '#ffb84a', '#e8443a', '#ff7a3a'];
    let out = `<path d="M-20,90 Q300,170 620,80" fill="none" ${ink(3)}/>`;
    for (let i = 0; i < 6; i++) {
      const x = 30 + i * 108;
      const y = 100 + Math.sin((i / 5) * Math.PI) * 60;
      out += at(
        x,
        y + 30,
        0.28,
        0,
        objects.lantern(p, { color: colors[i % colors.length], glowR: 120 }),
      );
    }
    return out;
  },
  bunting: (p, rand) => {
    let out = `<path d="M-20,70 Q300,150 620,60" fill="none" ${ink(3)}/>`;
    for (let i = 0; i < 12; i++) {
      const x = 10 + i * 52;
      const y = 70 + Math.sin((i / 11) * Math.PI) * 60;
      out += `<path d="M${f(x)},${f(y)} l40,2 l-22,40Z" fill="${['#ff7a9a', '#ffd36a', '#8ac4ff', '#9ae08a', '#b38cff'][i % 5]}" ${ink(2.5)}/>`;
    }
    return out;
  },
  colorPuffs: (p, rand) =>
    Array.from({ length: 14 }, () => {
      const [x, y] = edgeSpot(rand);
      return `<path d="${blobPath(rand, 18 + rand() * 30, 7, 0.3)}" transform="translate(${f(x)} ${f(y)})" fill="${pick(rand, ['#ff4fa0', '#ffd21a', '#3fc4ff', '#9a4fff', '#4fe07a', '#ff7a1a'])}" opacity="0.55" filter="url(#wash)"/>`;
    }).join(''),
  stardust: (p, rand) =>
    Array.from({ length: 24 }, () =>
      at(
        rand() * W,
        rand() * H * 0.8,
        0.5 + rand() * 0.7,
        rand() * 40,
        `<path d="${starPath(10)}" fill="#f6c66a" ${ink(1.5)}/>`,
      ),
    ).join(''),
  fish: (p, rand) =>
    Array.from({ length: 6 }, () =>
      at(
        rand() * W,
        150 + rand() * 450,
        0.15 + rand() * 0.12,
        0,
        `<path d="M70,0 L120,-40 L110,0 L120,40Z" fill="#ffd36a" ${ink(6)}/><ellipse rx="90" ry="50" fill="${pick(rand, ['#ff8a4a', '#ffd36a', '#8ae0ff', '#ff9ad0'])}" ${ink(6)}/><circle cx="-40" cy="-8" r="10" fill="${INK}"/>`,
      ),
    ).join(''),
  stars: (p, rand) =>
    Array.from({ length: 8 }, () =>
      at(
        30 + rand() * (W - 60),
        40 + rand() * 380,
        0.25 + rand() * 0.2,
        rand() * 40,
        objects.star(p, { r: 60, face: rand() < 0.4, sleepy: true }),
      ),
    ).join(''),
  sweets: (p, rand) =>
    Array.from({ length: 14 }, () =>
      at(
        rand() * W,
        520 + rand() * 260,
        0.7 + rand() * 0.5,
        rand() * 360,
        `<circle r="12" fill="${pick(rand, ['#ff7a9a', '#ffd36a', '#8ac4ff', '#9ae08a'])}" ${ink(2)}/><path d="M-12,0 l-10,-8 v16Z M12,0 l10,-8 v16Z" fill="#fff6e3" ${ink(1.5)}/>`,
      ),
    ).join(''),
  coins: (p, rand) =>
    Array.from({ length: 12 }, () =>
      at(
        rand() * W,
        560 + rand() * 220,
        0.7 + rand() * 0.4,
        rand() * 360,
        `<circle r="15" fill="${p.ball('#f3c37e')}" ${ink(2.5)}/><circle r="9" fill="none" stroke="#c8904a" stroke-width="2"/>`,
      ),
    ).join(''),
  latkes: (p, rand) =>
    Array.from({ length: 1 }, () => at(470, 700, 0.5, 0, objects.pancakes(p, { n: 4 }))).join(''),
  flowersFloat: (p, rand) =>
    Array.from({ length: 12 }, () =>
      at(
        rand() * W,
        rand() * H * 0.85,
        0.15 + rand() * 0.12,
        rand() * 360,
        objects
          .flower(p, {
            color: pick(rand, ['#ff8fb0', '#ffd36a', '#ffffff', '#b38cff']),
            face: false,
          })
          .replace(/<path d="M0,40[^>]*\/>/, '')
          .replace(/<path d="M0,140[^>]*\/>/, ''),
      ),
    ).join(''),
};
