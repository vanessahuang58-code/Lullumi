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
  /** The deep and the bright of the gold frames, either side of honey, and the ink round them. */
  gilt: '#b8762a',
  giltShine: '#fff0b8',
  frameInk: '#4a3560',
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
  /** The lantern light behind a glowing title. */
  honeyGlow: 'rgba(246, 185, 74, 0.55)',
  /** The bright rim of a glass pane over the sky. */
  glassEdge: 'rgba(255, 246, 227, 0.4)',
  /** The violet light a glass pane gives off. */
  violetGlow: 'rgba(108, 92, 231, 0.45)',
  /** The shade a glass pane casts on the sky. */
  nightShadow: 'rgba(27, 23, 72, 0.4)',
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
