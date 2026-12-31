import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { brand, finder, playful, reward } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Livens } from '@/ui/Livens';
import { fluid } from '@/ui/wide';

import type { Answer } from './questions';

const round = 26;

/** One answer: a picture that fills the card, with its word at the bottom. */
export function AnswerCard({
  answer: { value, label, picture, at },
  picked,
  onPick,
}: {
  readonly answer: Answer;
  readonly picked: boolean;
  readonly onPick: () => void;
}) {
  return (
    <Livens round={round} grow={1.02} style={styles.place}>
      <Pressable
        accessibilityRole="radio"
        accessibilityLabel={label}
        {...a11yState({ checked: picked })}
        onPress={onPick}
        style={[styles.card, picked && styles.picked]}
      >
        {picture ? (
          <Image
            source={picture}
            contentFit="cover"
            contentPosition={at}
            style={StyleSheet.absoluteFill}
            accessible={false}
          />
        ) : (
          <ClosedBook long={value === 'long'} />
        )}
        <View style={[styles.words, picture !== undefined && styles.shade]}>
          <Text style={styles.label}>{label}</Text>
        </View>
        {picked ? (
          <View style={styles.tick}>
            <Text style={styles.tickInk} accessible={false}>
              ✓
            </Text>
          </View>
        ) : null}
      </Pressable>
    </Livens>
  );
}

/** A closed book lying down: how thick it is shows how long it takes. */
function ClosedBook({ long }: { readonly long: boolean }) {
  const color = { backgroundColor: long ? finder.long : finder.short };
  const sheets = long ? 11 : 2;
  return (
    <View style={styles.table}>
      <View style={styles.book}>
        <View style={[styles.cover, color]} />
        <View style={styles.pages}>
          {Array.from({ length: sheets }, (_, sheet) => (
            <View key={sheet} style={styles.sheet} />
          ))}
        </View>
        <View style={[styles.cover, color]} />
        <View style={[styles.spine, color]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  place: { flexGrow: 1, flexBasis: 0 },
  card: {
    flex: 1,
    borderRadius: round,
    borderWidth: 4,
    borderColor: reward.light,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundImage: finder.lengths,
    boxShadow: `0 6px 18px ${brand.nightShadow}`,
  },
  picked: { borderColor: reward.star, boxShadow: finder.pickedGlow },
  words: { paddingTop: 18, paddingBottom: 6, paddingHorizontal: 8 },
  shade: { backgroundImage: finder.shade },
  label: {
    fontFamily: playful,
    fontSize: fluid(26, 2.4, 38),
    lineHeight: fluid(34, 3, 48),
    fontWeight: 700,
    textAlign: 'center',
    color: brand.moonlight,
  },
  tick: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: reward.star,
  },
  tickInk: { fontSize: 24, lineHeight: 30, fontWeight: 700, color: brand.night },
  table: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 12 },
  book: { width: '78%', maxWidth: 280 },
  cover: { height: 13, borderRadius: 7 },
  pages: {
    marginLeft: 20,
    marginRight: 7,
    paddingVertical: 3,
    gap: 6,
    backgroundColor: finder.pages,
  },
  sheet: { height: 2, backgroundColor: finder.pageLine },
  spine: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 26, borderRadius: 12 },
});
