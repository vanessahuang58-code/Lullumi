import { useController, useSuspense } from '@data-client/react';
import {
  Dialog,
  Inline,
  Pressable,
  SilkProvider,
  Stack,
  Text,
  useReducedMotion,
} from '@reactive/silk-native';
import { useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import kaching from '@/assets/sounds/kaching.mp3';
import { accessoryChoice, closeUp } from '@/avatar/closeUp';
import { KidWindow } from '@/avatar/Hero';
import { Shines } from '@/avatar/Charm';
import { charmKind, charmReach } from '@/avatar/charms';
import { heldThing } from '@/avatar/holding';
import { bareLegged, getAvatarLook, saveAvatarLook, type LookValues } from '@/avatar/look';
import { accessories, kidLayers } from '@/avatar/options';
import { pieceFor } from '@/avatar/pieces';
import { shoesOption } from '@/avatar/swatches';
import { useSoundsOff } from '@/crew/sounds';
import { playClip } from '@/games/sounds';
import { getModeSettings } from '@/modes/settings';
import { prizeKey, wearPrize } from '@/prizes/prizes';
import { withTitle } from '@/reading/withTitle';
import { StarCount } from '@/stickers/StarJar';
import { useStars } from '@/stickers/useStars';
import { playful, reward, schemeSurfaces, storybook } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkButton, SparkLink } from '@/ui/SparkLink';
import { StarIcon } from '@/ui/StarIcon';

import { buyItem, getShop, priceNow, type Shop, type ShopItem } from './shop';
import { useSpending } from './spending';
import { StarStream } from './StarStream';

const starWords = (n: number) => `${n} ${n === 1 ? 'star' : 'stars'}`;

/**
 * Something from the shop on the child's own character, to look at for as long as
 * they like. Getting it takes a second tap that says what it costs, so no star is
 * spent by accident. Then the stars fly from the child's count to the price.
 */
export function TryOn(props: {
  readonly item: ShopItem;
  /** All its colours, itself too. */
  readonly colors: readonly ShopItem[];
  readonly onPick: (item: ShopItem) => void;
  readonly onClose: () => void;
}) {
  const window = useWindowDimensions();
  return (
    <SilkProvider theme={themes.light}>
      <Dialog.Root open onOpenChange={(open) => !open && props.onClose()}>
        <Dialog.Content
          style={{ width: Math.min(window.width - 24, 460), maxHeight: window.height - 24 }}
        >
          {/* The margin keeps the glow round buttons from being cut off. */}
          <ScrollView style={styles.scroll} contentContainerStyle={styles.inside}>
            <Wearing key={prizeKey(props.item)} {...props} />
          </ScrollView>
        </Dialog.Content>
      </Dialog.Root>
    </SilkProvider>
  );
}

function Wearing({ item, colors, onPick, onClose }: Parameters<typeof TryOn>[0]) {
  const ctrl = useController();
  const window = useWindowDimensions();
  const still = useReducedMotion();
  const look = useSuspense(getAvatarLook);
  const { music } = useSuspense(getModeSettings);
  const soundsOff = useSoundsOff();
  const stars = useStars();
  const { bought } = useSuspense(getShop);
  const owned = prizeKey(item) in bought;
  const price = priceNow(item, bought);
  const [asking, setAsking] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [worn, setWorn] = useState(false);
  const [shines, setShines] = useState(0);
  const shiny = accessories.some((a) => a.name === item.name && charmKind(a) === 'rainbow');

  // The shop has the last word on whether there were stars enough.
  const { left, done: got } = useSpending(price, agreed && owned);
  const paying = agreed && owned && !got;
  const [countWidth, setCountWidth] = useState(0);
  const wearing = wearPrize(look, item);
  // A hat would hide the hair it is about, and a hem the tops of boots.
  const shown =
    item.kind === 'hair'
      ? { ...wearing, accessories: wearing.accessories.filter((a) => !accessories[a]?.hat) }
      : item.kind === 'shoes'
        ? bareLegged(wearing)
        : wearing;
  const missing = price - stars;
  const [title, line] = paying
    ? ['Thank you!', 'Here come your stars.']
    : got
      ? ['It’s yours!', `${item.name} is in your closet now, where you make your character.`]
      : owned
        ? [item.name, 'This one is already yours.']
        : missing > 0
          ? [item.name, `${starWords(missing)} to go. Books and goals give you stars!`]
          : asking
            ? [
                `Trade ${starWords(price)}?`,
                `${item.name}. You will have ${starWords(-missing)} left.`,
              ]
            : [item.name, `It costs ${starWords(price)}.`];
  const size = Math.min(300, window.width - 88, window.height * 0.4);
  // What has not landed yet still counts as the child's.
  const mine = paying ? stars + left : stars;

  // One tap is enough, so it rests while the stars fly.
  const yes = (
    <View style={agreed && styles.resting}>
      <SparkButton
        disabled={agreed}
        onPress={() => {
          setAgreed(true);
          if (music && !soundsOff) playClip(kaching);
          void ctrl.fetch(buyItem, item);
        }}
      >
        Yes, get it!
      </SparkButton>
    </View>
  );

  return (
    <Stack gap="4" align="center">
      <View>
        <View
          style={styles.mine}
          onLayout={(event) => setCountWidth(event.nativeEvent.layout.width)}
        >
          <StarCount stars={mine} />
        </View>
        <View style={[styles.mirror, got && styles.gotIt]}>
          {got ? (
            <Animated.View aria-hidden style={[styles.light, !still && moving.shine]} />
          ) : null}
          <Shines value={shines}>
            <KidWindow
              look={shown}
              parts="all"
              view={viewOf(shown, item)}
              size={{ w: size, h: size }}
              still={still}
            />
          </Shines>
          {shiny ? (
            <Pressable
              style={StyleSheet.absoluteFill}
              accessibilityRole="button"
              accessibilityLabel="Make the rainbow shine"
              onPress={() => setShines((n) => n + 1)}
            />
          ) : null}
        </View>
        {!owned || paying ? (
          <View style={styles.priceRow}>
            <View style={paying && styles.priceFills}>
              <StarCount stars={left} />
            </View>
          </View>
        ) : null}
        {paying && !still ? (
          <StarStream
            price={price}
            from={[size - countWidth + 29, 22]}
            to={[size / 2, size + 50]}
          />
        ) : null}
      </View>
      {colors.length > 1 && !paying ? (
        <Colors item={item} colors={colors} look={look} bought={bought} onPick={onPick} />
      ) : null}
      <Inline gap="3" align="center" justify="center" wrap="nowrap">
        <View style={styles.words} aria-live="polite">
          <Dialog.Title size="lg" style={styles.title}>
            {title}
          </Dialog.Title>
          <Text style={styles.line}>{line}</Text>
        </View>
        <ReadToMe size="small" text={withTitle(title, line)} label="Read this out loud" />
      </Inline>
      {!owned && missing > 0 ? (
        <View style={styles.saving}>
          <View style={styles.bar}>
            <View style={[styles.barFill, { width: `${(stars / price) * 100}%` }]} />
          </View>
          <StarIcon size={28} />
          <Text style={styles.count} accessible={false}>{`${stars} / ${price}`}</Text>
        </View>
      ) : null}
      <Inline gap="3" justify="center" wrap="wrap">
        {paying ? (
          yes
        ) : owned ? (
          look.made ? (
            <SparkButton
              disabled={worn}
              onPress={() => {
                setWorn(true);
                void ctrl.fetch(saveAvatarLook, wearing);
              }}
            >
              {worn ? 'You are wearing it!' : 'Wear it now'}
            </SparkButton>
          ) : (
            <SparkLink href="/avatar">Make my character</SparkLink>
          )
        ) : missing > 0 ? (
          <SparkLink href="/library">📖 Find a book</SparkLink>
        ) : asking ? (
          yes
        ) : (
          <SparkButton onPress={() => setAsking(true)}>Get it</SparkButton>
        )}
        <SparkButton
          soft
          onPress={() => (asking && !owned && missing <= 0 ? setAsking(false) : onClose())}
        >
          {asking && !owned && missing <= 0 ? 'Not now' : 'Back to the shop'}
        </SparkButton>
      </Inline>
    </Stack>
  );
}

/** A small picture of something that comes in a few colours. */
export function shopChoice(look: LookValues, { kind, name }: ShopItem) {
  const pair =
    kind === 'shoes' && kidLayers[look.kid].shoeStyles.find((one) => one.name === name)?.sold;
  return pair
    ? shoesOption(name, pair.art)
    : accessoryChoice(
        look,
        accessories.findIndex((one) => one.name === name),
      );
}

/** The other colours of it, to try each with one tap. */
function Colors({
  item,
  colors,
  look,
  bought,
  onPick,
}: {
  readonly item: ShopItem;
  readonly colors: readonly ShopItem[];
  readonly look: LookValues;
  readonly bought: Shop['bought'];
  readonly onPick: (item: ShopItem) => void;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel="Colors" style={styles.colors}>
      {colors.map((one) => {
        const picked = one === item;
        const yours = prizeKey(one) in bought;
        return (
          <Pressable
            key={one.name}
            accessibilityRole="radio"
            accessibilityState={{ checked: picked }}
            accessibilityLabel={yours ? `${one.name}, yours` : one.name}
            onPress={() => onPick(one)}
            style={[styles.color, yours && styles.colorYours, picked && styles.colorPicked]}
          >
            {shopChoice(look, one).render(colorSize)}
          </Pressable>
        );
      })}
    </View>
  );
}

const colorSize = { w: 48, h: 48 };

/** Where to look on the character to see it: by the face, the hand, the feet or the whole outfit. */
function viewOf(look: LookValues, { kind, name }: ShopItem) {
  const { kid, accessories: worn } = look;
  if (kind === 'outfit') return closeUp.whole[kid];
  if (kind === 'shoes') return closeUp.shoeTile[kid];
  const thing = accessories.find((a) => a.name === name);
  if (thing?.place === 'bag' || thing?.place === 'back') {
    const [x, y, w] = closeUp[thing.place === 'bag' && !thing.raised ? 'bag' : 'low'][kid];
    // Whatever reaches further, like wings or an umbrella, is all in sight.
    const boxes = [
      heldThing(kid, thing.frame)?.box,
      ...[thing.frame, thing.back].map((part) => part && pieceFor(part, kid)?.box),
    ].flatMap((box) => (box ? [box] : []));
    const left = Math.min(x, ...boxes.map((box) => box[0] - 12));
    const top = Math.min(y, ...boxes.map((box) => box[1] - 12));
    const right = Math.max(x + w, ...boxes.map((box) => box[0] + box[2] + 12));
    const bottom = Math.max(y + w, ...boxes.map((box) => box[1] + box[3] + 12));
    const side = Math.max(right - left, bottom - top);
    return [(left + right - side) / 2, top, side] as const;
  }
  if (thing?.sheet === 'charm') {
    // All of its way, with the face under it.
    const [fx, fy, fw] = closeUp.face[kid];
    const [x, y, w, h] = charmReach(thing, look);
    const [left, top] = [Math.min(fx, x), Math.min(fy, y - 24)];
    const right = Math.max(fx + fw, x + w);
    const side = Math.max(right - left, Math.max(fy + fw, y + h) - top) + 8;
    return [(left + right - side) / 2, top, side] as const;
  }
  if (thing?.place === 'neck') return closeUp.neck[kid];
  if (thing?.place === 'ears') return closeUp.face[kid];
  const high = worn.some((a) => accessories[a]?.tall || accessories[a]?.sheet === 'hair');
  return closeUp[high ? 'head' : 'low'][kid];
}

/** The light behind it swells and settles as slowly as a breath: never a flash. */
const shining = css.keyframes({
  '0%': { opacity: 0.7 },
  '50%': { opacity: 1 },
  '100%': { opacity: 0.7 },
});
const moving = css.create({
  shine: {
    animationName: shining,
    animationDuration: '4.8s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});

const styles = StyleSheet.create({
  scroll: { margin: -20 },
  inside: { padding: 20 },
  // Always in sight here, also when the page's own count is scrolled away.
  mine: { alignSelf: 'flex-end', marginBottom: 8 },
  priceRow: { alignItems: 'center', marginTop: -28 },
  priceFills: { transform: [{ scale: 1.25 }] },
  mirror: {
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: reward.slot,
    backgroundColor: storybook.sky,
  },
  gotIt: {
    borderColor: storybook.gold,
    boxShadow: `0 0 18px ${storybook.goldGlow}, 0 0 56px 10px ${storybook.goldGlow}`,
  },
  light: { ...StyleSheet.absoluteFill, backgroundImage: reward.prizeLight },
  resting: { opacity: 0.45 },
  colors: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  color: {
    minHeight: 52,
    justifyContent: 'center',
    padding: 3,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: 'transparent',
    backgroundColor: reward.track,
  },
  colorYours: { backgroundColor: reward.wonPaper, borderColor: reward.star },
  colorPicked: { borderColor: reward.picked },
  words: { flexShrink: 1, gap: 4 },
  title: { textAlign: 'center', fontFamily: playful, fontSize: 27, lineHeight: 32 },
  line: {
    textAlign: 'center',
    fontSize: 17,
    lineHeight: 23,
    color: schemeSurfaces.light.textPrimary,
  },
  saving: { flexDirection: 'row', alignItems: 'center', gap: 8, width: '100%', maxWidth: 340 },
  bar: {
    flex: 1,
    height: 16,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: reward.track,
  },
  barFill: { height: '100%', borderRadius: 8, backgroundColor: reward.star },
  count: { fontFamily: playful, fontSize: 17, color: schemeSurfaces.light.textPrimary },
});
