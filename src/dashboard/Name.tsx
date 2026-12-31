import { useController, useSuspense } from '@data-client/react';
import { Pressable, Text } from '@reactive/silk-native';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import type { Account } from '@/account/session';
import type { TimeOfDay } from '@/modes/time';
import { getReaderSettings, saveReaderSettings } from '@/reader/settings';
import { playful } from '@/theme/palette';
import { Livens } from '@/ui/Livens';
import { Puffy } from '@/ui/Puffy';
import { useWide } from '@/ui/wide';

import { clay, lettering } from './FloatingPlace';
import { nameColors, nextNameColor } from './nameColors';

/**
 * Whose planet it is: the child's first name, or until setup has one the email
 * up to the @. Each tap turns it the next color (Vanessa, 12-31).
 */
export function Name({ account, time }: { readonly account: Account; readonly time: TimeOfDay }) {
  const wide = useWide();
  const { width } = useWindowDimensions();
  const ctrl = useController();
  const settings = useSuspense(getReaderSettings);
  const name = settings.name.split(/\s/)[0] || account.email.split('@')[0]!;
  const { [time]: color, glow } = nameColors[settings.nameColor];
  // A long name gets smaller letters, so all of it fits beside the star count.
  const size = Math.min(wide ? 58 : 34, (width - 150) / (name.length * 0.6));
  return (
    <View accessibilityRole="header" aria-level={1} style={styles.place}>
      <Livens round={20} light={glow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={name}
          accessibilityHint="Changes the color of your name"
          onPress={() =>
            void ctrl.fetch(saveReaderSettings, { nameColor: nextNameColor(settings.nameColor) })
          }
          style={styles.button}
        >
          <Puffy look={clay(time, size, color, glow)}>
            <Text
              numberOfLines={1}
              style={[
                styles.name,
                { fontSize: size, lineHeight: size * 1.2 },
                lettering(time, size, glow),
              ]}
            >
              {name}
            </Text>
          </Puffy>
        </Pressable>
      </Livens>
    </View>
  );
}

const styles = StyleSheet.create({
  place: { flexShrink: 1 },
  button: { minHeight: 44, justifyContent: 'center' },
  name: { flexShrink: 1, fontFamily: playful, fontWeight: 700 },
});
