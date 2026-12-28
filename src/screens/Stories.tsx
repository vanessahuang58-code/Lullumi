import { useSuspense } from '@data-client/react';
import { Pressable, Text } from '@reactive/silk-native';
import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { getStoriesRead, journey, type GalaxyStar } from '@/crew/storyGalaxy';
import { FamilyPage } from '@/dashboard/FamilyPage';
import { OrbTouch } from '@/dashboard/OrbTouch';
import { pane } from '@/dashboard/pane';
import { dashboard, storyMap } from '@/dashboard/places';
import { PlaceTabs } from '@/dashboard/PlaceTabs';
import { StarCount } from '@/dashboard/StarCount';
import { planets, StoryMap } from '@/dashboard/StoryMap';
import { MusicButton, SettingsButton } from '@/modes/MusicButton';
import { StickerMeter } from '@/stickers/StickerMeter';
import { brand, playful, reward } from '@/theme/palette';
import { ReadToMe } from '@/ui/ReadToMe';
import { useWide } from '@/ui/wide';

/** The companion stories: planets on a swirl to fly through one by one. */
export function Stories() {
  return (
    // Night at any hour: it is a window into space.
    <FamilyPage title="Companion stories" path={storyMap} sky="night">
      {() => <Journey />}
    </FamilyPage>
  );
}

function Journey() {
  const [opening, setOpening] = useState<GalaxyStar>();
  // Back from the book: the planets again, not the intro it was opened from.
  useFocusEffect(useCallback(() => setOpening(undefined), []));
  const wide = useWide();
  return (
    <View style={styles.whole}>
      <ScrollView contentContainerStyle={[styles.content, wide && styles.wideContent]}>
        <View style={styles.top}>
          <View style={styles.group}>
            <HomeButton />
            {wide && <StickerMeter />}
          </View>
          {wide && <PlaceTabs wide />}
          <View style={styles.group}>
            {wide && <StarCount />}
            <MusicButton />
            <SettingsButton />
          </View>
          {!wide && (
            <View style={[styles.group, styles.secondRow]}>
              <StickerMeter />
              <StarCount />
            </View>
          )}
        </View>
        <View style={styles.middle}>
          <StoryMap onOpen={setOpening} />
        </View>
        <View style={styles.bottom}>
          <UpNext />
          <Progress />
        </View>
        {!wide && <PlaceTabs wide={false} />}
      </ScrollView>
      {opening && <OrbTouch star={opening} onClose={() => setOpening(undefined)} />}
    </View>
  );
}

function UpNext() {
  const wide = useWide();
  const { next } = journey(useSuspense(getStoriesRead).read);
  const title = next ? next.title : 'You read them all!';
  const line = next ? 'Up next' : 'Pick a book from the library';
  return (
    <View style={[pane, styles.pill, styles.upNext, wide && styles.wideUpNext]}>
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
  const { read } = useSuspense(getStoriesRead);
  const done = planets.filter((star) => read.includes(star.story)).length;
  return (
    <View style={[pane, styles.pill, styles.progress, wide && styles.wideProgress]}>
      <View style={styles.progressWords}>
        <Text style={styles.big}>The Lumiverse</Text>
        <Text style={styles.big}>{`${done} of ${planets.length}`}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${(done / planets.length) * 100}%` }]} />
      </View>
    </View>
  );
}

/** Back to the child's planet. */
function HomeButton() {
  return (
    <Link href={dashboard} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel="My dashboard" style={styles.home}>
        <Text style={styles.homeMark} accessible={false}>
          ‹
        </Text>
        <Text style={styles.big}>Home</Text>
      </Pressable>
    </Link>
  );
}

const words = { fontFamily: playful, color: brand.moonlight } as const;

const styles = StyleSheet.create({
  whole: { flex: 1 },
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
  home: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 50,
    paddingLeft: 16,
    paddingRight: 20,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
  },
  homeMark: { ...words, fontSize: 30, lineHeight: 34 },
  group: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 },
  secondRow: { width: '100%', justifyContent: 'space-between' },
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
});
