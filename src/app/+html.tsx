import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

import { markNight } from '@/modes/nightAtOnce';
import { hidePlayedToday } from '@/opening/today';
import { cursorCss } from '@/theme/cursor';
import { holdCss, hoverGlowCss } from '@/theme/hoverGlow';
import { webTheme } from '@/theme/web';
import { startNightFriends } from '@/ui/NightFriend';

const base = process.env.EXPO_BASE_URL ?? '';

const faces = [
  ['"Macondo Swash Caps"', 400, 'MacondoSwashCaps_400Regular'],
  ['Fondamento', 400, 'Fondamento_400Regular'],
  ['Nunito', 400, 'Nunito_400Regular'],
  ['Nunito', 500, 'Nunito_500Medium'],
  ['Nunito', 600, 'Nunito_600SemiBold'],
  ['Nunito', 700, 'Nunito_700Bold'],
  ['Nunito', 800, 'Nunito_800ExtraBold'],
  ['Fredoka', 500, 'Fredoka_500Medium'],
  ['Fredoka', 600, 'Fredoka_600SemiBold'],
  ['Fredoka', 700, 'Fredoka_700Bold'],
] as const;

const fontCss = faces
  .map(
    ([family, weight, file]) =>
      `@font-face{font-family:${family};font-weight:${weight};font-display:swap;src:url(${base}/fonts/${file}.ttf) format('truetype');}`,
  )
  .join('');

const pageCss = `body{background-color:${webTheme.theme.semantic.color.surface};}`;

/** Starts public/sw.js, which opens the star game when there's no internet. Old browsers go without. */
const keepOfflineGame = `navigator.serviceWorker?.register('${base}/sw.js').catch(()=>{})`;

/**
 * The web page shell, rendered once at build time for every page. It must
 * render Expo's head and body nodes (the app's scripts and styles).
 */
export default function Root({ children }: PropsWithChildren) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  return (
    <html lang="en" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>Lullumi</title>
        <meta
          name="description"
          content="Personalized, animated storybook adventures where your child is the hero."
        />
        <link
          rel="preload"
          href={`${base}/fonts/MacondoSwashCaps_400Regular.ttf`}
          as="font"
          crossOrigin=""
        />
        <ScrollViewStyleReset />
        <style
          dangerouslySetInnerHTML={{
            __html: webTheme.css + fontCss + pageCss + cursorCss(base) + hoverGlowCss + holdCss,
          }}
        />
        <style dangerouslySetInnerHTML={{ __html: hidePlayedToday.css }} />
        <script dangerouslySetInnerHTML={{ __html: hidePlayedToday.script }} />
        <script dangerouslySetInnerHTML={{ __html: keepOfflineGame }} />
        <script dangerouslySetInnerHTML={{ __html: `${markNight};${startNightFriends}` }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
