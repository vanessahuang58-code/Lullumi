import { Image } from 'expo-image';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { TintedPart, type SheetPart } from './TintedPart';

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
}: SheetPart & {
  /** Where the part goes. */
  readonly at: readonly [number, number];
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
      {tint === undefined ? (
        <Image
          source={source}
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
      ) : (
        <TintedPart source={source} sheet={sheet} from={from} size={size} tint={tint} />
      )}
    </View>
  );
}
