import { cssVariableTheme } from './cssVars';
import { themes } from './themes';

/** The web's single theme and the CSS that switches it with the reader's scheme. */
export const webTheme = cssVariableTheme(themes.light, themes.dark, 'lullumi');
