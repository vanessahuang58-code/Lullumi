import { Surface, Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import sky from '@/assets/art/home-sky.svg';
import { moods, stories, type Mood } from '@/stories/catalog';
import { Bookshelf } from '@/stories/Bookshelf';
import { brand } from '@/theme/palette';
import { ComingSoon } from '@/ui/ComingSoon';

const kinds: readonly { mood: Mood; text: string; cover: number }[] = [
  {
    mood: 'bedtime',
    text: 'Slow and cozy, ending with goodnight.',
    cover: stories.find((s) => s.id === 'sleepy-star')!.cover,
  },
  {
    mood: 'daytime',
    text: 'Playful adventures full of choices.',
    cover: stories.find((s) => s.id === 'rainbow-kite')!.cover,
  },
];

export function Home() {
  return (
    <Surface elevation="flat" radius="none" style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Stack gap="6" style={styles.column}>
          <View style={styles.hero}>
            <Image
              source={sky}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              accessible={false}
            />
            <Stack gap="3" align="center" style={styles.heroText}>
              <Heading level="1" size="xl" style={styles.onSky}>
                Lullumi
              </Heading>
              <Text role="body" style={[styles.onSky, styles.center]}>
                Stories where your child is the hero.
              </Text>
            </Stack>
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

          <Stack gap="3">
            <Heading level="2" size="md">
              What kind of story?
            </Heading>
            <Inline gap="3" wrap="wrap">
              {kinds.map((kind) => (
                <Link
                  key={kind.mood}
                  href={{ pathname: '/library', params: { mood: kind.mood } }}
                  asChild
                >
                  <Card interactive="true" padding="3" radius="lg" style={styles.kind}>
                    <Inline gap="3" align="center" wrap="nowrap">
                      <Image source={kind.cover} style={styles.kindArt} accessible={false} />
                      <Stack gap="1" style={styles.shrink}>
                        <Heading level="3" size="sm">
                          {`${moods[kind.mood].icon} ${moods[kind.mood].label}`}
                        </Heading>
                        <Text role="bodySm" tone="secondary">
                          {kind.text}
                        </Text>
                      </Stack>
                    </Inline>
                  </Card>
                </Link>
              ))}
            </Inline>
          </Stack>

          <Stack gap="3">
            <Inline justify="between" align="center">
              <Heading level="2" size="md">
                On your shelf
              </Heading>
              <Link href="/library" asChild>
                <Button variant="ghost" tone="accent" size="sm">
                  See all
                </Button>
              </Link>
            </Inline>
            <Bookshelf stories={stories.slice(0, 4)} />
          </Stack>
        </Stack>
      </ScrollView>
    </Surface>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  scroll: { alignItems: 'center', padding: 16, paddingBottom: 40 },
  column: { width: '100%', maxWidth: 760 },
  hero: { height: 340, borderRadius: 28, overflow: 'hidden' },
  heroText: { paddingHorizontal: 24, paddingTop: 120 },
  onSky: { color: brand.moonlight },
  center: { textAlign: 'center' },
  kind: { flexGrow: 1, flexBasis: 280 },
  kindArt: { width: 64, height: 85, borderRadius: 12 },
  shrink: { flexShrink: 1 },
});
