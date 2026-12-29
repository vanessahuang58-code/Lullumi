import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';

import { world, worldBooks, worldShelfSize } from '@/info/content';
import { moodList, stories } from '@/stories/catalog';
import { ShelfRow } from '@/stories/ShelfRow';
import { CloudCastle } from '@/ui/CloudCastle';
import { Galaxy } from '@/ui/Galaxy';
import { GlowHeading } from '@/ui/GlowHeading';
import { InfoPage } from '@/ui/InfoPage';

const byId = new Map(stories.map((story) => [story.id, story]));

/** Lullumi's world by night and by day, each with a shelf of books ready to open. */
export function World() {
  return (
    <InfoPage title="Step into our world" wide>
      <Text role="body">{world.intro}</Text>
      {moodList.map((mood) => (
        <Stack key={mood} gap="3">
          {mood === 'bedtime' ? (
            <Galaxy label={world.bedtime.picture} />
          ) : (
            <CloudCastle label={world.daytime.picture} />
          )}
          <GlowHeading level="2" size="md">
            {world[mood].title}
          </GlowHeading>
          <Text role="body" tone="secondary">
            {world[mood].text}
          </Text>
          <ShelfRow
            name="Stories to open"
            books={worldBooks[mood]
              .flatMap((id) => {
                const story = byId.get(id);
                return story ? [{ story }] : [];
              })
              .slice(0, worldShelfSize)}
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
