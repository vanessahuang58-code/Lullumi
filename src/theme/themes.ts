import {
  createTheme,
  generatePairedPalette,
  type ColorScheme,
  type Theme,
} from '@reactive/silk-core';

import { brand, schemeSurfaces } from './palette';

/** Body text: Nunito, rounded and easy for early readers. */
export const sans = 'Nunito, ui-rounded, system-ui, sans-serif';
/** Display: Fredoka, the storybook headline face (fills Silk's `serif` slot). */
export const display = 'Fredoka, ui-rounded, system-ui, sans-serif';

const paired = generatePairedPalette(brand.violet, { grayChromaCap: 0.02 });

function lullumiTheme(colorScheme: ColorScheme): Theme {
  return createTheme({
    colorScheme,
    palette: paired[colorScheme],
    semantic: {
      color: schemeSurfaces[colorScheme],
      fontFamily: { sans, serif: display },
      radius: { sm: 8, md: 14, lg: 22 },
      typography: {
        body: { size: 17 },
        heading: { family: 'serif', weight: 600 },
        headingLg: { family: 'serif', size: 32, weight: 600 },
        headingXl: { family: 'serif', size: 48, lineHeight: 1.25, weight: 700 },
      },
    },
  });
}

export const themes: Readonly<Record<ColorScheme, Theme>> = {
  light: lullumiTheme('light'),
  dark: lullumiTheme('dark'),
};
