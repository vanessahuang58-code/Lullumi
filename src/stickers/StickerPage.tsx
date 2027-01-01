import { useController, useSuspense } from '@data-client/react';
import { Button, Inline, SilkProvider, Stack, Text } from '@reactive/silk-native';
import { useState, type ReactNode } from 'react';
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from 'react-native';

import day from '@/assets/stickers/day.webp';
import dayTall from '@/assets/stickers/day-tall.webp';
import sunrise from '@/assets/stickers/sunrise.webp';
import heavenly from '@/assets/sounds/prize.mp3';
import { findFriend } from '@/crew/friends';
import { useSoundsOff } from '@/crew/sounds';
import { playClip } from '@/games/sounds';
import type { Language } from '@/language/language';
import { NightVeil } from '@/modes/NightVeil';
import { getModeSettings } from '@/modes/settings';
import { brand, playful, schemeSurfaces, reward } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { SparkButton } from '@/ui/SparkLink';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';
import { paintedTitle } from '@/ui/paintedTitle';
import { StarIcon } from '@/ui/StarIcon';

import { DraggableSticker } from './DraggableSticker';
import { StarJar } from './StarJar';
import {
  getStickers,
  placed,
  placeSticker,
  stickersPerPage,
  type Earned,
  type Spot,
} from './stickers';
import { stickerWords } from './words';

/** Where a tap puts each of a page's ten stickers, and how it leans. */
const homes: readonly (Spot & { readonly tilt: number })[] = [
  { x: 30, y: 77, tilt: -5 },
  { x: 52, y: 82, tilt: 5 },
  { x: 35, y: 28, tilt: -8 },
  { x: 83, y: 52, tilt: 6 },
  { x: 14, y: 58, tilt: -6 },
  { x: 72, y: 80, tilt: 4 },
  { x: 53, y: 52, tilt: -3 },
  { x: 16, y: 85, tilt: -4 },
  { x: 64, y: 27, tilt: 4 },
  { x: 88, y: 83, tilt: 5 },
];

/**
 * The child's sticker page: a painted place to put the friends won by reading,
 * and to move them round for fun. Ten make a star. After a book it says why the
 * new ones came (`earned`).
 */
export function StickerPage({
  earned,
  language = 'en',
  footer,
}: {
  readonly earned?: Earned | undefined;
  readonly language?: Language;
  /** The way on from here. */
  readonly footer: ReactNode;
}) {
  const words = stickerWords[language];
  const ctrl = useController();
  const window = useWindowDimensions();
  const { stickers } = useSuspense(getStickers);
  const { music } = useSuspense(getModeSettings);
  const soundsOff = useSoundsOff();
  const [stage, setStage] = useState({ width: 0, height: 0 });
  /** The sticker being placed; the ones after it wait their turn. */
  const next = placed(stickers);
  const lastPage = Math.floor(Math.max(0, stickers.length - 1) / stickersPerPage);
  const [picked, setPicked] = useState<number>();
  const [star, setStar] = useState(false);
  // A full page stays in view until its star is cheered, then the next sticker's page opens.
  const page = picked ?? Math.min(lastPage, Math.floor(next / stickersPerPage));
  const from = page * stickersPerPage;
  const onThisPage = stickers.slice(from, Math.min(from + stickersPerPage, next + 1));
  const count = onThisPage.filter(({ at }) => at).length;
  const waiting = onThisPage.some(({ at }) => !at);
  const size = Math.max(84, Math.min(170, stage.width * 0.27, stage.height * 0.27));

  function put(index: number, at: Spot) {
    void ctrl.fetch(placeSticker, { index, at });
    if (index === next && (index + 1) % stickersPerPage === 0) {
      setPicked(page);
      setStar(true);
      if (music && !soundsOff) playClip(heavenly);
    }
  }

  const cheer = earned && words.earned[earned];
  const line = waiting
    ? [cheer ?? words.newSticker, words.drag].join(' ')
    : (cheer ?? (stickers.length === 0 ? words.empty : words.move));
  const tall = window.height > window.width;
  return (
    <SilkProvider theme={themes.light}>
      <ScrollView style={styles.page} contentContainerStyle={styles.fill}>
        <View
          style={styles.stage}
          onLayout={({ nativeEvent }: LayoutChangeEvent) => setStage(nativeEvent.layout)}
        >
          <Image
            source={page % 2 === 1 ? sunrise : tall ? dayTall : day}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            accessible={false}
          />
          {stage.width > 0
            ? onThisPage.map((sticker, i) => {
                const index = from + i;
                const home = homes[i]!;
                const name = findFriend(sticker.friend)?.name ?? '';
                return (
                  <DraggableSticker
                    key={index}
                    sticker={sticker}
                    label={words.friend(name, sticker.gold)}
                    at={sticker.at ?? { x: 50, y: 44 }}
                    home={home}
                    tilt={home.tilt}
                    size={sticker.at ? size : size * 1.6}
                    page={stage}
                    onPlace={(at) => put(index, at)}
                  />
                );
              })
            : null}
          <View style={styles.top} pointerEvents="box-none">
            <Text role="headingLg" style={paintedTitle} aria-level={1} accessibilityRole="header">
              {words.title}
            </Text>
            <StarJar />
          </View>
          {star ? (
            <View style={styles.won}>
              <View style={styles.wonStar}>
                <StarIcon size={96} />
              </View>
              <Inline gap="3" align="center" justify="center" wrap="nowrap">
                <ReadToMe
                  size="small"
                  language={language}
                  text={words.star}
                  label={words.readItToMe}
                />
                <Text
                  role="headingLg"
                  style={[styles.center, styles.light, styles.shrink]}
                  aria-live="polite"
                >
                  {words.star}
                </Text>
              </Inline>
              <Inline gap="3" align="center" justify="center">
                <SparkButton
                  soft
                  onPress={() => {
                    setStar(false);
                    setPicked(undefined);
                  }}
                >
                  {words.goOn}
                </SparkButton>
              </Inline>
            </View>
          ) : null}
        </View>
        <View style={styles.footer}>
          <Inline gap="3" align="center" justify="center" wrap="nowrap">
            <ReadToMe size="small" language={language} text={line} label={words.readItToMe} />
            <Text style={styles.line} aria-live="polite">
              {line}
            </Text>
          </Inline>
          <View style={styles.pips} role="img" accessibilityLabel={words.progress(count)}>
            {Array.from({ length: stickersPerPage }, (_, i) => (
              <View key={i} style={[styles.pip, i < count && styles.pipOn]} />
            ))}
            <StarIcon size={36} />
          </View>
          <Stack gap="2" align="center">
            {lastPage > 0 ? (
              <Inline gap="4" align="center" justify="center">
                <Button
                  variant="soft"
                  tone="accent"
                  size="lg"
                  accessibilityLabel={words.before}
                  disabled={page === 0 || star}
                  onPress={() => setPicked(page - 1)}
                >
                  ←
                </Button>
                <Text role="label">{`${page + 1} / ${lastPage + 1}`}</Text>
                <Button
                  variant="soft"
                  tone="accent"
                  size="lg"
                  accessibilityLabel={words.after}
                  disabled={page === lastPage || star}
                  onPress={() => setPicked(page + 1)}
                >
                  →
                </Button>
              </Inline>
            ) : null}
            {footer}
          </Stack>
        </View>
      </ScrollView>
      <NightVeil />
    </SilkProvider>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  page: { flex: 1, backgroundColor: brand.moonlight },
  fill: { flexGrow: 1 },
  stage: { flex: 1, minHeight: 340, overflow: 'hidden' },
  top: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 12,
    pointerEvents: 'none',
  },
  light: { color: reward.light },
  center: { textAlign: 'center' },
  won: {
    ...StyleSheet.absoluteFill,
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 20,
    backgroundColor: reward.cheer,
  },
  wonStar: {
    padding: 32,
    backgroundImage: 'radial-gradient(closest-side, rgba(255,233,168,0.7), rgba(255,233,168,0))',
  },
  footer: { padding: 14, gap: 12, alignItems: 'center' },
  line: {
    flexShrink: 1,
    maxWidth: 460,
    textAlign: 'center',
    fontFamily: playful,
    fontSize: 19,
    lineHeight: 25,
    color: schemeSurfaces.light.textPrimary,
  },
  pips: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  pip: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 2.5,
    borderStyle: 'dashed',
    borderColor: reward.slot,
  },
  pipOn: { borderStyle: 'solid', borderColor: reward.picked, backgroundColor: reward.picked },
});
