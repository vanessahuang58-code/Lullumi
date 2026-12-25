import { useController, useSuspense } from '@data-client/react';
import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { paper, ribbon, ribbonSize, stageSize } from '@/avatar/art';
import {
  getAvatarLook,
  saveAvatarLook,
  offeredAccessories,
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
  patternsFor,
  type Garment,
  skinTones,
} from '@/avatar/options';
import { OptionRow, type Option } from '@/avatar/OptionRow';
import { Stage } from '@/avatar/Stage';
import {
  colorOption,
  drawnAccessoryOption,
  drawnPetOption,
  paintedPetOption,
  patternOption,
  sketchOption,
  thumbOption,
} from '@/avatar/swatches';
import { storybook } from '@/theme/palette';
import { Loaded } from '@/ui/Loaded';
import { saveFailedMessage, useSubmit } from '@/ui/useSubmit';

/** Wider than this, the stage stands beside the choices; narrower, above them. */
const sideBySide = 760;

/**
 * "Create Your Avatar": the child builds their character on two pages, their
 * features first, then clothes, accessories and a companion. Every pick shows
 * on the painted kid at once. Done saves it and opens the home page.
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
  const [page, setPage] = useState<0 | 1>(0);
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
  const title = (
    <Image
      source={ribbon}
      style={{ width: ribbonWidth, height: (ribbonWidth * ribbonSize.h) / ribbonSize.w }}
      contentFit="contain"
      accessibilityLabel="Create Your Avatar. Make your story even more magical!"
    />
  );
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const turnTo = (next: 0 | 1) => {
    setPage(next);
    scroller.current?.scrollTo({ y: 0, animated: false });
  };
  const pager = <Pager page={page} onPage={turnTo} />;

  const panel = (
    <Parchment>
      {page === 0 ? (
        <Features look={look} set={set} setLook={setLook} wide={wide} />
      ) : (
        <Outfit look={look} set={set} setLook={setLook} />
      )}
      <View style={styles.buttons}>
        {page === 1 ? <MainButton label="Back" onPress={() => turnTo(0)} quiet /> : null}
        <MainButton
          label={page === 0 ? 'Next' : 'Done!'}
          onPress={page === 0 ? () => turnTo(1) : save}
          disabled={saving}
        />
      </View>
      {/* The failure belongs to Done, so it shows only beside it. */}
      {page === 1 && failed ? (
        <Text role="bodySm" style={styles.failed}>
          {saveFailedMessage}
        </Text>
      ) : null}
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
          <Stage look={look} height={Math.max(stageHeight, 420)} maxWidth={stageSize.w} />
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
        <Stage look={look} height={stageHeight} maxWidth={width - 24} />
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

/** Page 2: clothes, shoes, a little magic and a companion. */
function Outfit({ look, set, setLook }: PageProps) {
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
  const friends: Option[] = companions.map((c) =>
    'drawn' in c.art
      ? drawnPetOption(companionLabel(c), c.art.drawn)
      : paintedPetOption(companionLabel(c), c.art.painted),
  );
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
        options={friends}
        picked={look.companion}
        onPick={set('companion')}
        size={{ w: 62, h: 54 }}
      />
    </>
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

function Pager({ page, onPage }: { readonly page: 0 | 1; readonly onPage: (page: 0 | 1) => void }) {
  return (
    <View style={styles.pager}>
      <PagerButton label="Previous page" disabled={page === 0} onPress={() => onPage(0)} back />
      <View style={styles.pagerLabel}>
        <Text role="label" style={styles.pagerText}>
          {page + 1} / 2
        </Text>
      </View>
      <PagerButton label="Next page" disabled={page === 1} onPress={() => onPage(1)} />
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
