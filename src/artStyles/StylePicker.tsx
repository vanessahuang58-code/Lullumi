import {
  a11yState,
  Button,
  Card,
  Dialog,
  Heading,
  Inline,
  Input,
  Stack,
  Text,
  Tooltip,
  useTheme,
} from '@reactive/silk-native';
import { type ComponentRef, useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { brand, lavender } from '@/theme/palette';
import { ClearableBox, clearRoom } from '@/ui/ClearableBox';

import type { ArtStyle } from './catalog';
import type { Look, NewLook } from './photo/newLook';
import { PhotoMatch } from './photo/PhotoMatch';
import type { Ranked } from './recommend';
import { stylePicture } from './samples';
import { Swatches } from './Swatches';

interface Props {
  /** The best fits for the story, best first. */
  readonly top: readonly Ranked<ArtStyle>[];
  /** Every other style that may be used for it, best first. */
  readonly more: readonly Ranked<ArtStyle>[];
  /** Nothing picked means the best fit. */
  readonly picked: Look | undefined;
  readonly onPick: (look: Look | undefined) => void;
}

/** Families spell colours both ways; search treats them the same. */
const spelling = (text: string) =>
  text
    .toLowerCase()
    .replace(/colour/g, 'color')
    .replace(/grey/g, 'gray');

const aboutLooks =
  'The styles that fit this story best, best first. Nothing picked? The story gets its best fit. Bedtime stories only get calm night styles.';

/**
 * "Pick a look": the styles that fit the story best in one row, with every other one a tap
 * away, so nobody scrolls through the whole catalog.
 */
export function StylePicker({ top, more, picked, onPick }: Props) {
  const [showMore, setShowMore] = useState(false);
  const [search, setSearch] = useState('');
  // The style picked from a photo, which then leads the row: it can be any of them, and the
  // family should see that their tap picked it.
  const [matched, setMatched] = useState<Look | undefined>(undefined);
  const rowView = useRef<ComponentRef<typeof ScrollView>>(null);
  // A pick from "See more" stays in sight in the row, so it is never chosen but hidden.
  const pickedMore = more.find((r) => r.style.number === picked);
  const all = pickedMore ? [...top, pickedMore] : top;
  const leads = ({ style }: Ranked<ArtStyle>) => style.number === picked && picked === matched;
  const row = [...all.filter(leads), ...all.filter((r) => !leads(r))];
  const rest = pickedMore ? more.filter((r) => r !== pickedMore) : more;
  const words = spelling(search.trim());
  const found = words
    ? [...top, ...more].filter(({ style }) =>
        spelling(`${style.name} ${style.look} ${style.group}`).includes(words),
      )
    : rest;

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
      <Tooltip.Root>
        <Tooltip.Trigger accessibilityHint={aboutLooks} style={styles.trigger}>
          <Text role="label" nativeID="story-look">
            🎨 Pick a look ⓘ
          </Text>
        </Tooltip.Trigger>
        <Tooltip.Content>{aboutLooks}</Tooltip.Content>
      </Tooltip.Root>
      <ScrollView
        ref={rowView}
        horizontal
        contentContainerStyle={styles.row}
        accessibilityRole="radiogroup"
        accessibilityLabelledBy="story-look"
        testID="style-picks"
      >
        {typeof picked === 'object' ? (
          <NewLookCard look={picked} onDrop={() => onPick(undefined)} />
        ) : null}
        {row.map((r) => card(r, top.includes(r) ? top.indexOf(r) : undefined))}
      </ScrollView>
      <PhotoMatch
        styles={[...top, ...more].map((r) => r.style)}
        onPick={(look) => {
          setMatched(look);
          onPick(look);
          rowView.current?.scrollTo({ x: 0, animated: false });
        }}
      />
      {more.length ? (
        showMore ? (
          <Stack gap="3" testID="more-styles">
            <Inline gap="3" align="center" justify="between" wrap="wrap">
              <Heading level="3" size="sm">
                All other styles that suit this story
              </Heading>
              <Button variant="ghost" tone="neutral" onPress={() => setShowMore(false)}>
                Show fewer
              </Button>
            </Inline>
            <ClearableBox
              label="Clear the search"
              filled={search !== ''}
              onClear={() => setSearch('')}
            >
              <Input
                style={styles.search}
                value={search}
                onChangeText={setSearch}
                placeholder="Search styles, like crayon, comic or glow"
                accessibilityLabel="Search styles"
                autoComplete="off"
              />
            </ClearableBox>
            {found.length ? null : (
              <Text role="body">Nothing by that name. Do you like one of these?</Text>
            )}
            <View
              style={styles.grid}
              accessibilityRole="radiogroup"
              accessibilityLabel="More styles"
            >
              {(found.length ? found : top.slice(0, 4)).map((r) => card(r))}
            </View>
          </Stack>
        ) : (
          <Button
            variant="soft"
            tone="accent"
            onPress={() => setShowMore(true)}
            style={styles.trigger}
          >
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
  const [big, setBig] = useState(false);
  const byDay = useTheme().theme.colorScheme === 'light';
  const [a, b, c, d] = style.palette;
  return (
    <>
      <Card
        interactive="true"
        padding="0"
        radius="lg"
        style={[
          styles.card,
          byDay && styles.mist,
          picked && styles.picked,
          byDay && picked && styles.pickedByDay,
        ]}
        accessibilityRole="radio"
        accessibilityLabel={`${style.name}. ${style.look}`}
        {...a11yState({ checked: picked })}
        onPress={onPress}
        testID={`style-${style.number}`}
      >
        <View style={[styles.art, { backgroundColor: b ?? brand.violet }]}>
          {picture ? (
            // The whole picture, never a cropped corner: a bundled picture carries its own size,
            // so it is given the card's size outright.
            <Image source={picture} style={styles.picture} resizeMode="contain" />
          ) : (
            // Until a style's sample is painted, a little splash of its own colours.
            <>
              <View style={[styles.blob, styles.blobA, { backgroundColor: a }]} />
              <View style={[styles.blob, styles.blobB, { backgroundColor: c }]} />
              <View style={[styles.blob, styles.blobC, { backgroundColor: d }]} />
            </>
          )}
          {rank === undefined ? null : (
            <Text role="bodySm" style={[styles.badge, styles.rank]}>
              {rank === 0 ? 'Best fit' : `#${rank + 1}`}
            </Text>
          )}
          {picked ? (
            <Text role="bodySm" style={[styles.badge, styles.check]}>
              ✓ Picked
            </Text>
          ) : null}
          {picture ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`See the ${style.name} picture big`}
              onPress={() => setBig(true)}
              style={styles.zoom}
              testID={`style-${style.number}-big`}
            >
              <Text role="bodySm" style={styles.zoomText}>
                🔍 See it big
              </Text>
            </Pressable>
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
      {picture ? (
        <Dialog.Root open={big} onOpenChange={setBig}>
          <Dialog.Content size="lg">
            <Stack gap="3">
              <Dialog.Title>{style.name}</Dialog.Title>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close the big picture"
                onPress={() => setBig(false)}
              >
                <View style={styles.bigPicture}>
                  <Image source={picture} style={styles.picture} resizeMode="contain" />
                </View>
              </Pressable>
              <Text role="bodySm" tone="secondary">
                {style.look}
              </Text>
              <Button variant="soft" onPress={() => setBig(false)}>
                Close
              </Button>
            </Stack>
          </Dialog.Content>
        </Dialog.Root>
      ) : null}
    </>
  );
}

/** The look made from the family's photo, picked until they tap it or pick a style. */
function NewLookCard({ look, onDrop }: { readonly look: NewLook; readonly onDrop: () => void }) {
  const byDay = useTheme().theme.colorScheme === 'light';
  return (
    <Card
      interactive="true"
      padding="0"
      radius="lg"
      style={[styles.card, styles.picked, byDay && styles.pickedByDay]}
      accessibilityRole="radio"
      accessibilityLabel={`Your new look. ${look.look}`}
      {...a11yState({ checked: true })}
      onPress={onDrop}
      testID="picked-new-look"
    >
      <View style={styles.art}>
        <Swatches palette={look.palette} style={styles.picture} />
        <Text role="bodySm" style={[styles.badge, styles.check]}>
          ✓ Picked
        </Text>
      </View>
      <Stack gap="1" style={styles.words}>
        <Heading level="4" size="sm">
          Your new look
        </Heading>
        <Text role="bodySm" tone="secondary">
          {look.look}
        </Text>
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
  search: { paddingRight: clearRoom },
  trigger: { alignSelf: 'flex-start' },
  row: { gap: 12, paddingBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: 240, overflow: 'hidden' },
  picked: { borderWidth: 3, borderColor: brand.violet },
  // By day the story maker is lavender.
  mist: { backgroundColor: lavender.mist, borderColor: lavender.edge },
  pickedByDay: { backgroundColor: lavender.picked },
  // Square, like the painted samples, so the whole picture fills the card.
  art: { aspectRatio: 1, overflow: 'hidden' },
  picture: { width: '100%', height: '100%' },
  bigPicture: { width: '100%', maxWidth: 560, aspectRatio: 1, alignSelf: 'center' },
  zoom: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(20, 16, 50, 0.75)',
  },
  zoomText: { color: '#ffffff' },
  blob: { position: 'absolute', borderRadius: 999 },
  blobA: { width: '45%', aspectRatio: 1, left: '5%', top: '6%' },
  blobB: { width: '50%', aspectRatio: 1, right: '3%', top: '32%' },
  blobC: { width: '60%', aspectRatio: 1, left: '12%', top: '62%' },
  badge: {
    position: 'absolute',
    top: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: 'rgba(20, 16, 50, 0.75)',
    color: '#ffffff',
  },
  rank: { left: 8 },
  check: { right: 8 },
  words: { padding: 12 },
});
