import { StyleSheet, View } from 'react-native';

/** A look's key colors, side by side. */
export function Swatches({
  palette,
  style,
}: {
  readonly palette: readonly string[];
  readonly style?: object;
}) {
  return (
    <View style={[styles.swatches, style]}>
      {palette.map((color) => (
        <View key={color} style={[styles.swatch, { backgroundColor: color }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  swatches: { flexDirection: 'row', overflow: 'hidden' },
  swatch: { flex: 1 },
});
