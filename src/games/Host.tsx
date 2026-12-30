import { Text, useReducedMotion, useTheme } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { ReadToMe } from '@/ui/ReadToMe';

import type { GameHost } from './games';

/**
 * The Lullumi friend who hosts a game, with a speech bubble: what to do, a
 * cheer after a right answer (with a happy hop), or a gentle hint after a miss.
 * A big speaker button reads the bubble aloud, for children who can't read yet.
 */
export function Host({
  host,
  says,
  happy = false,
}: {
  readonly host: GameHost;
  readonly says: string;
  /** Hops for joy, once each time it turns on or `says` changes. */
  readonly happy?: boolean;
}) {
  const reduced = useReducedMotion();
  const { semantic } = useTheme().theme;
  const accent = semantic.color.tones.accent;
  return (
    <View style={styles.row}>
      <Animated.View
        // A new line restarts the hop.
        key={happy ? says : 'still'}
        style={[styles.friend, happy && !reduced && motion.hop]}
      >
        <Image
          source={host.picture}
          contentFit="contain"
          accessible={false}
          alt=""
          style={styles.picture}
        />
      </Animated.View>
      <View
        style={[
          styles.bubble,
          { borderColor: accent.border, backgroundColor: semantic.color.surface },
        ]}
      >
        <View style={styles.words}>
          <Text role="label" tone="secondary">
            {host.name}
          </Text>
          <Text role="headingSm" accessibilityLiveRegion="polite">
            {says}
          </Text>
        </View>
        <ReadToMe text={says} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 12, alignSelf: 'stretch' },
  friend: { width: 88, height: 104 },
  picture: { width: '100%', height: '100%' },
  // Room for whole words, or the button goes under them, on the smallest phones.
  words: { flexGrow: 1, flexShrink: 1, flexBasis: 130, gap: 2 },
  bubble: {
    flex: 1,
    flexShrink: 1,
    borderWidth: 1.5,
    borderRadius: 22,
    borderBottomLeftRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    boxShadow: '0 0 10px 1px rgba(255, 255, 255, 0.5)',
  },
});

const motion = css.create({
  hop: {
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 0 }, { scale: 1 }] },
      '30%': { transform: [{ translateY: -18 }, { scale: 1.06 }] },
      '55%': { transform: [{ translateY: 0 }, { scale: 0.97 }] },
      '75%': { transform: [{ translateY: -6 }, { scale: 1.02 }] },
      '100%': { transform: [{ translateY: 0 }, { scale: 1 }] },
    }),
    animationDuration: '0.8s',
    animationTimingFunction: 'ease-out',
  },
});
