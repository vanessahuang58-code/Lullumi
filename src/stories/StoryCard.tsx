import { Badge, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { moodLabel, moodsOf, type Mood, type Story } from './catalog';

/**
 * A book on the shelf: its cover, title, what happens and what kind of story
 * it is. A tap opens it, at `href` when it isn't one of the library's books, and to be read
 * for the `mood` of the shelf it stands on. Its parent sets the width; the cover fills it.
 */
export function StoryCard({
  story,
  mood,
  href = { pathname: '/read', params: { book: story.id, mood } },
}: {
  readonly story: Story;
  readonly mood?: Mood;
  readonly href?: Href;
}) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={`Open ${story.title}`}>
        <Stack gap="2">
          <Image
            source={story.cover}
            style={styles.cover}
            accessibilityLabel={`Cover of ${story.title}`}
            accessibilityRole="image"
          />
          <Text role="label" numberOfLines={2}>
            {story.title}
          </Text>
          {story.blurb ? (
            <Text role="caption" tone="secondary">
              {story.blurb}
            </Text>
          ) : null}
          <Inline gap="2" wrap="wrap">
            {moodsOf(story).map((kind) => (
              <Badge
                key={kind}
                tone={kind === 'bedtime' ? 'accent' : 'neutral'}
                variant="soft"
                size="sm"
              >
                {moodLabel(kind)}
              </Badge>
            ))}
            <Text role="caption" tone="secondary">
              {story.pages} pages
            </Text>
          </Inline>
        </Stack>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  cover: { width: '100%', aspectRatio: 3 / 4, borderRadius: 18 },
});
