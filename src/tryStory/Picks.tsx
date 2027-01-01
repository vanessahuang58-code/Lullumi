import { a11yState, Pressable, Stack, Text } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { brand } from '@/theme/palette';

/** How wide a face to pick is. */
export const faceSize = 68;

/** How wide a child to pick an outfit by is. */
export const outfitSize = 104;

/** A row of looks to pick one from, under its name. */
export function Choice({
  label,
  children,
}: {
  readonly label: string;
  readonly children: ReactNode;
}) {
  return (
    <Stack gap="2">
      <Text role="label">{label}</Text>
      <View style={pickStyles.choices} accessibilityRole="radiogroup" accessibilityLabel={label}>
        {children}
      </View>
    </Stack>
  );
}

/** One look to pick: a face, or a dot of color. */
export function Pick({
  label,
  picked,
  onPick,
  style,
  children,
}: {
  readonly label: string;
  readonly picked: boolean;
  readonly onPick: () => void;
  readonly style: StyleProp<ViewStyle>;
  readonly children?: ReactNode;
}) {
  return (
    <Pressable
      style={[style, picked && pickStyles.picked]}
      onPress={onPick}
      accessibilityRole="radio"
      accessibilityLabel={label}
      {...a11yState({ checked: picked })}
    >
      {children}
    </Pressable>
  );
}

const framed = {
  borderRadius: 18,
  borderWidth: 3,
  borderColor: 'transparent',
  overflow: 'hidden',
} as const;

export const pickStyles = StyleSheet.create({
  // Room for four faces in a row, on a phone too.
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, maxWidth: 350 },
  face: { width: faceSize + 6, height: faceSize + 6, ...framed },
  outfit: { width: outfitSize + 6, height: outfitSize + 6, ...framed },
  picked: {
    borderColor: brand.silverEdge,
    boxShadow: `0 0 0 3px ${brand.violet}, 0 0 18px ${brand.silverGlow}`,
  },
  dot: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
});
