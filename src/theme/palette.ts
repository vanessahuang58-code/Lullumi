/**
 * Lullumi's look: a storybook lit by a night-light.
 *
 * Light is a warm dawn meadow (cream paper, ink-indigo text, peach and honey
 * accents). Dark is the moonlit bedtime sky (deep indigo, moonlight-cream text,
 * the same honey glow). Both share the lullaby violet brand tone.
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
  /** The gold frame's line where the vines thin out, and its light. */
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
