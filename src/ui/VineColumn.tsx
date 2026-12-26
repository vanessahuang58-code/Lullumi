import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import stem from '@/assets/brand/vine/stem.png';
import tip from '@/assets/brand/vine/tip.png';

/** The size the art shows at (scripts/vine-column.mjs draws it three times as large). */
const width = 52;
const stemHeight = 360;
const tipHeight = 110;

/**
 * A soft green vine climbing one side of its parent, from foot to top, mostly
 * outside. As many stretches as fit stack up, each pulled taller or shorter so
 * they meet the ends: by up to half when there is only one, less with more. A
 * short parent gets none. It only decorates: taps go through, and screen
 * readers skip it.
 */
export function VineColumn({ side }: { readonly side: 'left' | 'right' }) {
  // Known once laid out; the vine comes in then.
  const [height, setHeight] = useState(0);
  const between = height - 2 * tipHeight;
  const stretches = Math.round(between / stemHeight);
  return (
    <View
      style={[styles.column, side === 'left' ? styles.left : styles.right]}
      onLayout={(event) => setHeight(event.nativeEvent.layout.height)}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      testID="vine-column"
    >
      {stretches > 0 ? (
        <>
          <Image source={tip} accessible={false} alt="" style={styles.tip} />
          {Array.from({ length: stretches }, (_, i) => (
            <Image
              key={i}
              source={stem}
              contentFit="fill"
              accessible={false}
              alt=""
              style={styles.stem}
            />
          ))}
          <Image source={tip} accessible={false} alt="" style={[styles.tip, styles.foot]} />
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  column: { position: 'absolute', top: 14, bottom: 14, width },
  left: { left: -width / 2 - 4 },
  right: { right: -width / 2 - 4, transform: [{ scaleX: -1 }] },
  tip: { height: tipHeight },
  foot: { transform: [{ rotate: '180deg' }] },
  stem: { flex: 1 },
});
