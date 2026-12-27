import { Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Platform, StyleSheet } from 'react-native';

import { InfoTip } from '@/ui/InfoTip';

const why =
  'Your child’s character, stars and books are saved on this device only, and a browser can clear them when Lullumi isn’t opened for a while. From the home screen they are safer. Do it early: Lullumi on the home screen starts fresh, without what was saved in the browser.';

const steps = [
  ['iPhone or iPad', 'In Safari, tap Share, then “Add to Home Screen”.'],
  ['Android', 'In Chrome, tap ⋮, then “Add to Home screen”.'],
] as const;

/** Shows a grown-up how to keep Lullumi, and what is saved in it, on the home screen. Website only. */
export function HomeScreenTip() {
  if (Platform.OS !== 'web') return null;
  return (
    <Card padding="4" radius="lg">
      <Stack gap="3">
        <Inline gap="2" align="center" wrap="nowrap">
          <Heading level="2" size="sm" style={styles.shrink}>
            📱 Keep Lullumi on your home screen
          </Heading>
          <InfoTip label="Why the home screen">{why}</InfoTip>
        </Inline>
        {steps.map(([device, how]) => (
          <Stack key={device} gap="1">
            <Text role="label">{device}</Text>
            <Text role="bodySm">{how}</Text>
          </Stack>
        ))}
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({ shrink: { flexShrink: 1 } });
