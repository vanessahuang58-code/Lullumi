import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { stickerArt } from '@/stickers/art';
import { brand, playful, reward, schemeSurfaces } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';
import { StarIcon } from '@/ui/StarIcon';

import { goalInfo, type GoalNow } from './goalInfo';
import type { GoalId } from './goals';
import { goalSound, goalWords } from './goalVoice';

/** A goal with its friend: what it asks, what it gives and how far along the child is. */
export function GoalCard({
  now,
  on,
  onPick,
  family = playful,
}: {
  readonly now: GoalNow;
  readonly on: boolean;
  readonly onPick: (goal: GoalId) => void;
  /** The letters it is written in. */
  readonly family?: string;
}) {
  const { goal, title, at, of, done, gives } = now;
  const { friend } = goalInfo[goal];
  const win = done
    ? gives === 'star'
      ? 'You won a star!'
      : 'You won a present!'
    : gives === 'star'
      ? 'Win a star'
      : 'Win a present';
  return (
    <View style={[goalPaper, styles.goal, on && styles.goalOn, done && styles.goalDone]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${win}. ${at} of ${of} done${on ? '. Your goal now' : ''}`}
        {...a11yState({ disabled: done })}
        disabled={done}
        onPress={() => onPick(goal)}
        style={styles.pick}
      >
        <Image
          source={stickerArt[friend][done ? 1 : 0]}
          style={styles.friend}
          contentFit="contain"
          accessible={false}
        />
        <View style={styles.words}>
          <Text style={[styles.name, { fontFamily: family }]}>{title}</Text>
          <View style={styles.win}>
            {gives === 'star' ? <StarIcon size={24} /> : <Text accessible={false}>🎁</Text>}
            <Text
              style={[
                styles.small,
                family !== playful && { fontFamily: family, fontSize: 18, lineHeight: 24 },
              ]}
            >
              {win}
            </Text>
          </View>
          {of <= 10 ? (
            <View style={styles.dots}>
              {Array.from({ length: of }, (_, i) => (
                <View key={i} style={[styles.dot, i < at && styles.dotOn]} />
              ))}
            </View>
          ) : (
            <View style={styles.bar}>
              <View style={[styles.barFill, { width: `${(at / of) * 100}%` }]} />
            </View>
          )}
        </View>
      </Pressable>
      <View>
        <ReadToMe
          size="small"
          text={goalWords(now)}
          sound={goalSound(now)}
          label={`Read this goal out loud: ${title}`}
        />
      </View>
    </View>
  );
}

/** A white card. Its soft light keeps it in front of a painting. */
export const goalPaper = {
  borderRadius: 26,
  borderWidth: 4,
  borderColor: reward.light,
  backgroundColor: reward.light,
  boxShadow: reward.cardGlow,
} as const;

const styles = StyleSheet.create({
  words: { flex: 1, gap: 4, paddingVertical: 10 },
  name: {
    fontFamily: playful,
    fontSize: 19,
    lineHeight: 23,
    color: schemeSurfaces.light.textPrimary,
  },
  small: { fontSize: 15, lineHeight: 20, color: schemeSurfaces.light.textPrimary, flexShrink: 1 },
  // Clipped, or an iPhone shows square corners behind the round ones.
  goal: { flexDirection: 'row', alignItems: 'center', paddingRight: 12, overflow: 'hidden' },
  goalOn: {
    borderColor: reward.picked,
    boxShadow: reward.pickedGlow,
  },
  goalDone: {
    backgroundColor: reward.wonPaper,
    borderColor: reward.star,
    boxShadow: `0 0 12px 3px ${reward.wonGlow}, 0 0 32px 8px ${brand.starGlow}`,
  },
  pick: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingRight: 8,
    borderRadius: 22,
  },
  friend: { width: 104, height: 104 },
  win: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dots: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginTop: 3 },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2.5,
    borderStyle: 'dashed',
    borderColor: reward.slot,
  },
  dotOn: { borderStyle: 'solid', borderColor: reward.star, backgroundColor: reward.star },
  bar: {
    height: 14,
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: reward.track,
    marginTop: 3,
  },
  barFill: { height: '100%', borderRadius: 7, backgroundColor: reward.star },
});
