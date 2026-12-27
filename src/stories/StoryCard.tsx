import { Badge, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Link, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import { useWide } from '@/ui/wide';

import { moodLabel, type Story } from './catalog';

/**
 * A book on the shelf: its cover, title, what happens and what kind of story
 * it is, in bigger words on a laptop. A tap opens it, at `href` when it isn't one
 * of the library's books. Its parent sets the width; the cover fills it.
 */
export function StoryCard({
  story,
  href = { pathname: '/read', params: { book: story.id } },
}: {
  readonly story: Story;
  readonly href?: Href;
}) {
  const wide = useWide();
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={`Open ${story.title}`}>
        <Stack gap="2">
          <Image
            source={story.cover}
            style={styles.cover}
            accessibilityLabel={`Cover of ${story.title}`}
          />
          <Text role="label" numberOfLines={wide ? undefined : 2} style={wide && styles.bigTitle}>
            {story.title}
          </Text>
          {story.blurb ? (
            <Text role={wide ? 'body' : 'caption'} tone="secondary">
              {story.blurb}
            </Text>
          ) : null}
          <Inline gap="2" wrap="wrap">
            <Badge
              tone={story.mood === 'bedtime' ? 'accent' : 'neutral'}
              variant="soft"
              size={wide ? 'md' : 'sm'}
            >
              {moodLabel(story.mood)}
            </Badge>
            <Text role={wide ? 'body' : 'caption'} tone="secondary">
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
  bigTitle: { fontSize: 20, lineHeight: 26, fontWeight: 700 },
});
