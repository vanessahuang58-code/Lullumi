import { a11yState, Button } from '@reactive/silk-native';

import { tapSize } from '@/ui/tapSize';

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
      {...a11yState({ checked: !off })}
      style={tapSize.least}
      accessibilityLabel="Animal sounds"
      onPress={() => setSoundsOff(!off)}
    >
      {off ? '🔇 Sounds off' : '🔊 Sounds on'}
    </Button>
  );
}
