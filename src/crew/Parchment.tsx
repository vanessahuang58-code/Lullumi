import { Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

/** The poster's parchment: cream paper, a brown ink edge, plum lettering. */
const parchment = { paper: '#f6e4bd', edge: '#8a5f36', ink: '#3b2160' } as const;

/** The big parchment ribbon over the crew, with a gold star at each end. */
export function Ribbon({ children }: { readonly children: string }) {
  return (
    <View style={styles.ribbon}>
      <Text role="label" style={styles.ribbonStar} accessible={false}>
        ★
      </Text>
      <Text role="label" accessibilityRole="header" style={styles.ribbonText}>
        {children}
      </Text>
      <Text role="label" style={styles.ribbonStar} accessible={false}>
        ★
      </Text>
    </View>
  );
}

/** A small parchment name plate under a friend. */
export function NamePlate({
  children,
  big = false,
}: {
  readonly children: string;
  readonly big?: boolean;
}) {
  return (
    <View style={[styles.plate, big && styles.plateBig]}>
      <Text role="label" numberOfLines={2} style={[styles.plateText, big && styles.plateTextBig]}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ribbon: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: parchment.paper,
    borderWidth: 2,
    borderColor: parchment.edge,
    boxShadow: '0 4px 0 rgba(43, 31, 63, 0.35)',
    maxWidth: '100%',
  },
  ribbonText: {
    color: parchment.ink,
    fontSize: 19,
    lineHeight: 25,
    textAlign: 'center',
    flexShrink: 1,
  },
  ribbonStar: { color: '#e9a93c', fontSize: 18, lineHeight: 24 },
  plate: {
    alignSelf: 'center',
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: parchment.paper,
    borderWidth: 1.5,
    borderColor: parchment.edge,
    maxWidth: '100%',
  },
  plateBig: { marginTop: 6, paddingHorizontal: 18, paddingVertical: 5 },
  plateText: { color: parchment.ink, fontSize: 14, lineHeight: 18, textAlign: 'center' },
  plateTextBig: { fontSize: 20, lineHeight: 26 },
});
