import {
  createTheme,
  generatePairedPalette,
  type ColorScheme,
  type Theme,
} from '@reactive/silk-core';

import { brand, schemeSurfaces } from './palette';

/** Body text: Nunito, rounded and easy for early readers. */
const sans = 'Nunito, ui-rounded, system-ui, sans-serif';
/**
 * Display: Macondo Swash Caps, rustic fairy-tale letters with a flourish on the
 * capitals (fills Silk's `serif` slot). It comes in one weight; on the web Fredoka
 * covers the few letters it lacks (Hawaiian names); phones use their own for those.
 */
const display = '"Macondo Swash Caps", Fredoka, ui-rounded, system-ui, sans-serif';

/** Round and bouncy, for the few words children look for first: the times of day and the main buttons. */
export const playful = 'Fredoka, ui-rounded, system-ui, sans-serif';

const paired = generatePairedPalette(brand.violet, { grayChromaCap: 0.02 });

function lullumiTheme(colorScheme: ColorScheme): Theme {
  return createTheme({
    colorScheme,
    palette: paired[colorScheme],
    semantic: {
      color: schemeSurfaces[colorScheme],
      fontFamily: { sans, serif: display },
      // Medium is half a large button's height or more, so buttons have round ends.
      radius: { sm: 10, md: 24, lg: 26 },
      typography: {
        body: { size: 17 },
        heading: { family: 'serif', size: 26, weight: 400 },
        headingLg: { family: 'serif', size: 42, lineHeight: 1.2, weight: 400 },
        headingXl: { family: 'serif', size: 48, lineHeight: 1.25, weight: 400 },
      },
    },
  });
}

export const themes: Readonly<Record<ColorScheme, Theme>> = {
  light: lullumiTheme('light'),
  dark: lullumiTheme('dark'),
};
