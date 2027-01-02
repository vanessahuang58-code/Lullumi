import { useController, useSuspense } from '@data-client/react';
import { Pressable, SilkProvider, Text } from '@reactive/silk-native';
import { Stack as Screen } from 'expo-router';
import { Suspense, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import daySoft from '@/assets/stickers/day-soft.webp';
import dayTallSoft from '@/assets/stickers/day-tall-soft.webp';
import { accessoryGroups, groupOf } from '@/avatar/accessoryGroups';
import { accessoryChoice, closeUp, kidOption } from '@/avatar/closeUp';
import { getAvatarLook, type LookValues } from '@/avatar/look';
import { accessories, skinTones } from '@/avatar/options';
import { alonePrizeArt } from '@/avatar/prizeArt';
import { AccessoryAlone } from '@/avatar/swatches';
import { pretendStars } from '@/goals/goals';
import { NightVeil } from '@/modes/NightVeil';
import { prizeKey, wearPrize } from '@/prizes/prizes';
import { byDesign, getShop, itemsFor, priceNow, type ShopItem } from '@/shop/shop';
import { shopChoice, TryOn } from '@/shop/TryOn';
import { useOwn } from '@/shop/useOwn';
import { LumiHello } from '@/stickers/LumiHello';
import { StarJar } from '@/stickers/StarJar';
import { playful, reward, schemeSurfaces, storybook } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { Image } from '@/ui/Image';
import { SkyPage } from '@/ui/Page';
import { paintedTitle } from '@/ui/paintedTitle';
import { PillTabs } from '@/ui/PillTabs';
import { SparkButton, SparkLink } from '@/ui/SparkLink';
import { StarIcon } from '@/ui/StarIcon';
import { useHydrated } from '@/ui/useHydrated';
import { useInFront } from '@/ui/useInFront';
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
  { name: 'Clothes', has: ({ kind }: ShopItem) => kind === 'outfit' || kind === 'shoes' },
] as const;

const everything = 'Everything';
/** What kind of accessory it is, to sort that shelf by. */
const kindOf = ({ name }: ShopItem) => {
  const accessory = accessories.find((a) => a.name === name);
  return accessory && groupOf(accessory);
};

const hello = 'Welcome to my shop!';
const line = 'Tap something to try it on. You get stars by reading books and reaching goals.';

function ShopPage() {
  const ctrl = useController();
  const window = useWindowDimensions();
  const look = useSuspense(getAvatarLook);
  const own = useOwn();
  const { bought } = useSuspense(getShop);
  const [shelf, setShelf] = useState(0);
  const [kind, setKind] = useState<string>(everything);
  const [trying, setTrying] = useState<ShopItem>();
  const had = useOwnedBefore(own);
  const items = itemsFor(look).filter(
    (item) => shelves[shelf]!.has(item) && !had.includes(prizeKey(item)),
  );
  const stands = byDesign(items);
  // Accessories stand by kind, as in the builder; the other shelves are short.
  const kinds = shelves[shelf]!.name === 'Accessories' ? accessoryGroups : undefined;
  const sections = (kinds ?? [everything]).flatMap((title) => {
    const own = kinds ? stands.filter(([first]) => kindOf(first!) === title) : stands;
    return own.length ? [{ title, stands: own }] : [];
  });
  const shownSections = sections.filter(({ title }) => title === kind);
  const open = kinds && shownSections.length ? shownSections : sections;
  const stand = trying && stands.find((colors) => colors.includes(trying));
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
              {/* Trying something on shows a count of its own, in front. */}
              <View style={trying && styles.away}>
                <StarJar />
              </View>
            </View>
            <LumiHello hello={hello} line={line} />
            <PillTabs
              label="Shelves"
              names={shelves.map(({ name }) => name)}
              picked={shelf}
              onPick={setShelf}
            />
            {items.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.itemName}>
                  You have everything from this shelf that fits your character! It is all in your
                  closet.
                </Text>
              </View>
            ) : null}
            {kinds ? (
              <Kinds
                names={[everything, ...sections.map(({ title }) => title)]}
                picked={open === sections ? everything : kind}
                onPick={setKind}
                // On a phone they are one row to swipe, so the things themselves stay in sight.
                row={columns === 2}
              />
            ) : null}
            {open.map((section) => (
              <View key={section.title} style={styles.section}>
                {kinds ? (
                  <Text
                    role="headingSm"
                    style={[paintedTitle, styles.sectionTitle]}
                    accessibilityRole="header"
                    aria-level={2}
                  >
                    {section.title}
                  </Text>
                ) : null}
                <View style={styles.items}>
                  {section.stands.map((colors) => {
                    // One they just got shows as theirs.
                    const item = colors.find((one) => own.includes(prizeKey(one))) ?? colors[0]!;
                    return (
                      <ItemCard
                        key={item.design ?? prizeKey(item)}
                        width={`${100 / columns}%`}
                        item={item}
                        price={priceNow(item, bought)}
                        colors={colors.length}
                        look={look}
                        owned={own.includes(prizeKey(item))}
                        onTry={() => setTrying(item)}
                      />
                    );
                  })}
                </View>
              </View>
            ))}
            <View style={styles.links}>
              <SparkLink href="/library">📖 Find a book</SparkLink>
              <SparkLink soft href="/avatar">
                👕 My closet
              </SparkLink>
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
            item={trying}
            colors={stand ?? [trying]}
            onPick={setTrying}
            onClose={() => setTrying(undefined)}
          />
        ) : null}
        <NightVeil />
      </View>
    </SilkProvider>
  );
}

/**
 * What the child had when they came in. Something they get now stays on its shelf,
 * marked as theirs, until they leave the shop; then only their closet has it.
 */
function useOwnedBefore(own: readonly string[]): readonly string[] {
  const [had, setHad] = useState(own);
  // Another page can open over this one and leave it waiting underneath.
  useInFront(() => setHad(own));
  return had;
}

/** Small buttons to see one kind of thing, or everything. */
function Kinds({
  names,
  picked,
  onPick,
  row,
}: {
  readonly names: readonly string[];
  readonly picked: string;
  readonly onPick: (name: string) => void;
  readonly row: boolean;
}) {
  const buttons = names.map((name) => {
    const on = name === picked;
    return (
      <Pressable
        key={name}
        accessibilityRole="button"
        aria-pressed={on}
        onPress={() => onPick(name)}
        style={({ pressed }) => [styles.kind, on && styles.kindOn, pressed && styles.pressed]}
      >
        <Text style={[styles.kindText, on && styles.kindTextOn]}>{name}</Text>
      </Pressable>
    );
  });
  const group = { role: 'group', 'aria-label': 'Kinds of accessories' } as const;
  return row ? (
    <ScrollView
      {...group}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.kindRow}
      contentContainerStyle={styles.kindsInRow}
    >
      {buttons}
    </ScrollView>
  ) : (
    <View {...group} style={styles.kinds}>
      {buttons}
    </View>
  );
}

function ItemCard({
  item,
  price,
  colors,
  look,
  owned,
  width,
  onTry,
}: {
  readonly item: ShopItem;
  readonly price: number;
  /** How many colours it comes in. */
  readonly colors: number;
  readonly look: LookValues;
  readonly owned: boolean;
  readonly width: `${number}%`;
  readonly onTry: () => void;
}) {
  const name = item.design ? capital(item.design) : item.name;
  const choice = colors > 1 ? `, ${colors} colors` : '';
  return (
    <View style={[styles.place, { width }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name}${choice}, ${owned ? 'yours' : `${price} stars`}`}
        onPress={onTry}
        style={({ pressed }) => [styles.card, owned && styles.cardOwned, pressed && styles.pressed]}
      >
        <View style={styles.picture}>{pictureOf(item, look)}</View>
        <View>
          <Text style={styles.itemName}>{name}</Text>
          {colors > 1 ? <Text style={styles.colors}>{`${colors} colors`}</Text> : null}
        </View>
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

const capital = (words: string) => words[0]!.toUpperCase() + words.slice(1);

const pictureSize = { w: 132, h: 118 };

/** The thing on its own, or on the child's own character when that shows it best. */
function pictureOf(item: ShopItem, look: LookValues) {
  const { kind, name } = item;
  if (kind === 'accessory') {
    const a = accessories.findIndex((one) => one.name === name);
    const accessory = accessories[a]!;
    // Its own large picture is crisper than the piece the character wears.
    return alonePrizeArt[accessory.frame] ? (
      <AccessoryAlone
        accessory={accessory}
        kid={look.kid}
        skin={skinTones[look.skin]![1]}
        size={pictureSize}
      />
    ) : (
      accessoryChoice(look, a).render(pictureSize)
    );
  }
  if (kind === 'shoes') return shopChoice(look, item).render(pictureSize);
  const worn = wearPrize(look, item);
  const choice =
    kind === 'hair'
      ? kidOption(name, worn, 'head', closeUp.hair[look.kid])
      : kidOption(name, worn, 'clothes', closeUp.set[look.kid]);
  return choice.render(pictureSize);
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: reward.haze },
  column: { width: '100%', maxWidth: 820, alignSelf: 'center', gap: 16 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  away: { opacity: 0 },
  empty: { padding: 24, borderRadius: 26, backgroundColor: reward.light },
  items: { flexDirection: 'row', flexWrap: 'wrap', margin: -8 },
  kinds: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  // To the edges of the screen, past the page's margin; the padding keeps their glow whole.
  kindRow: { flexGrow: 0, marginHorizontal: -16, marginVertical: -8 },
  kindsInRow: { gap: 8, paddingHorizontal: 16, paddingVertical: 8 },
  kind: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: reward.light,
  },
  kindOn: { backgroundColor: reward.picked },
  kindText: {
    fontFamily: playful,
    fontSize: 16,
    lineHeight: 20,
    color: schemeSurfaces.light.textPrimary,
  },
  kindTextOn: { color: reward.light },
  section: { gap: 12 },
  sectionTitle: { fontSize: 26, lineHeight: 32 },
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
  colors: {
    fontFamily: playful,
    fontSize: 14,
    lineHeight: 18,
    textAlign: 'center',
    color: schemeSurfaces.light.textSecondary,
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
