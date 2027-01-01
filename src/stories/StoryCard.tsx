import { Badge, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { glowHere } from '@/ui/glowMarks';
import { Image } from '@/ui/Image';
import { Link, type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { moodLabel, moodsOf, type Story } from './catalog';
import { LockedCover } from './LockedCover';
import { spookyBooks } from './spooky';

/**
 * A book on the shelf: its cover, title, what happens and what kind of story
 * it is. A tap opens it, at `href` when it isn't one
 * of the library's books. Its parent sets the width; the cover fills it.
 */
export function StoryCard({
  story,
  href = { pathname: '/read', params: { book: story.id } },
  big = false,
}: {
  readonly story: Story;
  readonly href?: Href;
  /** For a wide book: bigger words. */
  readonly big?: boolean;
}) {
  const spooky = spookyBooks.has(story.id);
  return (
    // Pushed, so back leads to this shelf even when the book opens at the same path (/learn).
    <Link href={href} push asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={`Open ${story.title}`}>
        <Stack gap="2">
          <View {...glowHere}>
            <Image
              source={story.cover}
              style={styles.cover}
              accessibilityLabel={`Cover of ${story.title}`}
            />
            {spooky ? <LockedCover story={story} /> : null}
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
          <Inline
            gap="2"
            wrap={big ? 'wrap' : 'nowrap'}
            align={big ? 'center' : 'start'}
            style={!big && styles.stacked}
          >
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
            {spooky ? (
              <Badge tone="accent" variant="soft" size={big ? 'md' : 'sm'}>
                👻 Spooky
              </Badge>
            ) : null}
            <Text role={big ? 'body' : 'caption'} tone="secondary">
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
  stacked: { flexDirection: 'column' },
  bigTitle: { fontSize: 20, lineHeight: 26, fontWeight: 700 },
});
