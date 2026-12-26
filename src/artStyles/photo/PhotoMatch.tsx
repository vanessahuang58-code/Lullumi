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
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { choosePhoto, takePhoto } from '@/photo/photo';
import { paintedPages } from '@/reader/paintedPages';
import { stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { GrownUpQuestion } from '@/ui/GrownUpQuestion';

import type { ArtStyle } from '../catalog';
import { stylePicture } from '../samples';
import { type Material, materials } from './materials';
import { newLook, type NewLook } from './newLook';
import PhotoReader from './PhotoReader';
import { alikeFrom, type PhotoReading } from './read';

interface Props {
  /** The styles that may be used for the story. */
  readonly styles: readonly ArtStyle[];
  readonly onPick: (number: number) => void;
  readonly onNewLook: (look: NewLook) => void;
}

const aboutPhoto =
  'We only look at how the page is painted: its colors, lines and light. The photo stays on this device and is gone when you close this. We never copy a book’s characters or drawings.';

/**
 * "Match a book you love": a grown-up takes a photo of a picture book page, and gets the
 * library's looks that are most alike. When none is close, the photo becomes a new look.
 */
export function PhotoMatch(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="accent" onPress={() => setOpen(true)} style={styles.start}>
        📷 Match a book you love
      </Button>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Content size="lg">
          <Stack gap="4">
            <Dialog.Title>Match a book you love</Dialog.Title>
            {/* Closing it drops the photo and everything read from it. */}
            {open ? <Steps {...props} onDone={() => setOpen(false)} /> : null}
            <Button variant="ghost" tone="neutral" onPress={() => setOpen(false)}>
              Close
            </Button>
          </Stack>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}

function Steps({ onDone, ...props }: Props & { readonly onDone: () => void }) {
  const [grownUp, setGrownUp] = useState(false);
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const [reading, setReading] = useState<PhotoReading | undefined>(undefined);
  const [failed, setFailed] = useState(false);

  if (!grownUp) return <GrownUpQuestion onPass={() => setGrownUp(true)} />;

  async function get(from: () => Promise<string | undefined>) {
    setFailed(false);
    try {
      const next = await from();
      if (!next || next === photo) return;
      setReading(undefined);
      setPhoto(next);
    } catch (error) {
      console.warn('Could not get a photo', error);
      setFailed(true);
    }
  }

  return (
    <Stack gap="4">
      {photo ? null : (
        <Text role="body">
          Find a page you love and fill the whole photo with its picture. Good light helps.
        </Text>
      )}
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
      {failed ? (
        <Text role="body" tone="secondary" testID="photo-failed">
          🦊 Lumi couldn’t see that photo. Please try another one.
        </Text>
      ) : null}
      {photo && !failed && !reading ? (
        <Inline gap="3" align="center">
          <Spinner size="sm" />
          <Text role="body">Looking at the colors and brush strokes…</Text>
          <PhotoReader
            photo={photo}
            onRead={async (next) => setReading(next)}
            onFail={async () => {
              setPhoto(undefined);
              setFailed(true);
            }}
            dom={{ style: styles.hidden }}
          />
        </Inline>
      ) : null}
      {photo && reading ? (
        <Found key={photo} photo={photo} reading={reading} {...props} onDone={onDone} />
      ) : null}
    </Stack>
  );
}

const shownStyles = 3;
const shownBooks = 2;

interface FoundProps extends Props {
  readonly photo: string;
  readonly reading: PhotoReading;
  readonly onDone: () => void;
}

/** The library's closest looks, then a new look; the new one leads when nothing is close. */
function Found({ photo, reading, styles: allowed, onPick, onNewLook, onDone }: FoundProps) {
  const byNumber = new Map(allowed.map((s) => [s.number, s]));
  const alike = reading.styles.filter(({ fit }) => fit >= alikeFrom);
  const close = alike.flatMap(({ id }) => byNumber.get(id) ?? []).slice(0, shownStyles);
  const books = reading.books
    .filter(({ id, fit }) => fit >= alikeFrom && paintedPages.has(id))
    .flatMap(({ id }) => stories.find((s) => s.id === id) ?? [])
    .slice(0, shownBooks);
  const [making, setMaking] = useState(close.length === 0);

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
            : alike.length
              ? 'Our closest look doesn’t suit this kind of story, so here is a new one.'
              : 'Nothing we have is close enough, so here is a brand-new look.'}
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
              <StylePictureOrColors style={style} />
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
      {making ? (
        <MakeLook
          reading={reading}
          onUse={(look) => {
            onNewLook(look);
            onDone();
          }}
        />
      ) : (
        <Button variant="ghost" tone="accent" onPress={() => setMaking(true)}>
          Not quite it? Make a new look
        </Button>
      )}
    </Stack>
  );
}

function StylePictureOrColors({ style }: { readonly style: ArtStyle }) {
  const picture = stylePicture(style.number);
  return (
    // A bundled picture carries its own size, so it is given this square's size outright.
    <View style={styles.square}>
      {picture ? (
        <Image source={picture} style={styles.fill} resizeMode="contain" />
      ) : (
        <Swatches palette={style.palette} style={styles.fill} />
      )}
    </View>
  );
}

export function Swatches({
  palette,
  style,
}: {
  readonly palette: readonly string[];
  readonly style?: object;
}) {
  return (
    <View style={[styles.swatches, style]}>
      {palette.map((color) => (
        <View key={color} style={[styles.swatch, { backgroundColor: color }]} />
      ))}
    </View>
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
  start: { alignSelf: 'flex-start' },
  shrink: { flexShrink: 1 },
  hidden: { width: 1, height: 1, opacity: 0 },
  photo: { width: 96, height: 96, borderRadius: 12, borderWidth: 2, borderColor: brand.violet },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { flexGrow: 1, flexBasis: 140, maxWidth: 220, overflow: 'hidden' },
  square: { aspectRatio: 1 },
  fill: { width: '100%', height: '100%' },
  words: { padding: 10 },
  swatches: { flexDirection: 'row', overflow: 'hidden' },
  swatch: { flex: 1 },
  strip: { height: 48, borderRadius: 12 },
});
