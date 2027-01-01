import { Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { playful, reward, schemeSurfaces } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';

import { stickerArt } from './art';

/** Lumi says hello at the top of a page and what to do there, out loud on a tap. */
export function LumiHello({ hello, line }: { readonly hello: string; readonly line: string }) {
  return (
    <View style={styles.hello}>
      <Image
        source={stickerArt.lumi[0]}
        style={styles.lumi}
        contentFit="contain"
        accessibilityLabel="Lumi the fox"
      />
      <View style={styles.bubble}>
        <ReadToMe size="small" text={`${hello} ${line}`} label="Read this out loud" />
        <View style={styles.words}>
          <Text style={styles.name}>{hello}</Text>
          <Text style={styles.small}>{line}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hello: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  lumi: { width: 108, height: 108, marginLeft: -10 },
  bubble: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    paddingLeft: 18,
    borderRadius: 24,
    backgroundColor: reward.light,
  },
  words: { flex: 1, gap: 4 },
  name: {
    fontFamily: playful,
    fontSize: 19,
    lineHeight: 23,
    color: schemeSurfaces.light.textPrimary,
  },
  small: { fontSize: 15, lineHeight: 20, color: schemeSurfaces.light.textPrimary, flexShrink: 1 },
});
