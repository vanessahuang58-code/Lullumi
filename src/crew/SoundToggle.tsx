import { Button } from '@reactive/silk-native';

import { setSoundsOff, useSoundsOff } from './sounds';

/** Turns the friends' tap sounds on or off. */
export function SoundToggle() {
  const off = useSoundsOff();
  return (
    <Button
      tone="neutral"
      variant="soft"
      size="sm"
      accessibilityRole="switch"
      accessibilityState={{ checked: !off }}
      accessibilityLabel="Animal sounds"
      onPress={() => setSoundsOff(!off)}
    >
      {off ? '🔇 Sounds off' : '🔊 Sounds on'}
    </Button>
  );
}
