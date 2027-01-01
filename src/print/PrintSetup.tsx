import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button, Inline, Stack, Text, Tooltip } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Suspense, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getAvatarLook } from '@/avatar/look';
import { useHeroLayers } from '@/heroes/HeroCast';
import type { Book, Picture } from '@/reader/books';
import { scenes } from '@/reader/starring';
import { savedStickerLook } from '@/reader/stickerLayers';
import type { StoryVersion } from '@/stories/starter/reading';
import { paper } from '@/theme/palette';
import { Choices } from '@/ui/Choices';
import { GlowHeading } from '@/ui/GlowHeading';
import { Page } from '@/ui/Page';

import { getPrintedPicture, type PictureToPrint } from './endpoints';
import { printBook } from './printBook';
import {
  defaultPrintOptions,
  pagePicture,
  printedPictures,
  pictureStyles,
  printedPages,
  sheetLayouts,
  toSides,
  type PictureStyle,
  type PrintedPage,
  type PrintOptions,
  type SheetLayout,
} from './printedBook';

const layoutOptions = Object.entries(sheetLayouts).map(([value, layout]) => ({
  value: value as SheetLayout,
  text: layout.label,
}));

const pictureOptions = Object.entries(pictureStyles).map(([value, text]) => ({
  value: value as PictureStyle,
  text,
}));

/** The preview sheet's height at most, in points; its width follows the paper's shape. */
const sheetHeight = 440;

const aboutPictures =
  'For full color, pick Color in the printer window. A page whose picture showed earlier gets a ' +
  'frame for your child to draw in.';

/** From the printer window to a finished folded book. */
const foldingSteps = (printerSetting: string) =>
  [
    `1. In the printer window, ${printerSetting}.`,
    '2. Keep the sheets in order, with the cover sheet on top, facing you.',
    '3. Fold the whole stack in half, away from you, so the cover stays on the outside.',
    '4. Staple along the fold.',
  ].join('\n');

/** The steps to a finished book, for each way to print, and the words that open them. */
const howTo: Record<SheetLayout, { readonly label: string; readonly steps: string }> = {
  fold: {
    label: 'How to fold',
    steps: `${foldingSteps('turn off two-sided printing')}\n\nThe blank sides inside are for drawing. ${aboutPictures}`,
  },
  foldBothSides: {
    label: 'How to print and fold',
    steps: `${foldingSteps('turn on two-sided printing and pick “flip on short edge”')}\n\n${aboutPictures}`,
  },
  one: {
    label: 'About printing',
    steps: `Staple the sheets down the left side. ${aboutPictures}`,
  },
};

/** Choose how a book prints (sheet layout, color or coloring book), see a sheet, then print. */
export function PrintSetup({
  book,
  hero,
  version,
  onBack,
}: {
  readonly book: Book;
  readonly hero: string;
  readonly version: StoryVersion;
  readonly onBack: () => void;
}) {
  const ctrl = useController();
  const look = savedStickerLook(useSuspense(getAvatarLook));
  const layersOf = useHeroLayers();
  const [options, setOptions] = useState<PrintOptions>(defaultPrintOptions);
  const [status, setStatus] = useState<'ready' | 'preparing' | 'failed'>('ready');
  /** Coloring pages drawn so far for this print. */
  const [drawn, setDrawn] = useState(0);
  // Counts prints begun or left, so one the grown-up walked away from opens no window.
  const printing = useRef(0);
  useEffect(
    () => () => {
      printing.current += 1;
    },
    [],
  );
  const pages = printedPages(book, hero, version);
  const sides = toSides(pages, options.layout);
  const sheetCount = sides.length / sheetLayouts[options.layout].sidesPerSheet;
  const { label, steps } = howTo[options.layout];
  const pictureCount = printedPictures(pages).size;

  function print() {
    setStatus('preparing');
    setDrawn(0);
    const turn = ++printing.current;
    const wanted = () => turn === printing.current;
    const coloring = options.pictures === 'coloring';
    // Pictures the preview already drew or traced come from the cache.
    const finished = async (picture: Picture) => {
      const page = await ctrl.fetchIfStale(getPrintedPicture, {
        picture,
        look,
        layers: layersOf(picture),
        coloring,
      });
      setDrawn((count) => count + 1);
      return page;
    };
    printBook(pages, options, book.story.title, { finished, wanted }).then(
      () => wanted() && setStatus('ready'),
      () => wanted() && setStatus('failed'),
    );
  }

  /** The Print button's words: while coloring pages are drawn, how many are done. */
  function printLabel() {
    if (status !== 'preparing') return '🖨️ Print';
    return options.pictures === 'coloring'
      ? `Drawing coloring pages… ${drawn} of ${pictureCount}`
      : 'Getting the pages ready…';
  }

  return (
    <Page>
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Button
            variant="ghost"
            tone="neutral"
            size="lg"
            accessibilityLabel="Back to the cover"
            onPress={onBack}
          >
            ←
          </Button>
          <GlowHeading level="1" size="lg" style={styles.shrink}>
            {`🖨️ Print ${book.story.title}`}
          </GlowHeading>
        </Inline>

        <Choices
          label="Pages"
          options={layoutOptions}
          value={options.layout}
          onChange={(layout) => setOptions({ ...options, layout })}
        />
        <Choices
          label="Pictures"
          options={pictureOptions}
          value={options.pictures}
          onChange={(pictures) => setOptions({ ...options, pictures })}
        />

        <SheetPreview
          pages={sides[0]!}
          layout={options.layout}
          look={look}
          coloring={options.pictures === 'coloring'}
        />

        <Tooltip.Root>
          <Tooltip.Trigger accessibilityHint={steps} style={styles.trigger}>
            <Text role="body" tone="secondary">
              {`${sides.flat().length} pages on ${sheetCount} ${sheetCount === 1 ? 'sheet' : 'sheets'} of paper · ${label} ⓘ`}
            </Text>
          </Tooltip.Trigger>
          <Tooltip.Content>{steps}</Tooltip.Content>
        </Tooltip.Root>

        {status === 'failed' ? (
          <Text role="body" testID="print-failed">
            The pages couldn’t get ready. Please try again in a moment.
          </Text>
        ) : null}

        <Inline gap="3">
          <Button tone="accent" size="lg" disabled={status === 'preparing'} onPress={print}>
            {printLabel()}
          </Button>
        </Inline>
      </Stack>
    </Page>
  );
}

/**
 * The first side as it will print, so a grown-up sees the layout before using
 * paper. A folded book's shows its fold, with the cover to the right of it.
 */
function SheetPreview({
  pages,
  layout,
  ...style
}: {
  readonly pages: readonly PrintedPage[];
  readonly layout: SheetLayout;
} & Omit<PictureToPrint, 'picture' | 'layers'>) {
  const { aspect, folds } = sheetLayouts[layout];
  return (
    <View
      accessibilityLabel={
        folds
          ? 'The first sheet of paper: the back of the book on the left, the front cover on the right'
          : 'The first sheet of paper, with the cover'
      }
      style={[styles.sheet, { maxWidth: sheetHeight * aspect, aspectRatio: aspect }]}
    >
      {pages.map((page, at) => (
        <View key={at} style={styles.sheetPage}>
          <PreviewPage page={page} {...style} />
        </View>
      ))}
      {folds ? <View style={styles.fold} /> : null}
    </View>
  );
}

function PreviewPage({
  page,
  ...style
}: {
  readonly page: PrintedPage;
} & Omit<PictureToPrint, 'picture' | 'layers'>) {
  const picture = pagePicture(page);
  const layersOf = useHeroLayers();
  return (
    <>
      {picture === undefined ? null : (
        <PreviewPicture picture={picture} layers={layersOf(picture)} {...style} />
      )}
      {page.kind === 'cover' ? (
        <Text role="label" style={styles.ink}>
          {page.title}
        </Text>
      ) : null}
      {page.kind === 'page' ? (
        <Text role="caption" style={styles.ink}>
          {page.text}
        </Text>
      ) : null}
      {page.kind === 'end' ? (
        <View style={styles.whole}>
          <Text role="label" style={styles.ink}>
            The End
          </Text>
        </View>
      ) : null}
    </>
  );
}

/** A picture on the preview sheet, as it will print. */
function PreviewPicture(printed: PictureToPrint) {
  const { picture, layers, coloring } = printed;
  // A painting that is ready as it is.
  if (!coloring && !layers && !scenes.has(picture)) return <SheetPicture source={picture} />;
  // Drawing or tracing takes a moment; a blank space stands in, and stays if tracing fails.
  const blank = <View style={styles.picture} />;
  return (
    <ErrorBoundary key={`${picture} ${coloring}`} fallbackComponent={() => blank}>
      <Suspense fallback={blank}>
        <Drawn {...printed} />
      </Suspense>
    </ErrorBoundary>
  );
}

function Drawn(printed: PictureToPrint) {
  return <SheetPicture source={useSuspense(getPrintedPicture, printed)} />;
}

function SheetPicture({ source }: { readonly source: Picture }) {
  return <Image source={source} style={styles.picture} contentFit="contain" accessible={false} />;
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  trigger: { alignSelf: 'flex-start' },
  // Paper stays white in light and dark, like the real sheet.
  sheet: {
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 16,
    padding: 14,
    backgroundColor: paper.sheet,
    borderRadius: 6,
    boxShadow: `0 4px 18px ${paper.shadow}`,
  },
  // Like the printed sheet: every page's picture square starts on the same line, words below it.
  // Long words are cut at the page's edge rather than spilling past the sheet.
  sheetPage: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 6,
    overflow: 'hidden',
  },
  // Smaller than on paper, so a page's words still fit below the picture on a small preview.
  picture: { width: '78%', aspectRatio: 1 },
  // A page without a picture centers its words, as on paper.
  whole: { flex: 1, justifyContent: 'center' },
  // Where the sheet folds, down the middle.
  fold: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    borderLeftWidth: 1,
    borderStyle: 'dashed',
    borderColor: paper.frame,
  },
  ink: { color: paper.ink, textAlign: 'center' },
});
