import { Button, Inline, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';

import { exampleBooks } from '@/info/content';
import { Bookshelf } from '@/stories/Bookshelf';
import { stories } from '@/stories/catalog';
import { InfoPage } from '@/ui/InfoPage';

const examples = stories.filter((story) => exampleBooks.includes(story.id));

/** A few books that show what Lullumi's stories are like, each ready to open. */
export function Examples() {
  return (
    <InfoPage title="Examples of stories">
      <Text role="body" tone="secondary">
        Tap a book to read it.
      </Text>
      <Bookshelf stories={examples} />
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
