import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import sky from '@/assets/art/home-sky.svg';
import { Bookshelf } from '@/stories/Bookshelf';
import { moodLabel, moodList, moods, stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { ComingSoon } from '@/ui/ComingSoon';
import { Page } from '@/ui/Page';

export function Home() {
  return (
    <Page>
      <Stack gap="6">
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
          <Link href="/arcade" asChild>
            <Button tone="accent" variant="soft" size="lg">
              🕹️ Star Arcade
            </Button>
          </Link>
        </Inline>

        <Stack gap="3">
          <Heading level="2" size="md">
            What kind of story?
          </Heading>
          <Inline gap="3" wrap="wrap">
            {moodList.map((mood) => (
              <Link key={mood} href={{ pathname: '/library', params: { mood } }} asChild>
                <Card interactive="true" padding="3" radius="lg" style={styles.kind}>
                  <Inline gap="3" align="center" wrap="nowrap">
                    <Image source={moods[mood].cover} style={styles.kindArt} accessible={false} />
                    <Stack gap="1" style={styles.shrink}>
                      <Heading level="3" size="sm">
                        {moodLabel(mood)}
                      </Heading>
                      <Text role="bodySm" tone="secondary">
                        {moods[mood].feel}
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
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { height: 340, borderRadius: 28, overflow: 'hidden' },
  heroText: { paddingHorizontal: 24, paddingTop: 120 },
  onSky: { color: brand.moonlight },
  center: { textAlign: 'center' },
  kind: { flexGrow: 1, flexBasis: 280 },
  kindArt: { width: 64, height: 85, borderRadius: 12 },
  shrink: { flexShrink: 1 },
});
