import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';

import { exampleBooks, world } from '@/info/content';
import { moodList, stories } from '@/stories/catalog';
import { ShelfRow } from '@/stories/ShelfRow';
import { CloudCastle } from '@/ui/CloudCastle';
import { Galaxy } from '@/ui/Galaxy';
import { GlowHeading } from '@/ui/GlowHeading';
import { InfoPage } from '@/ui/InfoPage';

const examples = stories.filter((story) => exampleBooks.includes(story.id));

/** Lullumi's world by night and by day, each with a few books ready to open. */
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
            books={examples.filter((story) => story.mood === mood).map((story) => ({ story }))}
          />
        </Stack>
      ))}
      <Inline justify="center">
        <Link href="/library" asChild>
          <Button tone="accent" variant="soft" size="lg">
            📚 See every story
          </Button>
        </Link>
      </Inline>
    </InfoPage>
  );
}
