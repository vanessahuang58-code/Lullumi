import { Badge, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { moodLabel, type Story } from './catalog';
import { Sticker } from './Sticker';

/**
 * A book on the shelf: its cover, title, what happens and what kind of story
 * it is. A tap opens it. Its parent sets the width; the cover fills it.
 */
export function StoryCard({ story }: { readonly story: Story }) {
  return (
    <Link href={{ pathname: '/read', params: { book: story.id } }} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={`Open ${story.title}`}>
        <Stack gap="2">
          <View>
            <Image
              source={story.cover}
              style={styles.cover}
              accessibilityLabel={`Cover of ${story.title}`}
              accessibilityRole="image"
            />
            {story.sticker ? <Sticker glyph={story.sticker} size="sm" /> : null}
          </View>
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
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  cover: { width: '100%', aspectRatio: 3 / 4, borderRadius: 18 },
});
