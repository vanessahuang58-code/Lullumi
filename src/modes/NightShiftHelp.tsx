import { Button, Dialog, Inline, Stack, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { nightShiftSteps } from './nightShift';

/**
 * Asks the grown-up, once, to turn on the device's Night Shift as well, and
 * shows how in two steps. Apple lets no app switch it on itself.
 */
export function NightShiftHelp({
  device,
  onClose,
  onNeverAsk,
}: {
  readonly device: 'phone' | 'mac';
  readonly onClose: () => void;
  readonly onNeverAsk: () => void;
}) {
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Content placement="bottom">
        <Stack gap="4">
          <Dialog.Title size="lg">Turn on Night Shift too?</Dialog.Title>
          <Text role="body" tone="secondary">
            Night mode is already dimmer and calmer. Night Shift warms the whole screen too. Only
            you can switch it on:
          </Text>
          {nightShiftSteps[device].map((step, index) => (
            <Inline key={step.icon} gap="3" align="center" wrap="nowrap">
              <Text role="headingLg" accessible={false}>
                {step.icon}
              </Text>
              <Text role="body" style={styles.shrink}>
                {`${index + 1}. ${step.text}`}
              </Text>
            </Inline>
          ))}
          <Button tone="accent" size="lg" onPress={onClose}>
            Done
          </Button>
          <Inline gap="3" justify="center" wrap="wrap">
            <Button tone="neutral" variant="ghost" onPress={onClose}>
              Not tonight
            </Button>
            <Button tone="neutral" variant="ghost" onPress={onNeverAsk}>
              Don’t ask again
            </Button>
          </Inline>
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

const styles = StyleSheet.create({ shrink: { flexShrink: 1 } });
