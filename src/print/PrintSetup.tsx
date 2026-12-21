import { ErrorBoundary, useController, useSuspense } from '@data-client/react';
import { Button, Heading, Inline, Stack, Text, Tooltip } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Book } from '@/reader/books';
import type { StoryVersion } from '@/stories/starter/reading';
import { paper } from '@/theme/palette';
import { Choices } from '@/ui/Choices';
import { Page } from '@/ui/Page';

import { getColoringPage } from './endpoints';
import { printBook } from './printBook';
import {
  defaultPrintOptions,
  pagesPerSheet,
  pictureStyleLabels,
  pictureStyles,
  printedPages,
  sheetLayoutLabels,
  sheetLayouts,
  type PictureStyle,
  type PrintedPage,
  type PrintOptions,
} from './printedBook';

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
  const [options, setOptions] = useState<PrintOptions>(defaultPrintOptions);
  const [status, setStatus] = useState<'ready' | 'preparing' | 'failed'>('ready');
  const pages = printedPages(book, hero, version, options.layout);
  const perSheet = pagesPerSheet(options.layout);
  const sheets = pages.length / perSheet;

  function print() {
    setStatus('preparing');
    const outlines = (picture: number) => ctrl.fetch(getColoringPage, { picture });
    printBook(pages, options, book.story.title, outlines).then(
      () => setStatus('ready'),
      () => setStatus('failed'),
    );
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
          <Heading level="1" size="lg" style={styles.shrink}>
            {`🖨️ Print ${book.story.title}`}
          </Heading>
        </Inline>

        <Choices
          label="Pages"
          options={sheetLayouts.map((layout) => ({
            value: layout,
            text: sheetLayoutLabels[layout],
          }))}
          value={options.layout}
          onChange={(layout) => setOptions({ ...options, layout })}
        />
        <Choices
          label="Pictures"
          options={pictureStyles.map((style) => ({
            value: style,
            text: pictureStyleLabels[style],
          }))}
          value={options.pictures}
          onChange={(pictures) => setOptions({ ...options, pictures })}
        />

        <SheetPreview
          pages={pages.slice(0, perSheet)}
          sideways={options.layout === 'two'}
          pictures={options.pictures}
        />

        <Tooltip.Root>
          <Tooltip.Trigger accessibilityHint={aboutPrinting} style={styles.trigger}>
            <Text role="body" tone="secondary">
              {`${pages.length} pages on ${sheets} ${sheets === 1 ? 'sheet' : 'sheets'} of paper ⓘ`}
            </Text>
          </Tooltip.Trigger>
          <Tooltip.Content>{aboutPrinting}</Tooltip.Content>
        </Tooltip.Root>

        {status === 'failed' ? (
          <Text role="body" testID="print-failed">
            The pages couldn’t get ready. Check the internet connection and try again.
          </Text>
        ) : null}

        <Inline gap="3">
          <Button tone="accent" size="lg" disabled={status === 'preparing'} onPress={print}>
            {status === 'preparing' ? 'Getting the pages ready…' : '🖨️ Print'}
          </Button>
        </Inline>
      </Stack>
    </Page>
  );
}

/** The first sheet as it will print, so a grown-up sees the layout before using paper. */
function SheetPreview({
  pages,
  sideways,
  pictures,
}: {
  readonly pages: readonly PrintedPage[];
  readonly sideways: boolean;
  readonly pictures: PictureStyle;
}) {
  return (
    <View
      accessibilityLabel={`The first sheet, ${sideways ? 'sideways with two pages' : 'upright with one page'}`}
      style={[styles.sheet, sideways ? styles.sideways : styles.upright]}
    >
      {pages.map((page, at) => (
        <View key={at} style={styles.sheetPage}>
          <PreviewPage page={page} pictures={pictures} />
        </View>
      ))}
    </View>
  );
}

function PreviewPage({
  page,
  pictures,
}: {
  readonly page: PrintedPage;
  readonly pictures: PictureStyle;
}) {
  const picture = 'picture' in page ? page.picture : undefined;
  return (
    <>
      {picture === undefined ? null : <PreviewPicture picture={picture} pictures={pictures} />}
      {page.kind === 'cover' ? (
        <Text role="label" style={styles.ink}>
          {page.title}
        </Text>
      ) : null}
      {page.kind === 'page' ? (
        <Text role="bodySm" style={styles.ink} numberOfLines={4}>
          {page.text}
        </Text>
      ) : null}
    </>
  );
}

/** A picture on the preview sheet: the painting, or its outlines for a coloring book. */
function PreviewPicture({
  picture,
  pictures,
}: {
  readonly picture: number;
  readonly pictures: PictureStyle;
}) {
  if (pictures === 'color') return <SheetPicture source={picture} />;
  // Tracing takes a moment; a blank space stands in, and stays if tracing fails.
  const blank = <View style={styles.picture} />;
  return (
    <ErrorBoundary key={picture} fallbackComponent={() => blank}>
      <Suspense fallback={blank}>
        <Outlines picture={picture} />
      </Suspense>
    </ErrorBoundary>
  );
}

function Outlines({ picture }: { readonly picture: number }) {
  const uri = useSuspense(getColoringPage, { picture });
  return <SheetPicture source={{ uri }} />;
}

function SheetPicture({ source }: { readonly source: number | { readonly uri: string } }) {
  return <Image source={source} style={styles.picture} contentFit="contain" accessible={false} />;
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  trigger: { alignSelf: 'flex-start' },
  // Paper stays white in light and dark, like the real sheet.
  sheet: {
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 16,
    padding: 14,
    backgroundColor: paper.sheet,
    borderRadius: 6,
    boxShadow: `0 4px 18px ${paper.shadow}`,
  },
  sideways: { width: '100%', maxWidth: 520, aspectRatio: 11 / 8.5 },
  upright: { width: '70%', maxWidth: 340, aspectRatio: 8.5 / 11 },
  sheetPage: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center', gap: 8 },
  picture: { width: '100%', aspectRatio: 1 },
  ink: { color: paper.ink, textAlign: 'center' },
});
