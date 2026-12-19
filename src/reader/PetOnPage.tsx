import { useReducedMotion } from '@reactive/silk-native';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { stageSize } from '@/avatar/art';
import { Companion } from '@/avatar/Companion';

/** The part of the builder's stage where every companion stands. */
const corner = { top: 360, width: 200, height: 280 } as const;

/**
 * The child's own companion on a book page, breathing and nodding in a corner
 * of the painting, so one painted picture shows every child's friend.
 */
export function PetOnPage({
  companion,
  height,
  style,
}: {
  /** The friend's index in the builder's list. */
  readonly companion: number;
  readonly height: number;
  readonly style?: StyleProp<ViewStyle>;
}) {
  const still = useReducedMotion();
  const scale = height / corner.height;
  return (
    <View
      style={[
        { width: corner.width * scale, height, overflow: 'hidden', pointerEvents: 'none' },
        style,
      ]}
    >
      <View
        style={{
          position: 'absolute',
          left: 0,
          top: -corner.top * scale,
          width: stageSize.w,
          height: stageSize.h,
          transform: [{ scale }],
          transformOrigin: '0 0',
        }}
      >
        <Companion index={companion} still={still} trick={null} />
      </View>
    </View>
  );
}
