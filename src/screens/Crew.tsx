import { a11yState, Button, Heading, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import banner from '@/assets/crew/banner.webp';
import {
  crew,
  crewGroupList,
  crewGroups,
  crewPictures,
  crewStoryId,
  isCrewGroup,
  type CrewFriend,
  type CrewGroup,
} from '@/crew/friends';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

type Filter = CrewGroup | 'all';

const filters: readonly { value: Filter; label: string }[] = [
  { value: 'all', label: '✨ Everyone' },
  ...crewGroupList.map((group) => ({ value: group, label: crewGroups[group] })),
];

/**
 * Meet the Lullumi Crew: every companion as a picture card, filtered by where
 * they live (`?group=`). A tap opens the friend's own page.
 */
export function Crew() {
  const router = useRouter();
  const params = useLocalSearchParams<{ group?: string }>();
  const hydrated = useHydrated();
  const filter: Filter = hydrated && isCrewGroup(params.group) ? params.group : 'all';
  const shown = filter === 'all' ? crew : crew.filter((friend) => friend.group === filter);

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
            Meet the Lullumi Crew
          </Heading>
        </Inline>

        <Image
          source={banner}
          style={styles.banner}
          contentFit="cover"
          accessibilityLabel="Lumi the fox, Luna the star pup, Dream the bunny, Nova the cat and Cheddar the mouse stand on the clouds under the stars."
        />

        <Stack gap="3">
          <Text role="body">
            {crew.length} friends live in Lantern Meadow and far beyond. Tap a friend to learn all
            about them!
          </Text>
          <Inline>
            <Link href={{ pathname: '/read', params: { book: crewStoryId } }} asChild>
              <Button tone="accent" variant="soft" size="md">
                📖 How we all met
              </Button>
            </Link>
          </Inline>
        </Stack>

        <Inline
          gap="2"
          wrap="wrap"
          accessibilityRole="radiogroup"
          accessibilityLabel="Where they live"
        >
          {filters.map(({ value, label }) => {
            const selected = value === filter;
            return (
              <Button
                key={value}
                tone="accent"
                variant={selected ? 'solid' : 'soft'}
                size="sm"
                accessibilityRole="radio"
                {...a11yState({ checked: selected })}
                onPress={() => router.setParams({ group: value === 'all' ? undefined : value })}
              >
                {label}
              </Button>
            );
          })}
        </Inline>

        <View style={styles.grid}>
          {shown.map((friend) => (
            <View key={friend.id} style={styles.cell}>
              <FriendCard friend={friend} />
            </View>
          ))}
        </View>
      </Stack>
    </Page>
  );
}

/** A friend's picture and name tag; a tap opens their page. */
function FriendCard({ friend }: { readonly friend: CrewFriend }) {
  return (
    <Link href={{ pathname: '/friend', params: { id: friend.id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Meet ${friend.name} the ${friend.animal.toLowerCase()}`}
      >
        <Stack gap="2">
          <Image source={crewPictures[friend.id]} style={styles.portrait} accessible={false} />
          <Inline gap="2" align="center" wrap="nowrap">
            <View style={[styles.dot, { backgroundColor: friend.color }]} />
            <Text role="label" numberOfLines={1} style={styles.shrink}>
              {friend.name}
            </Text>
          </Inline>
          <Text role="caption" tone="secondary" numberOfLines={1}>
            {friend.rarity ? `${friend.animal} · ${friend.rarity}` : friend.animal}
          </Text>
        </Stack>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  // The banner is 1200 × 800.
  banner: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    aspectRatio: 3 / 2,
    borderRadius: 24,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -8 },
  // Two across on a phone, up to five on a wide screen.
  cell: { flexGrow: 1, flexBasis: 140, maxWidth: 200, padding: 8 },
  portrait: { width: '100%', aspectRatio: 1, borderRadius: 20 },
  dot: { width: 12, height: 12, borderRadius: 6 },
});
