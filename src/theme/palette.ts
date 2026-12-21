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

/** Body text: Nunito, rounded and easy for early readers. */
export const sans = 'Nunito, ui-rounded, system-ui, sans-serif';
/** Display: Fredoka, the storybook headline face (fills Silk's `serif` slot). */
export const display = 'Fredoka, ui-rounded, system-ui, sans-serif';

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
