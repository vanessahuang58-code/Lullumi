import { Button, Inline } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { playful } from '@/theme/palette';

import { buttonGlow } from './buttonGlow';
import { GlowHeading } from './GlowHeading';

/** A page's title, with the way back beside it: home, unless `back` says otherwise. */
export function PageTitle({
  children,
  back = '/',
  backLabel = 'Back home',
  replace,
  dim = false,
  cute = false,
}: {
  readonly children: string;
  readonly back?: Href;
  readonly backLabel?: string;
  /** Leaves this page out of the browser's history. */
  readonly replace?: boolean;
  /** For bedtime books, where nothing glows brightly. */
  readonly dim?: boolean;
  /** In the round, playful letters of the pages for children. */
  readonly cute?: boolean;
}) {
  return (
    <Inline gap="2" align="center" wrap="nowrap">
      <Link href={back} replace={replace} asChild>
        <Button
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel={backLabel}
          style={dim ? buttonGlow.dim : buttonGlow.bright}
        >
          ←
        </Button>
      </Link>
      <GlowHeading level="1" size="lg" style={[styles.shrink, cute && styles.cute]}>
        {children}
      </GlowHeading>
    </Inline>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  cute: { fontFamily: playful },
});
