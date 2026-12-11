import { Badge, Inline, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { moodLabel, type Story } from './catalog';

/**
 * A book on the shelf: its painted cover, title and what kind of story it is.
 * Its parent sets the width; the cover fills it.
 */
export function StoryCard({ story }: { readonly story: Story }) {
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
