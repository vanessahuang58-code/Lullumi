import { Image } from '@/ui/Image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { paintedPets } from './art';

/** A painted companion standing still, `size` tall: its body with its head on top. */
export function PaintedFriend({
  pet,
  label,
  size,
  style,
}: {
  readonly pet: keyof typeof paintedPets;
  readonly label: string;
  readonly size: number;
  readonly style?: StyleProp<ViewStyle>;
}) {
  const art = paintedPets[pet];
  return (
    <View
      style={[{ width: (art.w * size) / art.h, height: size }, style]}
      accessibilityRole="image"
      accessibilityLabel={label}
    >
      <Image source={art.body} style={StyleSheet.absoluteFill} accessible={false} />
      <Image source={art.head} style={StyleSheet.absoluteFill} accessible={false} />
    </View>
  );
}
