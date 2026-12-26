import { Image } from '@/ui/Image';
import { StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';

import { frameCorner, frameCornerFit } from './art';

/** The gold frame's size for a stage: its corners, how far in its line runs, and how round it is. */
export function frameFor(w: number, h: number) {
  const corner = Math.max(104, Math.min(250, Math.min(w, h) * 0.44));
  return {
    corner,
    inset: corner * frameCornerFit.inset,
    radius: corner * frameCornerFit.radius,
  };
}

/**
 * Gold vines around the stage. They are thick in the corners and fade along
 * the edges to a thin line of light, so the frame grows out of the galaxy.
 */
export function Frame({ w, h }: { readonly w: number; readonly h: number }) {
  const { corner, inset, radius } = frameFor(w, h);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[styles.line, { inset, borderRadius: radius }]} />
      {([1, -1] as const).flatMap((down) =>
        ([1, -1] as const).map((across) => (
          <Image
            key={`${down} ${across}`}
            source={frameCorner}
            contentFit="fill"
            accessible={false}
            style={{
              position: 'absolute',
              width: corner,
              height: corner,
              [across > 0 ? 'left' : 'right']: 0,
              [down > 0 ? 'top' : 'bottom']: 0,
              transform: [{ scaleX: across }, { scaleY: down }],
            }}
          />
        )),
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  line: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: storybook.frameLine,
    boxShadow: `0 0 12px ${storybook.frameGlow}, inset 0 0 18px ${storybook.frameGlow}`,
  },
});
