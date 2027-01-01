import { Inline } from '@reactive/silk-native';
import type { Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { playful } from '@/theme/palette';

import { BackButton } from './BackButton';
import { buttonGlow } from './buttonGlow';
import { GlowHeading } from './GlowHeading';

/** A page's title, with the arrow back to the last page beside it. */
export function PageTitle({
  children,
  back,
  onBack,
  backLabel,
  dim = false,
  cute = false,
}: {
  readonly children: string;
  /** Where the arrow goes when this page was opened directly: home, unless given. */
  readonly back?: Href | undefined;
  /** Goes to the screen before this one, when both are on the same page. */
  readonly onBack?: (() => void) | undefined;
  /** What screen readers say for the arrow. */
  readonly backLabel?: string | undefined;
  /** For bedtime books, where nothing glows brightly. */
  readonly dim?: boolean;
  /** In the round, playful letters of the pages for children. */
  readonly cute?: boolean;
}) {
  return (
    <Inline gap="2" align="center" wrap="nowrap">
      <BackButton
        fallback={back}
        onBack={onBack}
        label={backLabel}
        style={dim ? buttonGlow.dim : buttonGlow.bright}
      />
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
