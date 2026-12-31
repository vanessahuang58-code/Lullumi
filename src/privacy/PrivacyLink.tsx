import { Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

/**
 * The way to the full privacy policy, for beside each place a grown-up agrees to
 * something or tells us about their child, as kids'-privacy law (COPPA) asks. On
 * the web it opens in a new tab, so nothing they typed or ticked is lost. A
 * `Button` inside the link would drop `target` and leave the page.
 */
export function PrivacyLink() {
  return (
    <Link href="/privacy" target="_blank" style={styles.link}>
      <Text role="body" tone="accent" style={styles.words}>
        Read our full privacy policy
      </Text>
    </Link>
  );
}

const styles = StyleSheet.create({
  // Tall enough for a thumb.
  link: { alignSelf: 'flex-start', paddingVertical: 10 },
  words: { textDecorationLine: 'underline' },
});
