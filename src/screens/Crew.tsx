import { Badge, Button, Dialog, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { FriendArt } from '@/crew/FriendArt';
import {
  crew,
  crewStoryId,
  crewTimes,
  findFriend,
  starterIds,
  type CrewFriend,
} from '@/crew/friends';
import { NamePlate, Ribbon } from '@/crew/Parchment';
import { brand } from '@/theme/palette';
import { Page } from '@/ui/Page';

/** Everyone, the ten starter friends first. */
const everyone: readonly CrewFriend[] = [
  ...starterIds.map((id) => findFriend(id)!),
  ...crew.filter((friend) => !(starterIds as readonly string[]).includes(friend.id)),
];

/**
 * Meet the Lullumi Crew, laid out like Vanessa's poster: a parchment ribbon,
 * then every friend in a cloud alcove with a name plate, hopping in one by one.
 * A tap opens that friend's profile over the page (hello, fun fact, Next), so
 * the page itself stays short.
 */
export function Crew() {
  const [open, setOpen] = useState<number>();
  const friend = open === undefined ? undefined : everyone[open];

  return (
    <Page>
      <Screen.Screen options={{ title: 'Meet the Lullumi Crew' }} />
      <Stack gap="4">
        <Inline>
          <Link href="/" asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
              ←
            </Button>
          </Link>
        </Inline>

        <View style={styles.poster}>
          <Ribbon>Meet the Lullumi Crew!</Ribbon>
          <Text role="body" style={[styles.light, styles.center]}>
            Long ago, one wish brought Lumi to Lantern Meadow. Each friend brought the next, until
            the whole meadow glowed. Tap a friend to say hi!
          </Text>
          <View style={styles.grid}>
            {everyone.map((one, i) => (
              <View key={one.id} style={styles.cell}>
                <FriendArt
                  friend={one}
                  width="100%"
                  delay={0.3 + i * 0.12}
                  onPress={() => setOpen(i)}
                />
                <NamePlate>{one.id === 'moonmoths' ? 'Moonmoths' : one.name}</NamePlate>
              </View>
            ))}
          </View>
          <Inline justify="center">
            <Link href={{ pathname: '/read', params: { book: crewStoryId } }} asChild>
              <Button tone="accent" size="md">
                📖 Read how we all met
              </Button>
            </Link>
          </Inline>
        </View>
      </Stack>

      <Dialog.Root open={friend !== undefined} onOpenChange={(show) => !show && setOpen(undefined)}>
        <Dialog.Content style={styles.panel}>
          {friend && open !== undefined ? (
            <Profile
              friend={friend}
              count={`${open + 1} of ${everyone.length}`}
              step={(by) => setOpen((open + by + everyone.length) % everyone.length)}
              close={() => setOpen(undefined)}
            />
          ) : null}
        </Dialog.Content>
      </Dialog.Root>
    </Page>
  );
}

/** One friend's profile card: they hop in, say hello and share a fun fact. */
function Profile({
  friend,
  count,
  step,
  close,
}: {
  readonly friend: CrewFriend;
  readonly count: string;
  readonly step: (by: number) => void;
  readonly close: () => void;
}) {
  return (
    <ScrollView contentContainerStyle={styles.profile}>
      <Dialog.Title style={styles.srOnly}>{`Meet ${friend.name}`}</Dialog.Title>
      <FriendArt key={friend.id} friend={friend} width={190} delay={0.1} />
      <NamePlate big>{friend.name}</NamePlate>
      <Inline gap="2" justify="center" wrap="wrap">
        <Badge tone="accent" variant="soft">
          {friend.rarity ? `${friend.animal} · ${friend.rarity}` : friend.animal}
        </Badge>
        <Badge tone="neutral" variant="soft">
          {crewTimes[friend.time]}
        </Badge>
      </Inline>
      <Text role="body" style={[styles.light, styles.center]}>
        {friend.hello ?? friend.about}
      </Text>
      <Text role="bodySm" style={[styles.fact, styles.center]}>
        {`💡 ${friend.fact}`}
      </Text>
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
        <Text role="caption" style={styles.light}>
          {count}
        </Text>
        <Button tone="accent" size="md" onPress={() => step(1)}>
          Next friend →
        </Button>
      </Inline>
      <Inline gap="3" justify="center" wrap="wrap">
        <Link href={{ pathname: '/friend', params: { id: friend.id } }} asChild>
          <Button tone="accent" variant="soft" size="sm" onPress={close}>
            {`📖 ${friend.name}’s page and stories`}
          </Button>
        </Link>
        <Button tone="neutral" variant="soft" size="sm" onPress={close}>
          Close
        </Button>
      </Inline>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  poster: {
    gap: 16,
    padding: 16,
    paddingTop: 20,
    borderRadius: 28,
    backgroundColor: brand.night,
    borderWidth: 2,
    borderColor: brand.honey,
    boxShadow: `0 0 28px 4px ${brand.starGlow}`,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginHorizontal: -5 },
  // Three across on a small phone, up to six on a wide screen.
  cell: { flexGrow: 0, flexBasis: '33.33%', maxWidth: 130, minWidth: 92, padding: 5 },
  light: { color: brand.moonlight },
  center: { textAlign: 'center' },
  fact: { color: '#d8d0f2', fontStyle: 'italic' },
  panel: {
    backgroundColor: brand.night,
    borderWidth: 2,
    borderColor: brand.honey,
    maxWidth: 440,
    width: '92%',
  },
  profile: { alignItems: 'center', gap: 12, padding: 8 },
  srOnly: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0 },
});
