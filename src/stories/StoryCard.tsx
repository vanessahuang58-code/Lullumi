import { Badge, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { glowHere } from '@/ui/glowMarks';
import { Image } from '@/ui/Image';
import { Link, type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';

import { moodLabel, moodsOf, type Story } from './catalog';

/**
 * A book on the shelf: its cover, title, what happens and what kind of story
 * it is. A tap opens it, at `href` when it isn't one
 * of the library's books. Its parent sets the width; the cover fills it.
 */
export function StoryCard({
  story,
  href = { pathname: '/read', params: { book: story.id } },
  wakesAt,
  big = false,
}: {
  readonly story: Story;
  readonly href?: Href;
  /** For a book that sleeps now, which doesn't open: when it wakes up, such as "6 am". */
  readonly wakesAt?: string;
  /** For a wide book: bigger words. */
  readonly big?: boolean;
}) {
  const card = (
    <Stack gap="2">
      <View {...(wakesAt ? {} : glowHere)}>
        <Image
          source={story.cover}
          style={[styles.cover, wakesAt !== undefined && styles.asleep]}
          accessibilityLabel={`Cover of ${story.title}`}
        />
        {wakesAt ? (
          <View style={styles.sleepTag}>
            <Text role="caption" style={styles.sleepWords}>
              💤 Wakes at {wakesAt}
            </Text>
          </View>
        ) : null}
      </View>
      <Text role="label" style={big && styles.bigTitle}>
        {story.title}
      </Text>
      {story.blurb ? (
        <Text role={big ? 'body' : 'caption'} tone="secondary">
          {story.blurb}
        </Text>
      ) : null}
      {/* One under the other in a narrow book, where "10 pages" wouldn't fit beside the kind. */}
      <Inline gap="2" wrap="nowrap" align={big ? 'center' : 'start'} style={!big && styles.stacked}>
        {moodsOf(story).map((kind) => (
          <Badge
            key={kind}
            tone={kind === 'bedtime' ? 'accent' : 'neutral'}
            variant="soft"
            size={big ? 'md' : 'sm'}
          >
            {moodLabel(kind)}
          </Badge>
        ))}
        <Text role={big ? 'body' : 'caption'} tone="secondary">
          {story.pages} pages
        </Text>
      </Inline>
    </Stack>
  );
  if (wakesAt) return card;
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={`Open ${story.title}`}>
        {card}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  cover: { width: '100%', aspectRatio: 3 / 4, borderRadius: 18 },
  asleep: { opacity: 0.45 },
  sleepTag: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 8,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: brand.barGlass,
  },
  sleepWords: { color: brand.moonlight, fontWeight: 700, textAlign: 'center' },
  stacked: { flexDirection: 'column' },
  bigTitle: { fontSize: 20, lineHeight: 26, fontWeight: 700 },
});
