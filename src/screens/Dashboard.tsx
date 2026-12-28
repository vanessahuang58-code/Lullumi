import { useController, useSuspense } from '@data-client/react';
import { Pressable, SilkProvider, Text } from '@reactive/silk-native';
import { Link, Redirect, Stack as Screen } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import night from '@/assets/brand/sky/night.webp';
import { MyBubble } from '@/account/MyBubble';
import { accountsReady, getAccount, type Account } from '@/account/session';
import { Lumiverse } from '@/crew/CompanionsBox';
import { dashboard } from '@/dashboard/places';
import { PlaceTabs } from '@/dashboard/PlaceTabs';
import { useNextStory } from '@/dashboard/useNextStory';
import { checkGoals } from '@/goals/goals';
import { MusicButton, SettingsButton } from '@/modes/MusicButton';
import { PrizeShelf } from '@/prizes/PrizeShelf';
import { StickerMeter } from '@/stickers/StickerMeter';
import { useStars } from '@/stickers/useStars';
import { brand, playful, reward } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { Loaded } from '@/ui/Loaded';
import { ReadToMe } from '@/ui/ReadToMe';
import { StarIcon } from '@/ui/StarIcon';
import { SwirlingGalaxy } from '@/ui/SwirlingGalaxy';
import { useWide } from '@/ui/wide';
import { Layer } from '@/ui/WorldWindow';

/**
 * Where a family lands once logged in (Vanessa, 12-27): the Lumiverse turning
 * in the middle, and round it everything there is to do. The front page is for
 * people who are still finding out about Lullumi.
 */
export function Dashboard() {
  return (
    // Night at any hour: it is a window into space.
    <SilkProvider theme={themes.dark}>
      <Screen.Screen options={{ title: 'My Lullumi' }} />
      <View style={styles.page}>
        <Layer source={night} />
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.dusk]} />
        <Loaded>
          <Family />
        </Loaded>
      </View>
    </SilkProvider>
  );
}

function Family() {
  const account = useSuspense(getAccount);
  if (accountsReady && !account.signedIn) return <Redirect href="/" />;
  if (accountsReady && !account.consented)
    return <Redirect href={{ pathname: '/signup', params: { next: dashboard } }} />;
  return <Everything account={account} />;
}

function Everything({ account }: { readonly account: Account }) {
  const ctrl = useController();
  const wide = useWide();
  // Gives what was reached since the last look, so its present shows here.
  useEffect(() => void ctrl.fetch(checkGoals), [ctrl]);
  return (
    <ScrollView contentContainerStyle={[styles.content, wide && styles.wideContent]}>
      <View style={styles.top}>
        <View style={styles.group}>
          <MyBubble account={account} />
          {wide && <StickerMeter />}
        </View>
        {wide && <PlaceTabs wide />}
        <View style={styles.group}>
          {wide && <Stars />}
          <MusicButton />
          <SettingsButton />
        </View>
        {!wide && (
          <View style={[styles.group, styles.secondRow]}>
            <StickerMeter />
            <Stars />
          </View>
        )}
      </View>
      <PrizeShelf />
      <View style={styles.middle}>
        <Lumiverse fill bare galaxy={<GreatSwirl />} />
      </View>
      <View style={styles.bottom}>
        <UpNext />
        <Progress />
      </View>
      {!wide && <PlaceTabs wide={false} />}
    </ScrollView>
  );
}

/** The galaxy, so large that its arms reach out behind the planets. */
function GreatSwirl() {
  return (
    <View style={styles.swirl}>
      <SwirlingGalaxy />
    </View>
  );
}

/** The child's stars, and the way to the goals that win more. */
function Stars() {
  const stars = useStars();
  return (
    <Link href="/goals" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${stars} ${stars === 1 ? 'star' : 'stars'}. See my goals to win more`}
        style={styles.stars}
      >
        <StarIcon size={30} />
        <Text style={styles.count}>{stars}</Text>
        <View style={styles.plus}>
          <Text style={styles.plusMark}>+</Text>
        </View>
      </Pressable>
    </Link>
  );
}

function UpNext() {
  const wide = useWide();
  const { next } = useNextStory();
  const title = next ? next.title : 'You read them all!';
  const line = next ? 'Up next' : 'Pick a book from the library';
  return (
    <View style={[styles.pill, styles.upNext, wide && styles.wideUpNext]}>
      <ReadToMe size="small" text={next ? `${line}: ${title}` : `${title} ${line}.`} />
      <Link href={next ? { pathname: '/read', params: { book: next.story } } : '/library'} asChild>
        <Pressable accessibilityRole="link" style={styles.upNextWords}>
          <View style={styles.words}>
            <Text style={styles.small}>{line}</Text>
            <Text style={styles.big} numberOfLines={2}>
              {title}
            </Text>
          </View>
          <Text style={styles.arrow} accessible={false}>
            ›
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

function Progress() {
  const wide = useWide();
  const { done, of } = useNextStory();
  return (
    <View style={[styles.pill, styles.progress, wide && styles.wideProgress]}>
      <View style={styles.progressWords}>
        <Text style={styles.big}>The Lumiverse</Text>
        <Text style={styles.big}>{`${done} of ${of}`}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${(done / of) * 100}%` }]} />
      </View>
    </View>
  );
}

const words = { fontFamily: playful, color: brand.moonlight } as const;

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: brand.night },
  dusk: { backgroundColor: brand.spaceVeil },
  // As tall as the window, so the galaxy gets all the room the rest leaves.
  content: { flexGrow: 1, padding: 12, gap: 12 },
  wideContent: { padding: 20 },
  top: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  group: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 },
  secondRow: { width: '100%', justifyContent: 'space-between' },
  // The planets' middle is 60% of the galaxy's width, so this is a little wider than all of it.
  swirl: { position: 'absolute', top: 0, bottom: 0, left: '-45%', right: '-45%' },
  middle: { flexGrow: 1, minHeight: 300 },
  bottom: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    gap: 12,
  },
  pill: {
    flexGrow: 1,
    flexShrink: 1,
    borderRadius: 40,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundImage: brand.nightGlass,
    boxShadow: `0 0 22px ${brand.violetGlow}`,
  },
  upNext: {
    flexBasis: 300,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 12,
  },
  wideUpNext: { maxWidth: 520 },
  wideProgress: { maxWidth: 360 },
  upNextWords: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52 },
  words: { flex: 1 },
  small: { ...words, fontSize: 14, lineHeight: 18, opacity: 0.85 },
  big: { ...words, fontSize: 18, lineHeight: 23, fontWeight: 600 },
  arrow: { ...words, fontSize: 38, lineHeight: 42, paddingRight: 10 },
  progress: {
    flexBasis: 260,
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  progressWords: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  track: { height: 16, borderRadius: 8, overflow: 'hidden', backgroundColor: reward.meterTrack },
  fill: { height: '100%', borderRadius: 8, backgroundColor: reward.star },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    height: 44,
    paddingLeft: 9,
    paddingRight: 7,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
  },
  count: { ...words, fontSize: 21, lineHeight: 26, fontWeight: 600 },
  plus: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: brand.silverGlowDim,
  },
  plusMark: { ...words, fontSize: 21, lineHeight: 26 },
});
