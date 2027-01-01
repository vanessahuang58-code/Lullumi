import { Heading, Stack, Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { StyleSheet, View } from 'react-native';

import companion from '@/assets/account/companion.webp';
import hairstyles from '@/assets/account/hairstyles.webp';
import saved from '@/assets/account/saved.webp';
import stories from '@/assets/brand/home/welcome/open-a-book.webp';
import { storiesPerDay, welcomeDays } from '@/storyMaker/plan';

/** The full character builder has more than this many for each child, girl or boy. */
export const hairstylesWithAccount = 20;

const perks = [
  {
    picture: hairstyles,
    title: 'The full character builder',
    text: `More than ${hairstylesWithAccount} hairstyles for your child, plus outfits, hats, scarves, glasses and more.`,
  },
  {
    picture: saved,
    title: 'An avatar that’s saved',
    text: 'Make your child’s character once. It’s there next time, every detail.',
  },
  {
    picture: companion,
    title: 'A companion to dress up',
    text: 'Choose one of ten friends, like Lumi the fox, and pick their look.',
  },
  {
    picture: stories,
    title: 'More stories of your own',
    text: `Turn new ideas into new stories: ${storiesPerDay.welcome} a day for your first ${welcomeDays} days, then ${storiesPerDay.free} a day.`,
  },
] as const;

/** What a free account adds: the same promises wherever a family is asked to sign up. */
export function AccountPerks() {
  return (
    <Stack gap="3">
      {perks.map(({ picture, title, text }) => (
        <View key={title} style={styles.perk}>
          <Image source={picture} style={styles.picture} contentFit="cover" accessible={false} />
          <View style={styles.words}>
            <Heading level="3" size="sm">
              {title}
            </Heading>
            <Text role="bodySm">{text}</Text>
          </View>
        </View>
      ))}
    </Stack>
  );
}

const styles = StyleSheet.create({
  perk: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  picture: { width: 56, height: 56, borderRadius: 14 },
  words: { flex: 1 },
});
