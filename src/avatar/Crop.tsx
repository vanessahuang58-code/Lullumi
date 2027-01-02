import { View, type StyleProp, type ViewStyle } from 'react-native';

import { SheetPart, type SheetPartProps } from './SheetPart';

/** Shows one part of a sprite sheet in a box of its size, which hides everything else. */
export function Crop({
  source,
  sheet,
  from,
  at,
  size,
  tint,
  opacity,
  style,
}: SheetPartProps & {
  /** Where the part goes. */
  readonly at: readonly [number, number];
  readonly opacity?: number;
  readonly style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: at[0],
          top: at[1],
          width: size[0],
          height: size[1],
          overflow: 'hidden',
          opacity,
        },
        style,
      ]}
    >
      <SheetPart source={source} sheet={sheet} from={from} size={size} tint={tint} />
    </View>
  );
}
