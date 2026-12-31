import { openedAtNight } from '@/modes/nightAtOnce';

import { cssVariableTheme } from './cssVars';
import { themes } from './themes';

/** The web's single theme, and the CSS that turns it dark for the reader's scheme or a page that opens at night. */
export const webTheme = cssVariableTheme(themes.light, themes.dark, 'lullumi', openedAtNight);
