import {
  a11yState,
  Button,
  Card,
  Dialog,
  Heading,
  Inline,
  Spinner,
  Stack,
  Text,
  Tooltip,
} from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { GrownUpQuestion } from '@/family/GrownUpQuestion';
import { choosePhoto, takePhoto } from '@/photo/photo';
import { paintedPages } from '@/reader/paintedPages';
import { stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';

import { stylePicture } from '../samples';
import { Swatches } from '../Swatches';
import { type Material, materials } from './materials';
import { newLook, type NewLook } from './newLook';
import type { PhotoMatchProps } from './PhotoMatch';
import type { PhotoReading } from './read';
import { readPhoto } from './readPhoto';

const aboutPhoto =
  'We only look at how the page is painted: its colors, lines and light. The photo stays on this device and is gone when you close this. For a new look, our painter gets only its colors and a few words, never the photo. We never copy a book’s characters or drawings.';

/**
 * "Match a book you love": a grown-up takes a photo of a picture book page, and gets the
 * library's looks that are most alike. When none is close, the photo becomes a new look.
 */
export function PhotoMatch(props: PhotoMatchProps) {
  const [open, setOpen] = useState(false);
  const { height } = useWindowDimensions();
  return (
    <>
      <Button variant="soft" tone="accent" onPress={() => setOpen(true)} style={styles.start}>
        📷 Match a book you love
      </Button>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Content size="lg" style={{ maxHeight: height - 24 }}>
          {/* The answer can be taller than a phone. The margin keeps the glow round buttons whole. */}
          <ScrollView style={styles.scroll} contentContainerStyle={styles.inside}>
            <Stack gap="4">
              <Dialog.Title>Match a book you love</Dialog.Title>
              {/* Closing it drops the photo and everything read from it. */}
              {open ? <Steps {...props} onDone={() => setOpen(false)} /> : null}
              <Button variant="ghost" tone="neutral" onPress={() => setOpen(false)}>
                Close
              </Button>
            </Stack>
          </ScrollView>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}

/** The photo in hand, and what was read from it once that is done. */
interface Shot {
  readonly photo: string;
  readonly reading?: PhotoReading;
}

function Steps({ onDone, ...props }: PhotoMatchProps & { readonly onDone: () => void }) {
  const [grownUp, setGrownUp] = useState(false);
  const [shot, setShot] = useState<Shot | 'failed' | undefined>(undefined);

  /** Picks are numbered as they start; `shown` is the one on screen, and older ones are dropped. */
  const started = useRef(0);
  const shown = useRef(0);

  const { photo, reading } = typeof shot === 'object' ? shot : {};

  if (!grownUp) return <GrownUpQuestion about={aboutPhoto} onPass={() => setGrownUp(true)} />;

  async function get(from: () => Promise<string | undefined>) {
    const turn = ++started.current;
    try {
      const next = await from();
      // Called off: the photo that is there stays, also while it is being read.
      if (!next || turn < shown.current) return;
      shown.current = turn;
      setShot({ photo: next });
      const read = await readPhoto(next);
      if (turn === shown.current) setShot({ photo: next, reading: read });
    } catch (error) {
      console.warn('Could not read a photo', error);
      if (turn < shown.current) return;
      shown.current = turn;
      setShot('failed');
    }
  }

  return (
    <Stack gap="4">
      {photo ? null : <Text role="body">Fill the whole photo with a page you love.</Text>}
      <Inline gap="3" wrap="wrap">
        <Button
          tone="accent"
          variant={photo ? 'soft' : 'solid'}
          onPress={() => void get(takePhoto)}
        >
          {photo ? '📷 Take another' : '📷 Take a photo'}
        </Button>
        <Button tone="accent" variant="soft" onPress={() => void get(choosePhoto)}>
          🖼️ Choose a photo
        </Button>
      </Inline>
      <Tooltip.Root>
        <Tooltip.Trigger accessibilityHint={aboutPhoto} style={styles.start}>
          <Text role="bodySm" tone="secondary">
            🔒 Your photo stays here ⓘ
          </Text>
        </Tooltip.Trigger>
        <Tooltip.Content>{aboutPhoto}</Tooltip.Content>
      </Tooltip.Root>
      {shot === 'failed' ? (
        <Text role="body" tone="secondary" testID="photo-failed">
          🦊 Lumi couldn’t see that photo. Please try another one.
        </Text>
      ) : null}
      {photo && !reading ? (
        <Inline gap="3" align="center">
          <Spinner size="sm" />
          <Text role="body">Looking at the colors and brush strokes…</Text>
        </Inline>
      ) : null}
      {photo && reading ? (
        <Found photo={photo} reading={reading} {...props} onDone={onDone} />
      ) : null}
    </Stack>
  );
}

const shownStyles = 3;
const shownBooks = 2;

interface FoundProps extends PhotoMatchProps {
  readonly photo: string;
  readonly reading: PhotoReading;
  readonly onDone: () => void;
}

/** The library's closest looks, then a new look; the new one leads when nothing is close. */
function Found({ photo, reading, styles: allowed, onPick, onDone }: FoundProps) {
  const byNumber = new Map(allowed.map((s) => [s.number, s]));
  const close = reading.styles.flatMap((n) => byNumber.get(n) ?? []).slice(0, shownStyles);
  const books = reading.books
    .filter((id) => paintedPages.has(id))
    .flatMap((id) => stories.find((s) => s.id === id) ?? [])
    .slice(0, shownBooks);
  const [asked, setAsked] = useState(false);

  return (
    <Stack gap="4">
      <Inline gap="3" align="center" wrap="nowrap">
        <Image
          source={{ uri: photo }}
          style={styles.photo}
          resizeMode="cover"
          accessibilityLabel="Your photo"
        />
        <Heading level="3" size="sm" style={styles.shrink} testID="photo-answer">
          {close.length
            ? 'We have looks like this! Tap the one you love.'
            : reading.styles.length
              ? 'Our closest look doesn’t suit this kind of story, so here is a new one.'
              : 'None of our looks is quite the same, so here is a brand-new one.'}
        </Heading>
      </Inline>
      {close.length ? (
        <View style={styles.row} testID="photo-styles">
          {close.map((style) => (
            <Card
              key={style.number}
              interactive="true"
              padding="0"
              radius="lg"
              style={styles.card}
              accessibilityRole="button"
              accessibilityLabel={`Use ${style.name}. ${style.look}`}
              onPress={() => {
                onPick(style.number);
                onDone();
              }}
            >
              {/* A bundled picture carries its own size, so it is given this square's outright. */}
              <View style={styles.square}>
                <Image
                  source={stylePicture(style.number)}
                  style={styles.fill}
                  resizeMode="contain"
                />
              </View>
              <Heading level="4" size="sm" style={styles.words}>
                {style.name}
              </Heading>
            </Card>
          ))}
        </View>
      ) : null}
      {books.length ? (
        <Stack gap="2" testID="photo-books">
          <Text role="label">Books in your library that look like it</Text>
          {books.map(({ id, title }) => (
            <Link key={id} href={{ pathname: '/read', params: { book: id } }} asChild>
              <Button variant="soft" tone="neutral" onPress={onDone} style={styles.start}>
                {`📖 ${title}`}
              </Button>
            </Link>
          ))}
        </Stack>
      ) : null}
      {asked || !close.length ? (
        <MakeLook
          reading={reading}
          onUse={(look) => {
            onPick(look);
            onDone();
          }}
        />
      ) : (
        <Button variant="ghost" tone="accent" onPress={() => setAsked(true)}>
          Not quite it? Make a new look
        </Button>
      )}
    </Stack>
  );
}

const guesses = 4;

/** A new look from the photo's own colors and light. The family says what it is made with. */
function MakeLook({
  reading,
  onUse,
}: {
  readonly reading: PhotoReading;
  readonly onUse: (look: NewLook) => void;
}) {
  const [material, setMaterial] = useState<Material>(reading.materials[0] ?? 'watercolor');
  const [all, setAll] = useState(false);
  const look = newLook(reading.colors, material);
  const shown = all ? reading.materials : reading.materials.slice(0, guesses);
  return (
    <Stack gap="3" testID="new-look">
      <Swatches palette={look.palette} style={styles.strip} />
      <Text role="label" nativeID="made-with">
        What does it look made with?
      </Text>
      <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabelledBy="made-with">
        {shown.map((m) => (
          <Button
            key={m}
            size="sm"
            tone="accent"
            variant={m === material ? 'solid' : 'soft'}
            accessibilityRole="radio"
            {...a11yState({ checked: m === material })}
            onPress={() => setMaterial(m)}
          >
            {materials[m].label}
          </Button>
        ))}
        {all ? null : (
          <Button size="sm" variant="ghost" tone="neutral" onPress={() => setAll(true)}>
            More…
          </Button>
        )}
      </View>
      <Text role="bodySm" tone="secondary" testID="new-look-words">
        {look.look}
      </Text>
      <Button tone="accent" size="lg" onPress={() => onUse(look)}>
        ✨ Use this new look
      </Button>
    </Stack>
  );
}

const styles = StyleSheet.create({
  scroll: { margin: -20 },
  inside: { padding: 20 },
  start: { alignSelf: 'flex-start' },
  shrink: { flexShrink: 1 },
  photo: { width: 96, height: 96, borderRadius: 12, borderWidth: 2, borderColor: brand.violet },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { flexGrow: 1, flexBasis: 140, maxWidth: 220, overflow: 'hidden' },
  square: { aspectRatio: 1 },
  fill: { width: '100%', height: '100%' },
  words: { padding: 10 },
  strip: { height: 48, borderRadius: 12 },
});
