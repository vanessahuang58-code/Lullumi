import { useController, useSuspense } from '@data-client/react';
import { a11yState, Pressable, SilkProvider, Text } from '@reactive/silk-native';
import { Stack as Screen } from 'expo-router';
import { Suspense, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import daySoft from '@/assets/stickers/day-soft.webp';
import dayTallSoft from '@/assets/stickers/day-tall-soft.webp';
import { accessoryChoice, closeUp, kidOption } from '@/avatar/closeUp';
import { getAvatarLook, type LookValues } from '@/avatar/look';
import { accessories } from '@/avatar/options';
import { pretendStars } from '@/goals/goals';
import { itemKey, itemsFor, wearItem, type ShopItem } from '@/shop/shop';
import { TryOn } from '@/shop/TryOn';
import { useOwn } from '@/shop/useOwn';
import { StarJar } from '@/stickers/StarJar';
import { stickerArt } from '@/stickers/art';
import { playful, reward, schemeSurfaces, storybook } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { Image } from '@/ui/Image';
import { SkyPage } from '@/ui/Page';
import { paintedTitle } from '@/ui/paintedTitle';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkButton, SparkLink } from '@/ui/SparkLink';
import { StarIcon } from '@/ui/StarIcon';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

/** The Lumi shop: things for the child's character, traded for the stars reading gives. */
export function LumiShop() {
  const hydrated = useHydrated();
  return (
    <>
      <Screen.Screen options={{ title: 'Lumi shop' }} />
      {/* The child's stars are only known once the page is running. */}
      {hydrated ? (
        <Suspense fallback={<Waiting text="Opening the shop…" />}>
          <ShopPage />
        </Suspense>
      ) : (
        <Waiting text="Opening the shop…" />
      )}
    </>
  );
}

/** Whether it is worn in the hair as magic: a glow, flames or neon strands. */
const isMagic = ({ kind, name }: ShopItem) =>
  kind === 'hair' ||
  accessories.some((a) => a.name === name && (a.sheet === 'hair' || a.vapor === true));

const shelves = [
  {
    name: 'Accessories',
    has: (item: ShopItem) => item.kind === 'accessory' && !isMagic(item),
  },
  { name: 'Magic hair', has: isMagic },
  { name: 'Outfits', has: (item: ShopItem) => item.kind === 'outfit' },
] as const;

const hello = 'Welcome to my shop!';
const line = 'Tap something to try it on. You get stars by reading books and reaching goals.';

function ShopPage() {
  const ctrl = useController();
  const window = useWindowDimensions();
  const look = useSuspense(getAvatarLook);
  const own = useOwn();
  const [shelf, setShelf] = useState<(typeof shelves)[number]>(shelves[0]);
  const [trying, setTrying] = useState<ShopItem>();
  const items = itemsFor(look).filter(shelf.has);
  const tall = window.height > window.width;
  const columns = window.width >= 860 ? 4 : window.width >= 600 ? 3 : 2;

  return (
    <SilkProvider theme={themes.light}>
      <View style={styles.page}>
        <Image
          source={tall ? dayTallSoft : daySoft}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
        />
        <SkyPage>
          <View style={styles.column}>
            <View style={styles.head}>
              <Text role="headingLg" style={paintedTitle} accessibilityRole="header" aria-level={1}>
                Lumi shop
              </Text>
              <StarJar />
            </View>
            <View style={styles.hello}>
              <Image
                source={stickerArt.lumi[0]}
                style={styles.lumi}
                contentFit="contain"
                accessibilityLabel="Lumi the fox"
              />
              <View style={styles.bubble}>
                <View style={styles.words}>
                  <Text style={styles.name}>{hello}</Text>
                  <Text style={styles.small}>{line}</Text>
                </View>
                <ReadToMe size="small" text={`${hello} ${line}`} label="Read this out loud" />
              </View>
            </View>
            <View style={styles.tabs} role="tablist" aria-label="Shelves">
              {shelves.map((each) => {
                const on = each === shelf;
                return (
                  <Pressable
                    key={each.name}
                    accessibilityRole="tab"
                    {...a11yState({ selected: on })}
                    onPress={() => setShelf(each)}
                    style={[styles.tab, on && styles.tabOn]}
                  >
                    <Text style={[styles.tabText, on && styles.light]}>{each.name}</Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.items}>
              {items.map((item) => (
                <ItemCard
                  key={itemKey(item)}
                  width={`${100 / columns}%`}
                  item={item}
                  look={look}
                  owned={own.includes(itemKey(item))}
                  onTry={() => setTrying(item)}
                />
              ))}
            </View>
            <View style={styles.links}>
              <SparkLink href="/library">📖 Find a book</SparkLink>
              <SparkLink soft href="/goals">
                🎯 My goals
              </SparkLink>
              {process.env.EXPO_PUBLIC_PREVIEW ? (
                <SparkButton soft onPress={() => void ctrl.fetch(pretendStars, 50)}>
                  Test site only: 50 pretend stars
                </SparkButton>
              ) : null}
            </View>
          </View>
        </SkyPage>
        {trying ? (
          <TryOn
            key={itemKey(trying)}
            item={trying}
            owned={own.includes(itemKey(trying))}
            onClose={() => setTrying(undefined)}
          />
        ) : null}
      </View>
    </SilkProvider>
  );
}

function ItemCard({
  item,
  look,
  owned,
  width,
  onTry,
}: {
  readonly item: ShopItem;
  readonly look: LookValues;
  readonly owned: boolean;
  readonly width: `${number}%`;
  readonly onTry: () => void;
}) {
  const { name, price } = item;
  return (
    <View style={[styles.place, { width }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={owned ? `${name}, yours` : `${name}, ${price} stars`}
        onPress={onTry}
        style={({ pressed }) => [styles.card, owned && styles.cardOwned, pressed && styles.pressed]}
      >
        <View style={styles.picture}>{pictureOf(item, look).render(pictureSize)}</View>
        <Text style={styles.itemName}>{name}</Text>
        {owned ? (
          <Text style={styles.price}>Yours ✓</Text>
        ) : (
          <View style={styles.priceRow}>
            <StarIcon size={26} />
            <Text style={styles.price}>{price}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const pictureSize = { w: 132, h: 118 };

/** The thing on its own, or on the child's own character when that shows it best. */
function pictureOf(item: ShopItem, look: LookValues) {
  const { kind, name } = item;
  if (kind === 'accessory')
    return accessoryChoice(
      look,
      accessories.findIndex((a) => a.name === name),
    );
  return kind === 'hair'
    ? kidOption(name, wearItem(look, item), 'head', closeUp.hair[look.kid])
    : kidOption(name, wearItem(look, item), 'clothes', closeUp.set[look.kid]);
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: reward.haze },
  column: { width: '100%', maxWidth: 820, alignSelf: 'center', gap: 16 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  light: { color: reward.light },
  hello: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  lumi: { width: 108, height: 108, marginLeft: -10 },
  bubble: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    paddingLeft: 18,
    borderRadius: 24,
    backgroundColor: reward.light,
  },
  words: { flex: 1, gap: 4 },
  name: {
    fontFamily: playful,
    fontSize: 19,
    lineHeight: 23,
    color: schemeSurfaces.light.textPrimary,
  },
  small: { fontSize: 15, lineHeight: 20, color: schemeSurfaces.light.textPrimary, flexShrink: 1 },
  tabs: {
    flexDirection: 'row',
    gap: 6,
    padding: 5,
    borderRadius: 30,
    backgroundColor: reward.lightPanel,
  },
  tab: {
    flex: 1,
    minHeight: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  tabOn: { backgroundColor: reward.picked },
  tabText: {
    fontFamily: playful,
    fontSize: 17,
    lineHeight: 20,
    textAlign: 'center',
    color: schemeSurfaces.light.textPrimary,
  },
  items: { flexDirection: 'row', flexWrap: 'wrap', margin: -8 },
  place: { padding: 8 },
  card: {
    flexGrow: 1,
    alignItems: 'center',
    gap: 6,
    padding: 10,
    paddingBottom: 14,
    borderRadius: 26,
    borderWidth: 4,
    borderColor: reward.light,
    backgroundColor: reward.light,
    boxShadow: reward.cardGlow,
  },
  cardOwned: { backgroundColor: reward.wonPaper, borderColor: reward.star },
  pressed: { transform: [{ scale: 0.96 }] },
  picture: {
    width: pictureSize.w,
    height: pictureSize.h,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: storybook.sky,
  },
  itemName: {
    fontFamily: playful,
    fontSize: 17,
    lineHeight: 21,
    textAlign: 'center',
    color: schemeSurfaces.light.textPrimary,
  },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 'auto' },
  price: {
    fontFamily: playful,
    fontSize: 20,
    lineHeight: 26,
    color: schemeSurfaces.light.textPrimary,
  },
  links: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
});
