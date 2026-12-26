import { useController, useSuspense } from '@data-client/react';
import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { companionRibbon, paper, petTabSheet, ribbon, ribbonSize, stageSize } from '@/avatar/art';
import {
  getAvatarLook,
  saveAvatarLook,
  offeredAccessories,
  switchCompanion,
  switchKid,
  toggleAccessory,
  type LookValues,
} from '@/avatar/look';
import {
  accessories,
  type Accessory,
  clothColors,
  companionLabel,
  companions,
  eyeColors,
  freckles,
  hairColors,
  hairStyles,
  kidInfo,
  kids,
  markingsFor,
  patternsFor,
  petEyeColors,
  petFurColors,
  petLayers,
  petSexes,
  thingsFor,
  type Garment,
  skinTones,
} from '@/avatar/options';
import { OptionGrid } from '@/avatar/OptionGrid';
import { OptionRow, type Option } from '@/avatar/OptionRow';
import { Stage } from '@/avatar/Stage';
import {
  colorOption,
  drawnAccessoryOption,
  cutPetOption,
  drawnPetOption,
  markingOption,
  noneOption,
  patternOption,
  petThingOption,
  sketchOption,
  thumbOption,
  wordOption,
} from '@/avatar/swatches';
import { storybook } from '@/theme/palette';
import { Loaded } from '@/ui/Loaded';
import { saveFailedMessage, useSubmit } from '@/ui/useSubmit';

/** Wider than this, the stage stands beside the choices; narrower, above them. */
const sideBySide = 760;

/** The builder's pages: the kid's features, their outfit, then their friend. */
type PageNumber = 0 | 1 | 2;
const lastPage = 2;

/**
 * "Create Your Avatar": the child builds their character on three pages, their
 * features first, then clothes and accessories, then picks a companion and
 * dresses it up. Every pick shows on the stage at once. Done saves it and
 * opens the home page.
 */
export function AvatarBuilder() {
  return (
    <View style={styles.page}>
      <Screen.Screen options={{ title: 'Create your avatar' }} />
      <Loaded>
        <Builder />
      </Loaded>
    </View>
  );
}

function Builder() {
  const saved = useSuspense(getAvatarLook);
  const ctrl = useController();
  const router = useRouter();
  const first = useLocalSearchParams<{ first?: string }>().first === '1';
  const [look, setLook] = useState<LookValues>(saved);
  const [page, setPage] = useState<PageNumber>(0);
  const { width, height } = useWindowDimensions();
  const wide = width >= sideBySide;
  const set =
    <K extends keyof LookValues>(key: K) =>
    (value: LookValues[K]) =>
      setLook((l) => ({ ...l, [key]: value }));

  const [save, saving, failed] = useSubmit(async () => {
    await ctrl.fetch(saveAvatarLook, look);
    // On the first visit, the library tour comes next.
    router.replace(first ? '/tour' : '/');
  });

  const ribbonWidth = Math.min(width - 32, wide ? 520 : 300);
  const onFriend = page === lastPage;
  const banner = onFriend ? companionRibbon : { source: ribbon, size: ribbonSize };
  const title = (
    <Image
      source={banner.source}
      style={{ width: ribbonWidth, height: (ribbonWidth * banner.size.h) / banner.size.w }}
      contentFit="contain"
      accessibilityLabel={
        onFriend
          ? "Customize Your Companion! Create a look that's uniquely yours."
          : 'Create Your Avatar. Make your story even more magical!'
      }
    />
  );
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const turnTo = (next: PageNumber) => {
    setPage(next);
    scroller.current?.scrollTo({ y: 0, animated: false });
  };
  const pager = <Pager page={page} onPage={turnTo} />;

  const panel = onFriend ? (
    <View style={styles.friendPanel}>
      <Friend look={look} set={set} setLook={setLook} />
      <MainButton label="Good Job So Far!" onPress={save} disabled={saving} />
      {failed ? (
        <Text role="bodySm" style={styles.failedOnSky}>
          {saveFailedMessage}
        </Text>
      ) : null}
    </View>
  ) : (
    <Parchment>
      {page === 0 ? (
        <Features look={look} set={set} setLook={setLook} wide={wide} />
      ) : (
        <Outfit look={look} set={set} setLook={setLook} onFriend={() => turnTo(lastPage)} />
      )}
      <View style={styles.buttons}>
        {page > 0 ? (
          <MainButton label="Back" onPress={() => turnTo((page - 1) as PageNumber)} quiet />
        ) : null}
        <MainButton label="Next" onPress={() => turnTo((page + 1) as PageNumber)} />
      </View>
    </Parchment>
  );

  if (wide) {
    const stageHeight = Math.min(height - 190, 660);
    return (
      <ScrollView ref={scroller} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          {title}
          {pager}
        </View>
        <View style={styles.wide}>
          <Stage
            look={look}
            height={Math.max(stageHeight, 420)}
            maxWidth={stageSize.w}
            friendOnly={onFriend}
          />
          <View style={styles.widePanel}>{panel}</View>
        </View>
      </ScrollView>
    );
  }
  // On a phone the kid stays in sight above the choices, which scroll.
  const stageHeight = Math.max(220, Math.min(height * 0.36, 360));
  return (
    <View style={styles.narrow}>
      <View style={styles.narrowTop}>
        {title}
        <Stage look={look} height={stageHeight} maxWidth={width - 24} friendOnly={onFriend} />
      </View>
      <ScrollView ref={scroller} contentContainerStyle={styles.scroll}>
        {pager}
        {panel}
      </ScrollView>
    </View>
  );
}

type Setter = <K extends keyof LookValues>(key: K) => (value: LookValues[K]) => void;
interface PageProps {
  readonly look: LookValues;
  readonly set: Setter;
  readonly setLook: (update: (l: LookValues) => LookValues) => void;
}

const dot = { w: 36, h: 36 };
const tile = { w: 64, h: 54 };

/** Page 1: who the kid is, their skin, eyes, freckles and hair. */
function Features({ look, set, setLook, wide }: PageProps & { readonly wide: boolean }) {
  const hairColor = hairColors[look.hairColor]?.[1] ?? '#6E3B2A';
  const looks: Option[] = kids.map((k) => thumbOption(k.name, k.thumb));
  const hair: Option[] = hairStyles.map((style) =>
    'thumb' in style
      ? thumbOption(style.name, style.thumb)
      : sketchOption(style.name, style.sketch, hairColor),
  );
  return (
    <>
      <Title>Choose Your Look</Title>
      <OptionRow
        title="Kid"
        options={looks}
        picked={kids.findIndex((k) => k.id === look.kid)}
        onPick={(i) => setLook((l) => switchKid(l, kids[i]!.id))}
        size={wide ? { w: 92, h: 78 } : { w: 76, h: 66 }}
      />
      <OptionRow
        title="Skin Tone"
        options={skinTones.map(([name, color]) => colorOption(name, color))}
        picked={look.skin}
        onPick={set('skin')}
        size={dot}
      />
      <OptionRow
        title="Eye Color"
        options={eyeColors.map(([name, color]) => colorOption(name, color))}
        picked={look.eye}
        onPick={set('eye')}
        size={dot}
      />
      <OptionRow
        title="Freckles"
        options={freckles.map((name, i) => thumbOption(name, `frk${i}`))}
        picked={look.freckles}
        onPick={set('freckles')}
        size={{ w: 58, h: 46 }}
      />
      <OptionRow
        title="Hair Style"
        options={hair}
        picked={look.hairStyle}
        onPick={set('hairStyle')}
        size={tile}
      />
      <OptionRow
        title="Hair Color"
        options={hairColors.map(([name, color]) => colorOption(name, color))}
        picked={look.hairColor}
        onPick={set('hairColor')}
        size={dot}
      />
    </>
  );
}

/** Page 2: clothes, shoes, a little magic and a companion, whose pick opens its dress-up. */
function Outfit({
  look,
  set,
  setLook,
  onFriend,
}: PageProps & {
  /** Opens the friend's dress-up page, as soon as a friend is picked. */
  readonly onFriend: () => void;
}) {
  const colors = clothColors.map(([name, color]) =>
    color ? colorOption(name, color) : thumbOption(name, kidInfo(look.kid).outfitThumb),
  );
  const worn = look.accessories;
  // The row's choices map to these accessories; the kid's painting may already wear one.
  const offered = offeredAccessories(look.kid);
  const magic: Option[] = offered.map((i) => {
    const a: Accessory = accessories[i]!;
    return a.thumb ? thumbOption(a.name, a.thumb) : drawnAccessoryOption(a.name, a.frame);
  });
  const garmentRows = (
    title: string,
    pattern: Garment,
    color: 'topColor' | 'bottomColor' | 'shoeColor',
  ) => (
    <>
      <OptionRow
        title={title}
        options={patternsFor[pattern].map((p) =>
          patternOption(p, clothColors[look[color]]?.[1] ?? ''),
        )}
        picked={look[pattern]}
        onPick={set(pattern)}
        size={{ w: 48, h: 40 }}
      />
      <OptionRow
        title={`${title} Color`}
        options={colors}
        picked={look[color]}
        onPick={set(color)}
        size={dot}
      />
    </>
  );
  return (
    <>
      <Title>Choose Your Outfit</Title>
      {garmentRows(kidInfo(look.kid).top, 'top', 'topColor')}
      {garmentRows(kidInfo(look.kid).bottom, 'bottom', 'bottomColor')}
      {garmentRows('Shoes', 'shoes', 'shoeColor')}
      <OptionRow
        title="Add a Little Magic"
        options={magic}
        picked={offered.indexOf(worn.at(-1) ?? -1)}
        isOn={(o) => worn.includes(offered[o]!)}
        sub={
          worn.length
            ? worn.map((a) => accessories[a]!.name).join(', ')
            : 'Tap to wear, tap again to take off'
        }
        arrowsPick={false}
        onPick={(o) =>
          setLook((l) => ({ ...l, accessories: toggleAccessory(l.accessories, offered[o]!) }))
        }
        size={{ w: 62, h: 54 }}
      />
      <OptionRow
        title="Choose Your Companion"
        options={companionOptions}
        picked={look.companion}
        onPick={(i) => {
          setLook((l) => switchCompanion(l, i));
          onFriend();
        }}
        size={{ w: 62, h: 54 }}
      />
    </>
  );
}

const companionOptions: Option[] = companions.map((c) => friendFace(c, companionLabel(c)));

/** A friend's face, from whichever kind of art it has. */
function friendFace(c: (typeof companions)[number], name: string): Option {
  const art = c.art;
  if ('drawn' in art) return drawnPetOption(name, art.drawn);
  if ('cut' in art) return cutPetOption(name, art.cut);
  return thumbOption(name, art.thumb);
}

/** The dress-up page's tabs, in the order of their icons in the tab sheet. */
const friendTabs = [
  'Head Accessory',
  'Body Accessory',
  'Color & Pattern',
  'Style Details',
] as const;
type FriendTab = 0 | 1 | 2 | 3;

/**
 * Page 3, "Customize Your Companion!": the friend picked on page 2, dressed up
 * at once. Four tabs: a head thing, a body thing, fur colour and markings
 * (each friend has its own), and girl or boy (girls get eyelashes) and eye
 * colour. Fur colours also sit along the bottom. Its name stays its own, and
 * the Moonmoths come as they are.
 */
function Friend({ look, set }: PageProps) {
  const [tab, setTab] = useState<FriendTab>(0);
  const companion = companions[look.companion];
  const pet = companion?.pet;
  if (!companion || !pet) {
    return (
      <Parchment>
        <Text role="bodySm" style={styles.note}>
          The Moonmoths glow just as they are.
        </Text>
      </Parchment>
    );
  }
  const info = petLayers[pet];
  const fur = petFurColors[look.petFur]?.[1] || info.fur;
  const cell = { w: 76, h: 66 };
  const things = (kind: 'head' | 'body') =>
    thingsFor(look.companion, kind).map((name, i) =>
      i === 0 ? noneOption() : petThingOption(name, kind),
    );
  const grid =
    tab === 0 ? (
      <OptionGrid
        title="Head accessory"
        options={things('head')}
        picked={look.petHead}
        onPick={set('petHead')}
        cell={cell}
      />
    ) : tab === 1 ? (
      <OptionGrid
        title="Body accessory"
        options={things('body')}
        picked={look.petBody}
        onPick={set('petBody')}
        cell={cell}
      />
    ) : tab === 2 ? (
      <OptionGrid
        title="Markings"
        options={markingsFor(look.companion).map((name, i) =>
          i === 0 ? colorOption(name, fur) : markingOption(name, pet, i - 1, fur),
        )}
        picked={look.petMarkings}
        onPick={set('petMarkings')}
        cell={cell}
        rows={1}
      />
    ) : (
      <View style={styles.styleTab}>
        <OptionGrid
          title="Girl or boy"
          options={petSexes.map(wordOption)}
          picked={look.petSex}
          onPick={set('petSex')}
          cell={cell}
          columns={2}
          rows={1}
        />
        {info.eyeColor ? (
          <OptionRow
            title="Eye Color"
            options={petEyeColors.map(([name, color]) => colorOption(name, color || '#3A2620'))}
            picked={look.petEye}
            onPick={set('petEye')}
            size={dot}
          />
        ) : null}
      </View>
    );
  return (
    <View>
      <View style={styles.tabs} accessibilityRole="tablist">
        {friendTabs.map((label, i) => (
          <Pressable
            key={label}
            accessibilityRole="tab"
            accessibilityLabel={label}
            {...a11yState({ selected: tab === i })}
            onPress={() => setTab(i as FriendTab)}
            style={[styles.tab, tab === i && styles.tabOn]}
          >
            <TabIcon index={i} />
            <Text
              role="label"
              style={[styles.tabText, tab === i && styles.tabTextOn]}
              accessible={false}
            >
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
      <Parchment>
        <View style={styles.gridBox}>{grid}</View>
        <View style={styles.swatchBar}>
          <View style={styles.swatchBox}>
            <OptionRow
              title="Fur Color"
              options={petFurColors.map(([name, color]) =>
                color ? colorOption(name, color) : thumbOrDrawn(companion, name),
              )}
              picked={look.petFur}
              onPick={set('petFur')}
              size={{ w: 42, h: 42 }}
            />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Markings"
            onPress={() => setTab(2)}
            style={styles.pawBox}
          >
            <TabIcon index={4} />
          </Pressable>
        </View>
      </Parchment>
    </View>
  );
}

/** The friend's own face, for its natural fur. */
function thumbOrDrawn(c: (typeof companions)[number], name: string): Option {
  return { ...friendFace(c, name), round: true };
}

/** A tab's picture (a hat, a shirt, a paint palette or sparkles), or the paw. */
function TabIcon({ index }: { readonly index: number }) {
  const size = 44;
  return (
    <View style={{ width: size, height: size, overflow: 'hidden' }}>
      <Image
        source={petTabSheet}
        contentFit="fill"
        accessible={false}
        style={{ position: 'absolute', top: -index * size, width: size, height: size * 5 }}
      />
    </View>
  );
}

function Title({ children }: { readonly children: string }) {
  return (
    <Text role="heading" style={styles.cardTitle}>
      ★ {children} ★
    </Text>
  );
}

function Parchment({ children }: { readonly children: React.ReactNode }) {
  return (
    <View style={styles.parchment}>
      <Image
        source={paper}
        style={[StyleSheet.absoluteFill, styles.paperGrain]}
        contentFit="cover"
        accessible={false}
      />
      {children}
    </View>
  );
}

function Pager({
  page,
  onPage,
}: {
  readonly page: PageNumber;
  readonly onPage: (page: PageNumber) => void;
}) {
  return (
    <View style={styles.pager}>
      <PagerButton
        label="Previous page"
        disabled={page === 0}
        onPress={() => onPage((page - 1) as PageNumber)}
        back
      />
      <View style={styles.pagerLabel}>
        <Text role="label" style={styles.pagerText}>
          {page + 1} / {lastPage + 1}
        </Text>
      </View>
      <PagerButton
        label="Next page"
        disabled={page === lastPage}
        onPress={() => onPage((page + 1) as PageNumber)}
      />
    </View>
  );
}

function PagerButton({
  label,
  disabled,
  onPress,
  back = false,
}: {
  readonly label: string;
  readonly disabled: boolean;
  readonly onPress: () => void;
  readonly back?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={[styles.pagerButton, disabled && styles.dimmed]}
    >
      <Text role="label" style={styles.pagerText} accessible={false}>
        {back ? '‹' : '›'}
      </Text>
    </Pressable>
  );
}

function MainButton({
  label,
  onPress,
  quiet = false,
  disabled = false,
}: {
  readonly label: string;
  readonly onPress: () => void;
  readonly quiet?: boolean;
  readonly disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      {...a11yState({ disabled })}
      style={[styles.main, quiet && styles.mainQuiet, disabled && styles.dimmed]}
    >
      <Text role="heading" style={styles.mainText}>
        {quiet ? label : `★  ${label}  ★`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: storybook.sky },
  scroll: { alignItems: 'center', paddingHorizontal: 12, paddingBottom: 32, gap: 12 },
  header: { alignItems: 'center', gap: 6, paddingTop: 8 },
  wide: {
    flexDirection: 'row',
    gap: 20,
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 1100,
  },
  widePanel: { flex: 1, maxWidth: 560 },
  narrow: { flex: 1 },
  narrowTop: { alignItems: 'center', paddingTop: 4, paddingBottom: 6, gap: 2 },
  parchment: {
    width: '100%',
    maxWidth: 560,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: storybook.edge,
    backgroundColor: storybook.paper,
    paddingVertical: 12,
    paddingHorizontal: 4,
    overflow: 'hidden',
    boxShadow: 'inset 0 0 28px rgba(160, 105, 45, 0.35), 0 8px 18px rgba(10, 8, 40, 0.45)',
  },
  paperGrain: { opacity: 0.55 },
  cardTitle: { color: storybook.ink, textAlign: 'center', paddingBottom: 8, fontSize: 24 },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingTop: 14,
    flexWrap: 'wrap',
  },
  main: {
    minWidth: 180,
    height: 58,
    paddingHorizontal: 24,
    borderRadius: 29,
    borderWidth: 3,
    borderColor: storybook.buttonEdge,
    backgroundColor: storybook.button,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow:
      'inset 0 0 12px rgba(30, 15, 70, 0.45), 0 0 16px rgba(170, 150, 255, 0.5), 0 6px 14px rgba(0, 0, 0, 0.3)',
  },
  mainQuiet: { minWidth: 120, backgroundColor: storybook.buttonQuiet },
  mainText: { color: storybook.buttonText, fontSize: 24 },
  pager: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pagerButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: storybook.tabEdge,
    backgroundColor: storybook.tab,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dimmed: { opacity: 0.55 },
  failed: { color: storybook.ink, textAlign: 'center', paddingTop: 8 },
  failedOnSky: { color: storybook.buttonText, textAlign: 'center' },
  friendPanel: { width: '100%', maxWidth: 560, alignItems: 'center', gap: 16 },
  tabs: { flexDirection: 'row', gap: 6, paddingHorizontal: 10, marginBottom: -4 },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingTop: 8,
    paddingBottom: 10,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: storybook.edge,
    backgroundColor: storybook.paper,
  },
  tabOn: {
    backgroundColor: storybook.button,
    borderColor: storybook.buttonEdge,
    boxShadow: 'inset 0 0 10px rgba(30, 15, 70, 0.45)',
  },
  tabText: { color: storybook.ink, textAlign: 'center', fontSize: 14, lineHeight: 16 },
  tabTextOn: { color: storybook.buttonText },
  gridBox: { paddingVertical: 10, minHeight: 170, justifyContent: 'center' },
  styleTab: { gap: 8 },
  swatchBar: { flexDirection: 'row', gap: 8, paddingHorizontal: 8, alignItems: 'stretch' },
  swatchBox: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: storybook.cellEdge,
    backgroundColor: storybook.cell,
  },
  pawBox: {
    width: 76,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: storybook.cellEdge,
    backgroundColor: storybook.cell,
    alignItems: 'center',
    justifyContent: 'center',
  },
  note: { color: storybook.accent, textAlign: 'center', paddingVertical: 12 },
  pagerLabel: {
    minWidth: 88,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: storybook.tabEdge,
    backgroundColor: storybook.tab,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pagerText: { color: storybook.ink, fontSize: 20, fontWeight: '700' },
});
