import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button, Inline, Stack, Text, Tooltip } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Suspense, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getAvatarLook } from '@/avatar/look';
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
  toSheets,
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

const aboutPrinting =
  'Two pages, sideways: fold or cut each sheet down the middle, or staple the sheets like a book. ' +
  'For full color, pick Color in the printer window. A page whose picture showed earlier gets a ' +
  'frame for your child to draw in.';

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
  const sheets = toSheets(pages, options.layout);
  const pictureCount = printedPictures(pages).size;

  function print() {
    setStatus('preparing');
    setDrawn(0);
    const turn = ++printing.current;
    const wanted = () => turn === printing.current;
    const coloring = options.pictures === 'coloring';
    // Pictures the preview already drew or traced come from the cache.
    const finished = async (picture: Picture) => {
      const page = await ctrl.fetchIfStale(getPrintedPicture, { picture, look, coloring });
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
          pages={sheets[0]!}
          layout={options.layout}
          look={look}
          coloring={options.pictures === 'coloring'}
        />

        <Tooltip.Root>
          <Tooltip.Trigger accessibilityHint={aboutPrinting} style={styles.trigger}>
            <Text role="body" tone="secondary">
              {`${sheets.flat().length} pages on ${sheets.length} ${sheets.length === 1 ? 'sheet' : 'sheets'} of paper ⓘ`}
            </Text>
          </Tooltip.Trigger>
          <Tooltip.Content>{aboutPrinting}</Tooltip.Content>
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

/** The first sheet as it will print, so a grown-up sees the layout before using paper. */
function SheetPreview({
  pages,
  layout,
  ...style
}: {
  readonly pages: readonly PrintedPage[];
  readonly layout: SheetLayout;
} & Omit<PictureToPrint, 'picture'>) {
  const { aspect, pagesPerSheet } = sheetLayouts[layout];
  return (
    <View
      accessibilityLabel={`The first sheet of paper, with ${pagesPerSheet === 1 ? 'one page' : `${pagesPerSheet} pages`}`}
      style={[styles.sheet, { maxWidth: sheetHeight * aspect, aspectRatio: aspect }]}
    >
      {pages.map((page, at) => (
        <View key={at} style={styles.sheetPage}>
          <PreviewPage page={page} {...style} />
        </View>
      ))}
    </View>
  );
}

function PreviewPage({
  page,
  ...style
}: {
  readonly page: PrintedPage;
} & Omit<PictureToPrint, 'picture'>) {
  const picture = pagePicture(page);
  return (
    <>
      {picture === undefined ? null : <PreviewPicture picture={picture} {...style} />}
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
    </>
  );
}

/** A picture on the preview sheet, as it will print. */
function PreviewPicture(printed: PictureToPrint) {
  const { picture, coloring } = printed;
  // A painting that is ready as it is.
  if (!coloring && !scenes.has(picture)) return <SheetPicture source={picture} />;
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
  ink: { color: paper.ink, textAlign: 'center' },
});
