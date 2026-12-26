import { Button, Inline } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { buttonGlow } from './buttonGlow';
import { GlowHeading } from './GlowHeading';

/** A page's title, with the way back home beside it. */
export function PageTitle({ children }: { readonly children: string }) {
  return (
    <Inline gap="2" align="center" wrap="nowrap">
      <Link href="/" asChild>
        <Button
          variant="ghost"
          tone="neutral"
          size="lg"
          accessibilityLabel="Back home"
          style={buttonGlow.bright}
        >
          ←
        </Button>
      </Link>
      <GlowHeading level="1" size="lg" style={styles.shrink}>
        {children}
      </GlowHeading>
    </Inline>
  );
}

const styles = StyleSheet.create({ shrink: { flexShrink: 1 } });
