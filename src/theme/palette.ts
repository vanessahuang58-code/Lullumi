/**
 * Lullumi's look: a storybook lit by a night-light.
 *
 * Light is a warm dawn meadow (cream paper, ink-indigo text, peach accents).
 * Dark is the moonlit bedtime sky (deep indigo, moonlight-cream text). Both
 * share the lullaby violet brand tone and silver-white trim.
 */
export const brand = {
  /** Lullaby violet: the brand seed every accent scale is generated from. */
  violet: '#6c5ce7',
  /** The moon's glow, used in the logo and for warm highlights. */
  honey: '#f6b94a',
  /** Dawn peach, the meadow's second warm tone. */
  peach: '#ffb59a',
  /** Deepest night, the logo's sky. */
  night: '#1b1748',
  /** Twilight, where the logo's sky fades to. */
  twilight: '#5a46c8',
  /** Moonlight cream, the star and dark-mode text. */
  moonlight: '#fff6e3',
  /** The soft halo around a twinkling sparkle. */
  starGlow: 'rgba(255, 230, 170, 0.8)',
  /** Silver and white: the trim. Gold is only for the moon, the sun and the stars. */
  silver: 'linear-gradient(160deg, #ffffff, #e6eaf8 55%, #bfc9e8)',
  silverEdge: 'rgba(255, 255, 255, 0.85)',
  /** The soft white light round a title or a button, and as dim as bedtime needs. */
  silverGlow: 'rgba(255, 255, 255, 0.7)',
  silverGlowDim: 'rgba(214, 220, 250, 0.28)',
  /** The bright rim of the side menu and its handle. */
  glassEdge: 'rgba(255, 246, 227, 0.4)',
  /** The line of light round a pane, from corner to corner, and the soft light it gives off. */
  lightLine: 'linear-gradient(135deg, #ffffff, #b8c6ee 25%, #ffffff 50%, #c4b8f2 75%, #ffffff)',
  lightLineGlow: 'rgba(130, 120, 255, 0.7)',
  /** The one thing to press first. */
  spark: 'linear-gradient(100deg, #3a6fe0, #7a4be0 60%, #a945cf)',
  /** The two times of day, on their tiles. */
  dusk: 'linear-gradient(160deg, #2b2a86, #5a44c0 60%, #8a60d6)',
  duskText: '#ece8ff',
  morning: 'linear-gradient(160deg, #8fd6ff, #cfe4ff 45%, #ffd3e4)',
  morningText: '#2b2350',
  /** The front page's bands: a veil over the sky, evening violet, paper and morning blue. */
  bandSky: 'rgba(27, 23, 72, 0.72)',
  bandViolet: '#3b2a86',
  bandVioletGlow: 'linear-gradient(180deg, #2a2070, #3b2a86 40%, #4a3298)',
  bandCream: '#fff4dc',
  bandDay: '#8fc7f7',
  /** Quiets the sky behind a page with something to read or do. */
  skyVeil: { light: 'rgba(108, 92, 231, 0.35)', dark: 'rgba(20, 18, 53, 0.55)' },
  /** Pales the fairy tale behind words to read by day. */
  dayVeil: 'rgba(251, 248, 255, 0.62)',
  /** The wide violet light round titles, buttons and the side menu. */
  violetGlow: 'rgba(108, 92, 231, 0.45)',
  /** The dashboard's panes of dark glass, and the dark that lets its galaxy shine. */
  nightGlass: 'linear-gradient(180deg, rgba(58, 44, 130, 0.92), rgba(30, 22, 84, 0.94))',
  goldEdge: 'rgba(255, 214, 140, 0.75)',
  /** The music button's dark glass. */
  noteGlass: 'rgba(52, 42, 116, 0.86)',
  /** Behind the row that stays at the top of a page. */
  barGlass: 'rgba(27, 23, 72, 0.98)',
  /** The shade a glass pane casts on the sky. */
  nightShadow: 'rgba(27, 23, 72, 0.4)',
} as const;

/**
 * The painted "Storybook Galaxy" night sky, for art drawn in code (the story
 * choice cards): deep blues and violets with a gold moon.
 */
export const galaxy = {
  navy: '#0b0e36',
  indigo: '#20235d',
  violet: '#5a4b91',
  plum: '#734ca2',
  periwinkle: '#536fb4',
  gold: '#ecb37d',
  moonCream: '#f6d19d',
} as const;

/** Surfaces and text per scheme; tones come from the brand seed. */
export const schemeSurfaces = {
  light: {
    surface: '#fff8ee',
    surfaceRaised: '#fff1dc',
    surfaceSunken: '#f7e8d1',
    textPrimary: '#2b2350',
    textSecondary: '#625879',
    borderSubtle: '#ead8bd',
  },
  dark: {
    surface: '#141235',
    surfaceRaised: '#1e1a4a',
    surfaceSunken: '#0e0c29',
    textPrimary: brand.moonlight,
    textSecondary: '#bdb5dc',
    borderSubtle: '#322d68',
  },
} as const;

/** The story maker's boxes and button by day: the lightest lavender, soft on the cream paper. */
export const lavender = {
  mist: '#f5f1ff',
  /** The box that is picked. */
  picked: '#e4dbff',
  edge: '#d5caf5',
} as const;

/**
 * The story maker's answers to pick, by scheme: lit from above with a thick
 * lower edge, so they stand off the page.
 */
export const choiceCard = {
  light: {
    face: 'linear-gradient(180deg, #ffffff, #f5f1ff 45%, #e9e1ff)',
    pickedFace: 'linear-gradient(180deg, #f1ebff, #e4dbff 45%, #d3c5fd)',
    edge: '#d5caf5',
    raised: 'inset 0 2px 0 #ffffff, 0 5px 0 #c3b4ee, 0 10px 16px rgba(74, 56, 150, 0.22)',
    faint: '0 0 12px 1px rgba(141, 111, 209, 0.28)',
    bright: '0 0 22px 6px rgba(108, 92, 231, 0.55)',
  },
  dark: {
    face: 'linear-gradient(180deg, #37307c, #262059 50%, #1c1847)',
    pickedFace: 'linear-gradient(180deg, #5a4cc0, #41379a 50%, #332a80)',
    edge: '#4a4292',
    raised:
      'inset 0 2px 0 rgba(255, 255, 255, 0.16), 0 5px 0 #0f0c30, 0 11px 18px rgba(0, 0, 0, 0.4)',
    faint: '0 0 14px 1px rgba(140, 126, 255, 0.28)',
    bright: '0 0 24px 6px rgba(150, 136, 255, 0.6)',
  },
} as const;

/** The story maker's tabs, a color each: picked, resting, and the words on it once picked. */
export const bookTab = {
  story: { picked: '#6c5ce7', rest: 'rgba(108, 92, 231, 0.18)', words: '#ffffff' },
  starter: { picked: '#f6b94a', rest: 'rgba(246, 185, 74, 0.16)', words: '#2b2350' },
  true: { picked: '#0f7f86', rest: 'rgba(38, 178, 176, 0.18)', words: '#ffffff' },
} as const;

/** Stickers, stars and goals: gold for what is won, violet for what is picked. */
export const reward = {
  /** Cards and words that stand out from a softened painting, and the soft light round them. */
  light: '#ffffff',
  lightPanel: 'rgba(255, 255, 255, 0.94)',
  cardGlow: '0 0 10px 2px rgba(255, 255, 255, 0.72), 0 0 28px 6px rgba(255, 255, 255, 0.44)',
  pickedGlow: '0 0 12px 3px #ffffff, 0 0 36px 10px rgba(255, 255, 255, 0.66)',
  meterTrack: 'rgba(255, 255, 255, 0.28)',
  star: '#ffc23d',
  wonPaper: '#fff3cf',
  /** A button to press first. */
  gold: 'linear-gradient(180deg, #ffe9a6, #ffc23d 60%, #ffab3d)',
  wonGlow: 'rgba(255, 224, 143, 0.8)',
  picked: '#574bb8',
  /** An empty place, waiting for a sticker or a step. */
  slot: '#b9a5cf',
  track: '#e3e2f6',
  /** The edge round a white title on a painting. */
  titleEdge: '#3b3a8d',
  /** The dashboard's tips: the border round the words, and the dark over all but one thing. */
  tipEdge: '#ffd98a',
  tipDim: 'rgba(16, 9, 58, 0.72)',
  /** Behind the cheer for a star. */
  cheer: 'rgba(42, 32, 104, 0.92)',
  /** The golden light behind something just won. */
  prizeLight:
    'radial-gradient(circle at 50% 46%, #ffeeb0 0%, #f7c862 20%, rgba(224, 150, 58, 0.72) 44%, rgba(190, 116, 52, 0.32) 66%, rgba(160, 90, 60, 0) 88%)',
  /** What shows before the softened painting loads. */
  haze: '#b9a5d8',
} as const;

/** The dashes behind the bee that buzzes around the child's character. */
export const beeTrail = '#704a26';
export const beeTrailEdge = '#fff3d0cc';

/** The papers around the shop's party hat, by its colour: shades of the hat, white and a little gold. */
export const shopConfetti: Readonly<Record<string, readonly string[]>> = {
  Pink: ['#ff8fb8', '#ff5d9e', '#ffc2da', '#ffffff', '#ffc93c'],
  Blue: ['#67a9f0', '#3b82e0', '#b5dbff', '#ffffff', '#ffc93c'],
  Purple: ['#a98ae8', '#7f57d6', '#d9c8ff', '#ffffff', '#ff8fb8'],
  Gold: ['#ffc93c', '#f0a51f', '#ffe9a3', '#ffffff', '#ff9d5c'],
  Rainbow: ['#ff8fb8', '#ffc93c', '#67a9f0', '#8fd8b8', '#a98ae8', '#ff9d5c'],
};

/** Day and Night mode's own colors: the claw machine, stickers, lights-off and the warm filter. */
export const modeColors = {
  /** The claw machine's capsules, one per slot. */
  capsules: [brand.honey, '#8f7cf0', '#ff9db5', '#5fc3e4', '#9ee39b'],
  /** The rail the claw runs along. */
  clawRail: '#3b3480',
  /** The claw's string. */
  clawString: '#c9c0ea',
  /** Lights-off listening: the darkest sky. */
  lightsOff: '#04051a',
  /** The sleepy moon in the dark. */
  moon: '#e0b787',
  /** The moon's faint glow. */
  moonGlow: 'rgba(236, 179, 125, 0.25)',
  /** The extra-warm night light: multiplying by this peach cuts blue to about half. */
  warmFilter: '#ffc78a',
  /** Multiplies a page painted for the day down to a bedtime blue. */
  nightVeil: '#7d7cb0',
} as const;

/**
 * The character builder's painted storybook: a night sky behind parchment
 * cards. It is the same in light and dark, matched to the painting.
 */
export const storybook = {
  /** The sky of the builder's painted stage. */
  sky: '#212A5A',
  paper: '#F4E2C2',
  edge: 'rgba(140, 96, 48, 0.45)',
  rule: 'rgba(150, 110, 60, 0.28)',
  ink: '#2E2440',
  accent: '#6E55B8',
  picked: '#8D6FD1',
  pickedWash: 'rgba(170, 140, 235, 0.28)',
  pickedGlow: 'rgba(141, 111, 209, 0.6)',
  cell: 'rgba(236, 214, 176, 0.7)',
  cellEdge: 'rgba(150, 110, 60, 0.35)',
  swatchEdge: 'rgba(80, 55, 30, 0.55)',
  swatchRing: '#FFF4DC',
  /** The purple pill buttons. */
  button: '#7458C8',
  buttonQuiet: '#5A4B91',
  buttonEdge: '#E9D7FF',
  buttonText: '#FFFFFF',
  /** The pager's small parchment buttons. */
  tab: '#F3E3C6',
  tabEdge: '#B89A6A',
  /** The gold frame's line where its corners fade out, and its light. */
  frameLine: 'rgba(255, 222, 150, 0.4)',
  frameGlow: 'rgba(255, 205, 120, 0.22)',
  /** The builder's panels: night glass over the galaxy, with gold for what is picked. */
  glass: 'rgba(30, 24, 74, 0.84)',
  glassCard: 'rgba(58, 48, 128, 0.62)',
  glassEdge: 'rgba(214, 200, 255, 0.34)',
  glassButton: 'rgba(52, 42, 116, 0.86)',
  onGlass: '#FFF6E3',
  onGlassQuiet: '#CFC6F2',
  tile: '#7D7BCB',
  tileEdge: 'rgba(222, 214, 255, 0.4)',
  tilePicked: '#9A92EA',
  gold: '#FFD675',
  goldGlow: 'rgba(255, 205, 110, 0.6)',
} as const;

/** The games' line of icy blue and purple light around a card. */
export const icyLine = {
  borderColor: 'rgba(170, 190, 255, 0.85)',
  boxShadow: '0 0 12px 1px rgba(120, 150, 255, 0.4)',
} as const;

/** The same line, resting: for a card that lights up only when it is pointed at. */
export const icyLineCalm = 'rgba(170, 190, 255, 0.35)';

/**
 * A loved book's heart button: a `face` the red heart stands out from, and gold
 * light round it. `night` is dimmer, for bedtime.
 */
export const heartGlow = {
  day: {
    edge: '#f6b94a',
    face: '#fff6dc',
    near: 'rgba(246, 176, 50, 0.85)',
    far: 'rgba(255, 196, 90, 0.55)',
  },
  night: {
    edge: 'rgba(246, 185, 74, 0.85)',
    face: '#070518',
    near: 'rgba(236, 170, 90, 0.5)',
    far: 'rgba(236, 170, 90, 0.22)',
  },
};

/** The light on whatever the mouse is on: violet, which shows on paper and sky, and a dim amber at bedtime. */
export const pointedGlow = {
  day: { near: '#d8caff', far: 'rgba(136, 98, 255, 0.8)', wash: 'rgba(170, 145, 255, 0.2)' },
  night: {
    near: 'rgba(246, 209, 157, 0.6)',
    far: 'rgba(236, 179, 125, 0.4)',
    wash: 'rgba(246, 209, 157, 0.1)',
  },
} as const;

/** Body text: Nunito, rounded and easy for early readers. */
export const sans = 'Nunito, ui-rounded, system-ui, sans-serif';
/**
 * Display: Macondo Swash Caps, rustic fairy-tale letters with a flourish on the
 * capitals (fills Silk's `serif` slot). It comes in one weight; on the web Fredoka
 * covers the few letters it lacks (Hawaiian names); phones use their own for those.
 */
export const display = '"Macondo Swash Caps", Fredoka, ui-rounded, system-ui, sans-serif';
/** Round and bouncy, for the few words children look for first: the times of day and the main buttons. */
export const playful = 'Fredoka, ui-rounded, system-ui, sans-serif';

/** The Lumiverse's own lettering: a puffy face for story names, and a wobbly hand for everything else. */
export const lumiverse = {
  title: 'DynaPuff, Fredoka, ui-rounded, system-ui, sans-serif',
  words: 'Grandstander, Fredoka, ui-rounded, system-ui, sans-serif',
} as const;

/** An old scribe's pen, for writing on a scroll. */
export const quill = 'Fondamento, "Macondo Swash Caps", ui-rounded, system-ui, serif';

/** A word or letter a child is learning to read: plain shapes, never the display font's flourishes. */
export const wordToRead = { fontFamily: sans, fontWeight: 700 } as const;

/** A printed book's paper and ink, the same in light and dark: printers print on white. */
export const paper = {
  sheet: '#ffffff',
  ink: schemeSurfaces.light.textPrimary,
  softInk: schemeSurfaces.light.textSecondary,
  faintInk: '#8a84a6',
  line: '#b9b3d6',
  /** A coloring page's outlines: pure black, the strongest line for a child to color up to. */
  outline: '#000000',
  /** The dashed frame a child draws in. */
  frame: '#9a94b8',
  shadow: 'rgba(20, 16, 48, 0.25)',
} as const;

/** The confetti and the glowing cheers when a character is finished. */
export const party = {
  papers: [brand.honey, brand.peach, '#ff8fb8', '#8fd6ff', '#b7a4ff', '#9be8c4', '#fff6e3'],
  pink: '#ffb0cf',
  blue: '#a5e3ff',
  mint: '#b5f0d3',
} as const;

/** The colors of the child's name on the dashboard: its letters by night and by day, and the light behind them. */
export const nameColors = {
  peach: { night: '#ffd0ae', day: '#e8743b', glow: '#ffb95c' },
  pink: { night: '#ffc4e0', day: '#d9519a', glow: '#ff8ccf' },
  gold: { night: '#ffe49a', day: '#cf8412', glow: '#ffcb52' },
  mint: { night: '#b4f3d8', day: '#1c957b', glow: '#4fdcb6' },
  sky: { night: '#bfe0ff', day: '#3579cf', glow: '#68b4ff' },
  lilac: { night: '#dccdff', day: '#7a59d6', glow: '#a98bff' },
} as const;
