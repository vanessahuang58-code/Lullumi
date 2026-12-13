import { Badge, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { moodLabel, type Story } from './catalog';

/**
 * A book on the shelf: its painted cover, title, what happens and what kind of
 * story it is. A book that can be read opens on a tap. Its parent sets the
 * width; the cover fills it.
 */
export function StoryCard({ story }: { readonly story: Story }) {
  if (!story.readable) return <BookFace story={story} />;
  return (
    <Link href={{ pathname: '/read', params: { book: story.id } }} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={`Open ${story.title}`}>
        <BookFace story={story} />
      </Pressable>
    </Link>
  );
}

function BookFace({ story }: { readonly story: Story }) {
  return (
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
        <Badge tone={story.mood === 'bedtime' ? 'accent' : 'neutral'} variant="soft" size="sm">
          {moodLabel(story.mood)}
        </Badge>
        <Text role="caption" tone="secondary">
          {story.pages} pages
        </Text>
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  cover: { width: '100%', aspectRatio: 3 / 4, borderRadius: 18 },
});
