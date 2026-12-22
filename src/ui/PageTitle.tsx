import { Button, Heading, Inline } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

/** A page's title, with the way back home beside it. */
export function PageTitle({ children }: { readonly children: string }) {
  return (
    <Inline gap="2" align="center" wrap="nowrap">
      <Link href="/" asChild>
        <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
          ←
        </Button>
      </Link>
      <Heading level="1" size="lg" style={styles.shrink}>
        {children}
      </Heading>
    </Inline>
  );
}

const styles = StyleSheet.create({ shrink: { flexShrink: 1 } });
