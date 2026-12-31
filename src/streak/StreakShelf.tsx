import { useCache, useController, useFetch } from '@data-client/react';
import { Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import gift from '@/assets/streak/gift.png';
import leaping from '@/assets/brand/world/lumi.webp';
import night from '@/assets/brand/sky/night.webp';
import { useSignedIn } from '@/account/useSignedIn';
import { today, useToday } from '@/family/days';
import { useTimeOfDay } from '@/modes/useMode';
import { stickerArt, type StickerFriend } from '@/stickers/art';
import { getStickers, nextFriend, winSticker } from '@/stickers/stickers';
import { getDailyLimit } from '@/storyMaker/dailyLimit';
import { storybook } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkButton, SparkLink } from '@/ui/SparkLink';

import { StarSky } from './StarSky';
import {
  getStreak,
  isLit,
  lightStar,
  noticeOpen,
  openPresent,
  pretendDaysPass,
  shining,
  starsInSky,
  stickerStar,
  type Present,
  type StreakValues,
} from './streak';
import { streakOn } from './streakOn';

/** The child's reading stars and the presents they bring, on a signed-in family's home page. */
export function StreakShelf() {
  // Not known in the build, so nothing there asks what day it is.
  return useSignedIn() && streakOn ? <Shelf /> : null;
}

function Shelf() {
  useFetch(getStreak);
  useFetch(getStickers);
  const streak = useCache(getStreak);
  const stickers = useCache(getStickers)?.stickers;
  useFetch(getDailyLimit);
  const limit = useCache(getDailyLimit);
  if (!streak || !stickers || !limit) return null;
  // A grown-up's own daily pick leaves no room for the extra story.
  const extra = streak.extra && limit.perDay === null;
  return <ReadingStars streak={streak} next={nextFriend(stickers)} extra={extra} />;
}

/** What the shelf says, by what the child has. */
function saying(
  streak: StreakValues,
  {
    on,
    present,
    asleep,
    extra,
  }: { on: string; present: Present | undefined; asleep: boolean; extra: boolean },
): { readonly title: string; readonly line: string } {
  if (present === 'welcome')
    return { title: 'I’m so happy to see you!', line: 'I saved a present for you.' };
  const lit = shining(streak, on);
  if (present === 'star')
    return { title: `You lit ${stickerStar} stars!`, line: 'You earned a gift.' };
  if (lit === starsInSky)
    return {
      title: `All ${starsInSky} stars are shining!`,
      line: asleep
        ? 'Your big gift will be here in the morning.'
        : `You won a big gift${extra ? ' and an extra new story' : ''}.`,
    };
  const more = (lit < stickerStar ? stickerStar : starsInSky) - lit;
  const days = more === 1 ? '1 more day' : `${more} more days`;
  if (asleep && streak.waiting.length > 0)
    return { title: 'My reading stars', line: 'A present waits for you in the morning.' };
  return {
    title: 'My reading stars',
    line: isLit(streak, on)
      ? `You lit a star today! Read ${days} in a row for your next gift.`
      : `Finish a story to light today’s star. ${days} in a row to your next gift.`,
  };
}

function ReadingStars({
  streak,
  next,
  extra,
}: {
  readonly streak: StreakValues;
  /** The friend on the next sticker. */
  readonly next: StickerFriend;
  /** Whether an extra new story can be made. */
  readonly extra: boolean;
}) {
  const ctrl = useController();
  const on = useToday();
  // Presents are opened by day, so nights stay calm.
  const asleep = useTimeOfDay().mode === 'night';
  const [won, setWon] = useState<StickerFriend>();
  const present = asleep || won ? undefined : streak.waiting[0];
  const lit = shining(streak, on);
  const { title, line } = won
    ? { title: 'A new sticker!', line: 'It is waiting on your sticker page.' }
    : saying(streak, { on, present, asleep, extra });

  function open() {
    setWon(next);
    void ctrl.fetch(winSticker, next);
    void ctrl.fetch(openPresent);
  }

  return (
    <View style={styles.card} testID="reading-stars">
      <Image source={night} style={StyleSheet.absoluteFill} contentFit="cover" />
      <Stack gap="3" align="center">
        <Inline gap="3" align="center" justify="center" wrap="nowrap">
          <Heading level="2" size="md" style={[styles.words, styles.shrink]}>
            {title}
          </Heading>
          <ReadToMe
            size="small"
            // A pause between the two, also after a title with no mark of its own.
            text={`${/[.!?]$/.test(title) ? title : `${title}.`} ${line}`}
            label="Read this out loud"
          />
        </Inline>
        <Text role="body" style={styles.words}>
          {line}
        </Text>
        {won ? (
          <Image source={stickerArt[won][0]} style={styles.sticker} contentFit="contain" />
        ) : present === 'welcome' ? (
          <View style={styles.welcome}>
            <Image source={gift} style={styles.present} contentFit="contain" />
            <Image source={leaping} style={styles.leaping} contentFit="contain" />
          </View>
        ) : (
          <StarSky lit={lit} unopened={lit === starsInSky || streak.waiting.includes('star')} />
        )}
        <Inline gap="3" justify="center" wrap="wrap">
          {won ? (
            <>
              <SparkLink href="/stickers">See my sticker</SparkLink>
              {streak.waiting.length > 0 ? (
                <SparkButton soft onPress={() => setWon(undefined)}>
                  Open another present
                </SparkButton>
              ) : null}
            </>
          ) : present ? (
            <SparkButton onPress={open}>
              {present === 'welcome' ? 'Open my present' : 'Open my gift'}
            </SparkButton>
          ) : extra ? (
            <SparkLink href="/make">Make my extra story</SparkLink>
          ) : (
            <SparkLink href="/library">Read a story</SparkLink>
          )}
        </Inline>
        {process.env.EXPO_PUBLIC_PREVIEW ? <PretendDays onPass={() => setWon(undefined)} /> : null}
      </Stack>
    </View>
  );
}

/** Only on the test site: trying the stars without waiting days for them. */
function PretendDays({ onPass }: { readonly onPass: () => void }) {
  const ctrl = useController();
  const read = async (days: number) => {
    onPass();
    await ctrl.fetch(pretendDaysPass, { days });
    await ctrl.fetch(lightStar, { on: today() });
  };
  const away = async () => {
    onPass();
    await ctrl.fetch(pretendDaysPass, { days: 7 });
    await ctrl.fetch(noticeOpen, { on: today() });
  };
  return (
    <Stack gap="2" align="center">
      <Text role="label" style={styles.words}>
        Test site only
      </Text>
      <Inline gap="2" justify="center" wrap="wrap">
        <SparkButton soft snug onPress={() => void read(1)}>
          Read the next day
        </SparkButton>
        <SparkButton soft snug onPress={() => void read(2)}>
          Miss a day, then read
        </SparkButton>
        <SparkButton soft snug onPress={() => void away()}>
          Come back after a week
        </SparkButton>
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    overflow: 'hidden',
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: storybook.sky,
  },
  words: { color: storybook.onGlass, textAlign: 'center' },
  shrink: { flexShrink: 1 },
  sticker: { width: 180, height: 180 },
  welcome: { width: '100%', maxWidth: 400, aspectRatio: 1.3 },
  present: { position: 'absolute', left: '6%', bottom: 0, width: '42%', height: '62%' },
  leaping: { position: 'absolute', right: 0, top: 0, width: '70%', height: '64%' },
});
