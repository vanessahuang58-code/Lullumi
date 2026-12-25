import { Image } from 'expo-image';
import { View, type StyleProp, type ViewStyle } from 'react-native';

/**
 * Shows one part of a sprite sheet: the sheet is laid at `from`'s negative,
 * inside a box that hides everything else. `tint` paints every visible pixel
 * one colour, keeping its see-through edges.
 */
export function Crop({
  source,
  sheet,
  from,
  at,
  size,
  tint,
  opacity,
  style,
}: {
  readonly source: number;
  /** The whole sheet's size, as drawn. */
  readonly sheet: readonly [number, number];
  /** The part's top-left corner in the sheet, as drawn. */
  readonly from: readonly [number, number];
  /** Where the part goes. */
  readonly at: readonly [number, number];
  readonly size: readonly [number, number];
  readonly tint?: string;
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
      <Image
        source={source}
        tintColor={tint}
        contentFit="fill"
        accessible={false}
        style={{
          position: 'absolute',
          left: -from[0],
          top: -from[1],
          width: sheet[0],
          height: sheet[1],
        }}
      />
    </View>
  );
}
