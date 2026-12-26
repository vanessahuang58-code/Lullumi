import { a11yState, Button, Card, Heading, Input, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';

import type { ArtStyle } from './catalog';
import type { Ranked } from './recommend';
import { stylePicture } from './samples';

interface Props {
  /** The best fits for the story, best first. */
  readonly top: readonly Ranked<ArtStyle>[];
  /** Every other style that may be used for it, best first. */
  readonly more: readonly Ranked<ArtStyle>[];
  /** The picked style's number; nothing picked means the best fit. */
  readonly picked: number | undefined;
  readonly onPick: (number: number | undefined) => void;
}

/**
 * "Pick a look": the styles that fit the story best, with every other one a tap away, so
 * nobody scrolls through the whole catalog.
 */
export function StylePicker({ top, more, picked, onPick }: Props) {
  const [showMore, setShowMore] = useState(false);
  const [search, setSearch] = useState('');
  const words = search.trim().toLowerCase();
  const found = words
    ? more.filter(({ style }) =>
        `${style.name} ${style.look} ${style.group}`.toLowerCase().includes(words),
      )
    : more;

  const card = ({ style, why }: Ranked<ArtStyle>, rank?: number) => (
    <StyleCard
      key={style.number}
      style={style}
      why={why}
      rank={rank}
      picked={style.number === picked}
      onPress={() => onPick(style.number === picked ? undefined : style.number)}
    />
  );

  return (
    <Stack gap="3">
      <Stack gap="1">
        <Text role="label" nativeID="story-look">
          Pick a look for the pictures
        </Text>
        <Text role="bodySm" tone="secondary">
          The {top.length} styles that fit this story best. Nothing picked? We use the best fit.
        </Text>
      </Stack>
      <View
        style={styles.grid}
        accessibilityRole="radiogroup"
        accessibilityLabelledBy="story-look"
        testID="style-picks"
      >
        {top.map((r, i) => card(r, i))}
      </View>
      {more.length ? (
        showMore ? (
          <Stack gap="3" testID="more-styles">
            <Heading level="3" size="sm">
              All other styles that suit this story
            </Heading>
            <Input
              value={search}
              onChangeText={setSearch}
              placeholder="Search styles, like crayon, comic or glow"
              accessibilityLabel="Search styles"
              autoComplete="off"
            />
            <View
              style={styles.grid}
              accessibilityRole="radiogroup"
              accessibilityLabel="More styles"
            >
              {found.map((r) => card(r))}
            </View>
            {found.length ? null : (
              <Text role="bodySm" tone="secondary">
                No style matches that. Try another word.
              </Text>
            )}
          </Stack>
        ) : (
          <Button variant="soft" tone="accent" onPress={() => setShowMore(true)}>
            {`See more styles (${more.length})`}
          </Button>
        )
      ) : null}
    </Stack>
  );
}

interface CardProps {
  readonly style: ArtStyle;
  readonly why: readonly string[];
  /** Its place among the best fits, from 0; none under "See more". */
  readonly rank: number | undefined;
  readonly picked: boolean;
  readonly onPress: () => void;
}

function StyleCard({ style, why, rank, picked, onPress }: CardProps) {
  const picture = stylePicture(style.number);
  const [a, b, c, d] = style.palette;
  return (
    <Card
      interactive="true"
      padding="0"
      radius="lg"
      style={[styles.card, picked && styles.picked]}
      accessibilityRole="radio"
      accessibilityLabel={`${style.name}. ${style.look}`}
      {...a11yState({ checked: picked })}
      onPress={onPress}
      testID={`style-${style.number}`}
    >
      <View style={[styles.art, { backgroundColor: b ?? brand.violet }]}>
        {picture ? (
          <Image source={{ uri: picture }} style={StyleSheet.absoluteFill} resizeMode="cover" />
        ) : (
          // Until a style's sample is painted, a little splash of its own colours.
          <>
            <View style={[styles.blob, styles.blobA, { backgroundColor: a }]} />
            <View style={[styles.blob, styles.blobB, { backgroundColor: c }]} />
            <View style={[styles.blob, styles.blobC, { backgroundColor: d }]} />
          </>
        )}
        {rank === undefined ? null : (
          <Text role="bodySm" style={styles.badge}>
            {rank === 0 ? 'Best fit' : `#${rank + 1}`}
          </Text>
        )}
        {picked ? (
          <Text role="bodySm" style={[styles.badge, styles.check]}>
            ✓ Picked
          </Text>
        ) : null}
      </View>
      <Stack gap="1" style={styles.words}>
        <Heading level="4" size="sm">
          {style.name}
        </Heading>
        <Text role="bodySm" tone="secondary">
          {style.look}
        </Text>
        {why.length ? (
          <Text role="bodySm" tone="accent">
            {because(why)}
          </Text>
        ) : null}
      </Stack>
    </Card>
  );
}

/** "feels sleepy, calm · good for bedtime": why a style fits, the way a parent would say it. */
function because(why: readonly string[]): string {
  return why
    .slice(0, 2)
    .map((w) =>
      w
        .replace(/^feels /, 'Feels ')
        .replace(/^suits /, 'good for ')
        .replace('calm enough for bedtime', 'calm for bedtime'),
    )
    .join(' · ');
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { flexGrow: 1, flexBasis: 160, maxWidth: 260, overflow: 'hidden' },
  picked: { borderWidth: 3, borderColor: brand.violet },
  art: { aspectRatio: 4 / 3, overflow: 'hidden' },
  blob: { position: 'absolute', borderRadius: 999 },
  blobA: { width: '45%', aspectRatio: 1, left: '5%', top: '6%' },
  blobB: { width: '50%', aspectRatio: 1, right: '3%', top: '32%' },
  blobC: { width: '60%', aspectRatio: 1, left: '12%', top: '62%' },
  badge: {
    position: 'absolute',
    left: 8,
    top: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(20, 16, 50, 0.75)',
    color: '#ffffff',
  },
  check: { left: undefined, right: 8 },
  words: { padding: 12 },
});
