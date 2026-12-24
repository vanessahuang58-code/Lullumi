import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Pressable,
  Stack,
  Text,
} from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import hero from '@/assets/brand/home/hero.webp';
import { crew, crewPictures, mainIds } from '@/crew/friends';
import { Ribbon } from '@/crew/Parchment';
import { Bookshelf } from '@/stories/Bookshelf';
import { moodList, moods, stories, type Mood } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { ComingSoon } from '@/ui/ComingSoon';
import { Page } from '@/ui/Page';

/** At most this many books show on the home page; "See all" opens the rest. */
const shelfPeek = 8;

export function Home() {
  // Nothing is picked at first, so the page offers the two vibes and no stories yet.
  const [mood, setMood] = useState<Mood>();

  return (
    <Page>
      <Stack gap="6">
        <View style={styles.hero}>
          <Image
            source={hero}
            style={styles.heroArt}
            contentFit="cover"
            accessibilityLabel="Lumi the fox reads a glowing storybook on the clouds under the moon."
          />
          {/* The picture already shows the name and promise; these keep them for screen readers and search. */}
          <View style={styles.srOnly} testID="sr-only">
            <Heading level="1" size="xl">
              Lullumi
            </Heading>
            <Text role="body">
              Personalized, read-along storybook adventures where your child is the hero.
            </Text>
          </View>
        </View>

        <Inline gap="3" justify="center" wrap="wrap">
          <ComingSoon what="The story maker">
            <Button tone="accent" size="lg" disabled>
              ✨ New story
            </Button>
          </ComingSoon>
          <Link href="/library" asChild>
            <Button tone="accent" variant="soft" size="lg">
              📚 My library
            </Button>
          </Link>
        </Inline>

        <MeetTheCrew />

        <Stack gap="3">
          <Heading level="2" size="md">
            What time is it?
          </Heading>
          <Inline
            gap="3"
            wrap="wrap"
            accessibilityRole="radiogroup"
            accessibilityLabel="Story vibe"
          >
            {moodList.map((kind) => {
              const selected = kind === mood;
              return (
                <Card
                  key={kind}
                  interactive="true"
                  padding="4"
                  radius="lg"
                  accessibilityRole="radio"
                  {...a11yState({ checked: selected })}
                  onPress={() => setMood(kind)}
                  style={[styles.vibe, selected && styles.picked]}
                >
                  <Inline gap="3" align="center" wrap="nowrap">
                    <Text role="body" style={styles.vibeIcon} accessible={false}>
                      {moods[kind].icon}
                    </Text>
                    <Stack gap="1" style={styles.shrink}>
                      <Heading level="3" size="sm">
                        {moods[kind].vibe}
                      </Heading>
                      <Text role="bodySm" tone="secondary">
                        {moods[kind].feel}
                      </Text>
                    </Stack>
                  </Inline>
                </Card>
              );
            })}
          </Inline>
        </Stack>

        {mood && (
          <Stack gap="3">
            <Inline justify="between" align="center">
              <Heading level="2" size="md">
                {moods[mood].icon} {moods[mood].vibe}
              </Heading>
              <Link href={{ pathname: '/library', params: { mood } }} asChild>
                <Button variant="ghost" tone="accent" size="sm">
                  See all
                </Button>
              </Link>
            </Inline>
            <Bookshelf stories={stories.filter((s) => s.mood === mood).slice(0, shelfPeek)} />
          </Stack>
        )}
      </Stack>
    </Page>
  );
}

/** The friends on the home page tab, as on the crew poster. */
const tabFriends = mainIds;

/** The night-sky tab that opens Meet our companions: a ribbon and the four main friends. */
function MeetTheCrew() {
  return (
    <Link href="/crew" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Meet our companions: ${crew.length} animal friends`}
        style={styles.crew}
      >
        <View style={styles.crewTop}>
          <Ribbon>Meet our companions!</Ribbon>
          <View style={styles.crewArt}>
            {tabFriends.map((id) => (
              <Image
                key={id}
                source={crewPictures[id]}
                style={styles.crewFriend}
                contentFit="contain"
                contentPosition="bottom"
                accessible={false}
              />
            ))}
          </View>
        </View>
        <View style={styles.crewTag}>
          <Text role="caption" style={styles.crewText}>
            {`Tap to meet all ${crew.length} friends →`}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', maxWidth: 620, alignSelf: 'center', borderRadius: 28, overflow: 'hidden' },
  // The picture is 1228 × 1281.
  heroArt: { width: '100%', aspectRatio: 1228 / 1281 },
  srOnly: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    overflow: 'hidden',
    opacity: 0,
  },
  crew: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: brand.honey,
    backgroundColor: brand.night,
  },
  crewTop: { gap: 14, paddingTop: 16, paddingHorizontal: 12 },
  crewArt: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  crewFriend: {
    flex: 1,
    maxWidth: 104,
    aspectRatio: 3 / 4,
    filter: 'drop-shadow(0 4px 4px rgba(0, 0, 0, 0.35))',
  },
  crewTag: { paddingHorizontal: 16, paddingVertical: 12, gap: 2 },
  crewText: { color: brand.honey, textAlign: 'center' },
  vibe: { flexGrow: 1, flexBasis: 280, borderWidth: 2, borderColor: 'transparent' },
  picked: { borderColor: brand.honey },
  vibeIcon: { fontSize: 36, lineHeight: 44 },
  shrink: { flexShrink: 1 },
});
