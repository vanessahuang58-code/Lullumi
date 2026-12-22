import { Button, Heading, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { crew, crewStoryId, findFriend, starterIds, type CrewFriend } from '@/crew/friends';
import { FriendArt } from '@/crew/FriendArt';
import { brand } from '@/theme/palette';
import { Page } from '@/ui/Page';

const starters = starterIds.map((id) => findFriend(id)!);
const others = crew.filter((friend) => !starters.includes(friend));

/**
 * Meet the Lullumi Crew: the ten starter friends big, two to a row, each saying
 * hello with a fun fact; then everyone else smaller, so the page stays short.
 * Tapping a friend makes them hop; tapping their name opens their own page.
 */
export function Crew() {
  return (
    <Page>
      <Screen.Screen options={{ title: 'Meet the Lullumi Crew' }} />
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/" asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg" style={styles.shrink}>
            Welcome to our universe
          </Heading>
        </Inline>

        <Stack gap="3">
          <Text role="body">
            Long ago, Lantern Meadow was dark and empty. Then one wish brought Lumi, and Lumi
            brought Luna, and each friend brought the next, until the whole meadow glowed. Now they
            go on every adventure together.
          </Text>
          <Inline>
            <Link href={{ pathname: '/read', params: { book: crewStoryId } }} asChild>
              <Button tone="accent" variant="soft" size="md">
                📖 Read how we all met
              </Button>
            </Link>
          </Inline>
        </Stack>

        <Heading level="2" size="md">
          ⭐ Meet the crew
        </Heading>
        <View style={styles.grid}>
          {starters.map((friend, i) => (
            <View key={friend.id} style={styles.half}>
              <StarterCard friend={friend} delay={i * 0.7} />
            </View>
          ))}
        </View>

        <OtherFriends />
      </Stack>
    </Page>
  );
}

/** A starter friend: their picture (tap to make them hop), then hello and a fun fact. */
function StarterCard({ friend, delay }: { readonly friend: CrewFriend; readonly delay: number }) {
  return (
    <View style={styles.card}>
      <FriendArt friend={friend} height={150} delay={delay} />
      <FriendWords friend={friend} intro={friend.hello ?? friend.about} />
    </View>
  );
}

/** A friend's name, intro and fun fact; a tap opens their own page. */
function FriendWords({ friend, intro }: { readonly friend: CrewFriend; readonly intro: string }) {
  return (
    <Link href={{ pathname: '/friend', params: { id: friend.id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Meet ${friend.name} the ${friend.animal.toLowerCase()}`}
        style={styles.cardText}
      >
        <Text role="label" style={styles.name}>
          {`${friend.name} →`}
        </Text>
        {friend.rarity ? (
          <Text role="caption" style={styles.fact}>
            {`${friend.animal} · ${friend.rarity}`}
          </Text>
        ) : null}
        <Text role="bodySm" style={styles.light}>
          {intro}
        </Text>
        <Text role="caption" style={styles.fact}>
          {`💡 ${friend.fact}`}
        </Text>
      </Pressable>
    </Link>
  );
}

/**
 * The other friends, one profile at a time under a glowing header, so the page
 * stays short: picture, name, a line about them and a fun fact, with Back and Next.
 */
function OtherFriends() {
  const [index, setIndex] = useState(0);
  const friend = others[index]!;
  const step = (by: number) => setIndex((i) => (i + by + others.length) % others.length);
  return (
    <Stack gap="3">
      <View style={styles.glow}>
        <Heading level="2" size="md" style={styles.glowText}>
          ✨ These are our other friends ✨
        </Heading>
      </View>
      <View style={styles.profile}>
        <View style={styles.profileInner}>
          <FriendArt key={friend.id} friend={friend} height={170} />
        </View>
        <FriendWords friend={friend} intro={firstSentence(friend.about)} />
        <Inline gap="3" justify="center" align="center">
          <Button
            tone="accent"
            variant="soft"
            size="md"
            onPress={() => step(-1)}
            accessibilityLabel="Last friend"
          >
            ←
          </Button>
          <Text role="caption" style={styles.light} accessibilityLiveRegion="polite">
            {`${index + 1} of ${others.length}`}
          </Text>
          <Button tone="accent" size="md" onPress={() => step(1)}>
            Next friend →
          </Button>
        </Inline>
      </View>
    </Stack>
  );
}

/** "Calm and gentle. Can balance on anything." → "Calm and gentle." */
export function firstSentence(text: string): string {
  const end = text.search(/[.!?](\s|$)/);
  return end < 0 ? text : text.slice(0, end + 1);
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  // Two to a row, at every size.
  half: { width: '50%', padding: 6 },
  card: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: brand.night,
    borderWidth: 2,
    borderColor: brand.honey,
    paddingTop: 12,
  },
  cardText: { alignSelf: 'stretch', padding: 12, gap: 6 },
  name: { color: brand.honey, fontSize: 20, lineHeight: 26 },
  light: { color: brand.moonlight },
  fact: { color: '#d8d0f2', fontStyle: 'italic' },
  glow: {
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: brand.night,
    boxShadow: `0 0 24px 6px ${brand.starGlow}`,
  },
  glowText: { color: brand.honey, textAlign: 'center' },
  profile: {
    gap: 12,
    padding: 16,
    borderRadius: 28,
    backgroundColor: brand.night,
    borderWidth: 2,
    borderColor: brand.honey,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  profileInner: { alignItems: 'center', gap: 6 },
});
