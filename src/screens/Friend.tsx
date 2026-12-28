import { Badge, Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { FriendArt } from '@/crew/FriendArt';
import { SoundToggle } from '@/crew/SoundToggle';
import { crew, crewTimes, findFriend, type CrewFriend } from '@/crew/friends';
import { stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { StoryCard } from '@/stories/StoryCard';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { SkyPage } from '@/ui/Page';
import { ReadToMe } from '@/ui/ReadToMe';
import { useHydrated } from '@/ui/useHydrated';

/** One friend's own page (`?id=`): who they are, a fact in their words, and their books. */
export function Friend() {
  const params = useLocalSearchParams<{ id?: string }>();
  const hydrated = useHydrated();
  // The address is only known once the page is running.
  const friend = hydrated ? findFriend(params.id) : undefined;

  return (
    <SkyPage>
      <Screen.Screen options={{ title: friend ? `Meet ${friend.name}` : 'Meet the crew' }} />
      <Stack gap="5">
        <Glass style={styles.bar}>
          <Inline gap="2" align="center" wrap="nowrap">
            <Link href="/crew" asChild>
              <Button
                variant="ghost"
                tone="neutral"
                size="lg"
                accessibilityLabel="Back to the crew"
              >
                ←
              </Button>
            </Link>
            <GlowHeading level="1" size="lg" style={styles.shrink}>
              {friend ? `Hi, I’m ${friend.name}!` : 'Meet the crew'}
            </GlowHeading>
          </Inline>
        </Glass>
        {friend ? (
          <AboutFriend friend={friend} />
        ) : hydrated ? (
          <Glass>
            <Stack gap="3">
              <Text role="body">We couldn’t find that friend. They might be hiding!</Text>
              <Inline>
                <Link href="/crew" asChild>
                  <Button tone="accent" size="lg">
                    See the whole crew
                  </Button>
                </Link>
              </Inline>
            </Stack>
          </Glass>
        ) : null}
      </Stack>
    </SkyPage>
  );
}

function AboutFriend({ friend }: { readonly friend: CrewFriend }) {
  const books = friend.books.flatMap((id) => stories.filter((story) => story.id === id));
  const next = crew[(crew.indexOf(friend) + 1) % crew.length];
  return (
    <Stack gap="5">
      <View style={styles.stage}>
        <FriendArt key={friend.id} friend={friend} width={220} showOff />
      </View>
      <Inline justify="center">
        <SoundToggle />
      </Inline>
      <Glass>
        <Stack gap="5">
          {friend.hello ? (
            // The heading already says hi.
            <Spoken text={friend.hello.replace(/^Hi, [^!]*! /, '')} />
          ) : null}

          <Inline gap="2" wrap="wrap" justify="center">
            <Badge tone="accent" variant="soft">
              {friend.animal}
            </Badge>
            <Badge tone="neutral" variant="soft">
              {crewTimes[friend.time]}
            </Badge>
            {friend.rarity ? (
              <Badge tone="accent" variant="solid">
                {`✨ ${friend.rarity}`}
              </Badge>
            ) : null}
          </Inline>

          <Card padding="4" radius="lg" style={styles.bubble}>
            <Spoken text={friend.fact} />
          </Card>

          <Stack gap="3">
            <Fact title="🏡 Home" text={friend.home} />
            <Fact title={`💛 What ${friend.name} is like`} text={friend.about} />
            <Fact title="✨ Special skill" text={friend.skill} />
            <Fact title="🤝 On the team" text={friend.team} />
            <Fact title="🌧️ What’s hard sometimes" text={friend.hard} />
            <Fact title="🌈 The good part" text={friend.gift} />
          </Stack>

          {books.length > 0 ? (
            <Stack gap="3">
              <Heading level="2" size="md">
                {books.length === 1 ? `📖 ${friend.name}’s story` : `📖 ${friend.name}’s stories`}
              </Heading>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.row}
              >
                {books.map((story) => (
                  <View key={story.id} style={styles.book}>
                    <StoryCard story={story} />
                  </View>
                ))}
              </ScrollView>
            </Stack>
          ) : (
            <Text role="body" tone="secondary">
              {`📖 ${friend.name}’s own book is coming soon!`}
            </Text>
          )}
        </Stack>
      </Glass>

      <Inline justify="center">
        <Link href={{ pathname: '/friend', params: { id: next.id } }} asChild>
          <Button tone="accent" size="lg">
            {`Meet ${next.name} →`}
          </Button>
        </Link>
      </Inline>
    </Stack>
  );
}

function Fact({ title, text }: { readonly title: string; readonly text: string }) {
  return (
    <Card padding="4" radius="lg">
      <Stack gap="1">
        <Heading level="2" size="sm">
          {title}
        </Heading>
        <Spoken text={text} title={title} />
      </Stack>
    </Card>
  );
}

/** Words with a speaker beside them, which says `title` first. */
function Spoken({ text, title }: { readonly text: string; readonly title?: string }) {
  return (
    <Inline gap="3" align="center" wrap="nowrap">
      <Text role="body" style={styles.words}>
        {text}
      </Text>
      <ReadToMe size="small" text={title === undefined ? text : `${title}. ${text}`} />
    </Inline>
  );
}

const styles = StyleSheet.create({
  words: { flex: 1 },
  bar: { paddingVertical: 8, paddingHorizontal: 12 },
  shrink: { flexShrink: 1 },
  stage: {
    alignItems: 'center',
    paddingVertical: 24,
    borderRadius: 28,
    backgroundColor: brand.night,
    borderWidth: 2,
    borderColor: brand.silverEdge,
  },
  bubble: { borderWidth: 2, borderColor: brand.silverEdge },
  row: { gap: 16, paddingBottom: 4 },
  book: { width: 150 },
});
