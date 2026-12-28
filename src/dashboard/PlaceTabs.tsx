import { Pressable, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { brand, playful } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { LightsUp } from '@/ui/LightsUp';
import { fluid } from '@/ui/wide';

import { dashboard, places } from './places';

/** Everything a child can go to, in one row: at the top on a laptop, at the bottom on a phone. */
export function PlaceTabs({ wide }: { readonly wide: boolean }) {
  return (
    <View
      role="navigation"
      aria-label="Where to go"
      style={[styles.row, wide ? styles.wideRow : styles.phoneRow]}
    >
      {places.map(({ href, icon, title, short }) => {
        const here = href === dashboard;
        return (
          <LightsUp key={href} light="white" style={!wide && styles.share}>
            <Link href={href} asChild>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={title}
                aria-current={here ? 'page' : undefined}
                // One plain style: a list of them gets lost on its way through the link.
                style={{
                  ...styles.tab,
                  ...(wide ? styles.wideTab : styles.phoneTab),
                  ...(here && styles.here),
                }}
              >
                <Image
                  source={icon}
                  style={wide ? styles.wideIcon : styles.phoneIcon}
                  accessible={false}
                  alt=""
                />
                <Text style={[styles.name, wide && styles.wideName]} numberOfLines={1}>
                  {wide ? title : short}
                </Text>
              </Pressable>
            </Link>
          </LightsUp>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    padding: 5,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundImage: brand.nightGlass,
    boxShadow: `0 0 22px ${brand.violetGlow}`,
  },
  wideRow: { borderRadius: 44, gap: 2 },
  phoneRow: { borderRadius: 26, width: '100%', maxWidth: 560, alignSelf: 'center' },
  share: { flexGrow: 1, flexBasis: 0 },
  tab: { alignItems: 'center', justifyContent: 'center', gap: 3, borderRadius: 999 },
  // Seven of them fit beside the bubble and the stars from the narrowest laptop up.
  wideTab: { height: 72, minWidth: fluid(76, 6.4, 92), paddingHorizontal: fluid(5, 0.8, 12) },
  phoneTab: { height: 58, borderRadius: 21 },
  here: {
    backgroundImage: brand.spark,
    boxShadow: `inset 0 0 0 1.5px ${brand.silverEdge}, 0 0 16px ${brand.silverGlow}`,
  },
  wideIcon: { width: 32, height: 32 },
  phoneIcon: { width: 26, height: 26 },
  name: { fontFamily: playful, fontSize: 12, lineHeight: 15, color: brand.moonlight },
  wideName: { fontSize: fluid(13.5, 1.1, 16), lineHeight: 20 },
});
