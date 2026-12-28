import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import day from '@/assets/brand/sky/day.webp';
import night from '@/assets/brand/sky/night.webp';
import { world, worldBooks } from '@/info/content';
import { moodList, stories } from '@/stories/catalog';
import { ShelfRow } from '@/stories/ShelfRow';
import { GlowHeading } from '@/ui/GlowHeading';
import { InfoPage } from '@/ui/InfoPage';

const byId = new Map(stories.map((story) => [story.id, story]));
const skies = { bedtime: night, daytime: day } as const;

/** Lullumi's world by night and by day, each with a shelf of books ready to open. */
export function World() {
  return (
    <InfoPage title="Step into our world" wide>
      <Text role="body">{world.intro}</Text>
      {moodList.map((mood) => (
        <Stack key={mood} gap="3">
          <Image
            source={skies[mood]}
            style={styles.sky}
            contentFit="cover"
            accessibilityLabel={world[mood].picture}
          />
          <GlowHeading level="2" size="md">
            {world[mood].title}
          </GlowHeading>
          <Text role="body" tone="secondary">
            {world[mood].text}
          </Text>
          <ShelfRow
            name="Stories to open"
            books={worldBooks[mood].flatMap((id) => {
              const story = byId.get(id);
              return story ? [{ story }] : [];
            })}
          />
        </Stack>
      ))}
      <Inline justify="center">
        <Link href="/library" asChild>
          <Button tone="accent" variant="soft" size="lg">
            📚 See more stories
          </Button>
        </Link>
      </Inline>
    </InfoPage>
  );
}

const styles = StyleSheet.create({
  sky: { width: '100%', aspectRatio: 2.2, borderRadius: 20 },
});
