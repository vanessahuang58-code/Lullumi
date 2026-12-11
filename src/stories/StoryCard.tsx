import { Badge, Inline, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { moods, type Story } from './catalog';

/** A book on the shelf: its painted cover, title and what kind of story it is. */
export function StoryCard({
  story,
  style,
}: {
  readonly story: Story;
  /** Sizes the card; the cover fills its width. */
  readonly style?: StyleProp<ViewStyle>;
}) {
  const mood = moods[story.mood];
  return (
    <Stack gap="2" style={style}>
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
          {`${mood.icon} ${mood.label}`}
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
