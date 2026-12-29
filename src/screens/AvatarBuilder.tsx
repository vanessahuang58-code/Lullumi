import { useController, useSuspense } from '@data-client/react';
import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { companionRibbon, glow, kidSize, paper, petTabSheet, sky } from '@/avatar/art';
import type { Focus, KidPart } from '@/avatar/camera';
import { Choices } from '@/avatar/Choices';
import { Hero, KidWindow, type Parts } from '@/avatar/Hero';
import {
  friendOf,
  getAvatarLook,
  saveAvatarLook,
  startAs,
  startingLook,
  surprise,
  switchCompanion,
  toggleAccessory,
  wearOutfit,
  type LookValues,
} from '@/avatar/look';
import {
  type Accessory,
  accessories,
  accessoriesFor,
  clothColors,
  companionLabel,
  companions,
  eyeColors,
  faceShapes,
  freckles,
  garmentColor,
  bottomOf,
  favoriteToy,
  looseBottoms,
  hairColors,
  neonHair,
  heights,
  type Kid,
  kidLayers,
  kidNames,
  kids,
  markingsFor,
  patternsFor,
  petEyeColors,
  petLayers,
  petSexes,
  thingsFor,
  type Garment,
  skinTones,
  smiles,
} from '@/avatar/options';
import { FoldingChoices } from '@/avatar/FoldingChoices';
import { OptionGrid } from '@/avatar/OptionGrid';
import { OptionRow, type Option } from '@/avatar/OptionRow';
import { type Cheer, Stage } from '@/avatar/Stage';
import {
  accessoryOption,
  colorOption,
  cutPetOption,
  drawnPetOption,
  friendOption,
  noneOption,
  paintedPetOption,
  patternOption,
  addOption,
  toyOption,
  wordOption,
} from '@/avatar/swatches';
import { Zoom } from '@/avatar/zoom';
import { storybook } from '@/theme/palette';
import { Loaded } from '@/ui/Loaded';
import { AddToy } from '@/toy/AddToy';
import { getToyBox, holdToy, isFull, nameOf } from '@/toy/toy';
import { ReadToMe } from '@/ui/ReadToMe';
import { saveFailedMessage, useSubmit } from '@/ui/useSubmit';

/** Wider than this, the stage stands beside the choices; narrower, above them. */
const sideBySide = 760;

/** The builder's pages: the kid's features, their outfit, then their friend. */
type PageNumber = 0 | 1 | 2;
const lastPage = 2;

/** How many picks Undo can take back. */
const undoSteps = 30;

/** The tabs of the kid's two pages. Each turns the camera to what it changes. */
const pageTabs = {
  0: ['Hair', 'Skin', 'Face'],
  1: ['Outfit', 'Colors', 'Shoes', 'Magic', 'Friend'],
} as const;
type KidTab = (typeof pageTabs)[0 | 1][number];
const focusOf: Readonly<Record<KidTab, Focus>> = {
  Hair: 'face',
  Skin: 'face',
  Face: 'face',
  Outfit: 'body',
  Colors: 'body',
  Shoes: 'shoes',
  Magic: 'body',
  Friend: 'body',
};
const tabOf: Readonly<Record<KidPart, KidTab>> = {
  hair: 'Hair',
  skin: 'Skin',
  eyes: 'Face',
  outfit: 'Outfit',
  shoes: 'Shoes',
};
const pageOf = (tab: KidTab): 0 | 1 => ((pageTabs[0] as readonly KidTab[]).includes(tab) ? 0 : 1);

/**
 * "Create Your Avatar": the child picks girl or boy, which opens that kid's own
 * builder, then builds their character on three pages: features, clothes, and
 * a companion to dress up. It works like a video game's character screen: the
 * galaxy fills it, the kid stands in a gold frame, and the choices sit on
 * glass beside or below. Tap part of the kid or a tab and the camera glides
 * there; every pick changes the kid at once with a little hop, and is saved.
 * The last page's button opens the home page.
 */
export function AvatarBuilder() {
  return (
    <View style={styles.page}>
      <Screen.Screen options={{ title: 'Create your avatar' }} />
      <Image source={sky} style={styles.sky} contentFit="cover" accessible={false} />
      <Loaded>
        <Avatar />
      </Loaded>
    </View>
  );
}

/** Girl or boy first, then that kid's builder. A saved character opens its own. */
function Avatar() {
  const ctrl = useController();
  const saved = useSuspense(getAvatarLook);
  const asked = useLocalSearchParams<{ kid?: string }>().kid;
  const [kid, setKid] = useState<Kid | null>(
    kids.find((k) => k === asked) ?? (saved.made ? saved.kid : null),
  );
  // Each kid's look so far, so going back to change girl or boy loses nothing.
  const [looks, setLooks] = useState<Partial<Record<Kid, LookValues>>>(
    saved.made ? { [saved.kid]: saved } : {},
  );
  const lookOf = (k: Kid) => {
    const [other] = Object.values(looks);
    return looks[k] ?? (other ? startAs(k, other) : startingLook(k));
  };
  // Whoever came to change a character they already had can leave from any page.
  const [canClose] = useState(saved.made);
  const pick = (picked: Kid) => {
    setKid(picked);
    void ctrl.fetch(saveAvatarLook, lookOf(picked));
  };
  if (!kid) {
    return (
      <>
        {canClose ? (
          <View style={styles.whoClose}>
            <CloseButton />
          </View>
        ) : null}
        <GirlOrBoy lookOf={lookOf} onPick={pick} />
      </>
    );
  }
  return (
    <Builder
      key={kid}
      start={lookOf(kid)}
      canClose={canClose}
      onKid={(look) => {
        setLooks((all) => ({ ...all, [kid]: look }));
        setKid(null);
      }}
    />
  );
}

/** The first question: two big cards, each opening that kid's own builder. */
function GirlOrBoy({
  lookOf,
  onPick,
}: {
  readonly lookOf: (kid: Kid) => LookValues;
  readonly onPick: (kid: Kid) => void;
}) {
  const { width, height } = useWindowDimensions();
  const cardWidth = Math.min((width - 24 - 14) / 2, 320);
  const kidHeight = Math.max(200, Math.min(height - 230, cardWidth * 1.6));
  return (
    <ScrollView contentContainerStyle={styles.who}>
      <View style={styles.whoAsk}>
        <Text role="heading" style={styles.whoTitle}>
          Who will you be?
        </Text>
        <ReadToMe size="small" text="Who will you be?" />
      </View>
      <View style={styles.whoCards}>
        {kids.map((kid) => {
          const size = kidSize[kid];
          const scale = Math.min(kidHeight / size.h, (cardWidth - 28) / size.w);
          return (
            <Pressable
              key={kid}
              accessibilityRole="button"
              accessibilityLabel={kidNames[kid]}
              onPress={() => onPick(kid)}
              style={({ pressed }) => [
                styles.whoCard,
                { width: cardWidth },
                pressed && styles.pressed,
              ]}
            >
              <Image source={glow} style={styles.whoGlow} contentFit="fill" accessible={false} />
              <View
                accessibilityRole="image"
                accessibilityLabel={`A ${kidNames[kid].toLowerCase()} to make your own`}
                style={{ height: kidHeight, justifyContent: 'flex-end' }}
              >
                <View style={{ width: size.w * scale, height: size.h * scale }}>
                  <View style={{ transformOrigin: 'top left', transform: [{ scale }] }}>
                    <Zoom value={scale}>
                      <Hero look={lookOf(kid)} still />
                    </Zoom>
                  </View>
                </View>
              </View>
              <Text role="heading" style={styles.whoName}>
                {kidNames[kid]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

function Builder({
  start,
  canClose,
  onKid,
}: {
  readonly start: LookValues;
  /** Shows the X that saves the character and leaves. */
  readonly canClose: boolean;
  /** Goes back to girl or boy, handing over the look so far. */
  readonly onKid: (look: LookValues) => void;
}) {
  const ctrl = useController();
  const router = useRouter();
  const first = useLocalSearchParams<{ first?: string }>().first === '1';
  const [look, setLook] = useState<LookValues>(start);
  const [before, setBefore] = useState<readonly LookValues[]>([]);
  const [cheer, setCheer] = useState<Cheer>();
  /** The last pick couldn't be saved. */
  const [unsaved, setUnsaved] = useState(false);
  const [page, setPage] = useState<PageNumber>(0);
  const [tab, setTab] = useState<KidTab>('Hair');
  /** A height is picked with a close-up tab open, but shows on the whole kid. */
  const [whole, setWhole] = useState(false);
  const [addingToy, setAddingToy] = useState(false);
  const { width, height } = useWindowDimensions();
  const wide = width >= sideBySide;
  /** Every pick is saved as it is made, so the child never has to make their character again. */
  const latest = useRef(look);
  const wear = (next: LookValues) => {
    setLook(next);
    latest.current = next;
    // An earlier save that answers late says nothing about the look worn now.
    const settle = (failed: boolean) => {
      if (latest.current === next) setUnsaved(failed);
    };
    ctrl.fetch(saveAvatarLook, next).then(
      () => settle(false),
      () => settle(true),
    );
  };
  const set =
    <K extends keyof LookValues>(key: K) =>
    (value: LookValues[K]) =>
      wear({ ...look, [key]: value });
  /** Changes the kid, remembering how they were, with a hop and a sparkle. */
  const change = (part: KidPart, next: LookValues) => {
    setBefore((all) => [...all, look].slice(-undoSteps));
    setWhole(next.height !== look.height);
    wear(next);
    setCheer((c) => ({ part, count: (c?.count ?? 0) + 1 }));
  };
  const undo = () => {
    const last = before.at(-1);
    if (!last) return;
    setWhole(last.height !== look.height);
    // Undo is for the kid: the friend stays as dressed.
    wear({ ...last, ...friendOf(look) });
    setBefore(before.slice(0, -1));
  };

  const [save, saving, failed] = useSubmit(async () => {
    await ctrl.fetch(saveAvatarLook, look);
    // On the first visit, the library tour comes next.
    router.replace(first ? '/tour' : '/');
  });

  const onFriend = page === lastPage;
  const shortTitle = width < (canClose ? 420 : 360);
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const top = () => scroller.current?.scrollTo({ y: 0, animated: false });
  const openTab = (next: KidTab) => {
    setPage(pageOf(next));
    setTab(next);
    setWhole(false);
    top();
  };
  const turnTo = (next: PageNumber) => {
    // The kid leaves the stage for the friend's page: don't cheer again on return.
    setCheer(undefined);
    if (next !== lastPage) return openTab(pageTabs[next][0]);
    setPage(next);
    top();
  };
  if (addingToy) {
    const close = () => setAddingToy(false);
    const others = look.accessories.filter((a) => a !== favoriteToy);
    return (
      <AddToy
        onAdded={() => {
          change('outfit', { ...look, accessories: toggleAccessory(others, favoriteToy) });
          close();
        }}
        onRemoved={() => {
          wear({ ...look, accessories: others });
          close();
        }}
        onClose={close}
      />
    );
  }
  const choices = (
    <KidChoices
      tab={tab}
      look={look}
      strip={!wide}
      onChange={change}
      onAddToy={() => setAddingToy(true)}
      onFriend={(companion) => {
        wear(switchCompanion(look, companion));
        turnTo(lastPage);
      }}
    />
  );
  const bar = (
    <View style={styles.bar}>
      <RoundButton
        label={page === 0 ? 'Back to girl or boy' : 'Back'}
        onPress={() => {
          if (page === 0) return onKid(look);
          // Back from the friend's page is back among the friends to pick from.
          if (onFriend) return openTab('Friend');
          turnTo((page - 1) as PageNumber);
        }}
      >
        <View style={styles.back} />
      </RoundButton>
      <View style={styles.titles}>
        <Text role="heading" style={styles.title} numberOfLines={1}>
          {onFriend ? 'Your Companion' : shortTitle ? 'Your Avatar' : 'Create Your Avatar'}
        </Text>
        <View
          style={styles.steps}
          accessible
          accessibilityRole="image"
          accessibilityLabel={`Page ${page + 1} of ${lastPage + 1}`}
        >
          {Array.from({ length: lastPage + 1 }, (_, i) => (
            <View key={i} style={[styles.step, i <= page && styles.stepOn]} />
          ))}
        </View>
      </View>
      <View style={styles.tools}>
        <RoundButton
          label="Undo"
          onPress={undo}
          disabled={onFriend || before.length === 0}
          hidden={onFriend}
        >
          <Text style={styles.tool} accessible={false}>
            ↩
          </Text>
        </RoundButton>
        <RoundButton
          label="Surprise me"
          disabled={onFriend}
          hidden={onFriend}
          onPress={() =>
            change(
              page === 0 ? 'hair' : 'outfit',
              surprise(look, page === 0 ? 'features' : 'outfit'),
            )
          }
        >
          <Text style={styles.tool} accessible={false}>
            🎲
          </Text>
        </RoundButton>
        {canClose ? <CloseButton look={look} /> : null}
      </View>
    </View>
  );
  const stage = (w: number, h: number) => (
    <Stage
      look={look}
      w={w}
      h={h}
      friendOnly={onFriend}
      focus={whole ? 'body' : focusOf[tab]}
      cheer={cheer}
      onPart={(part) => openTab(tabOf[part])}
    />
  );
  const friend = (
    <View style={styles.friendPanel}>
      <Image
        source={companionRibbon.source}
        style={{ width: 300, height: (300 * companionRibbon.size.h) / companionRibbon.size.w }}
        contentFit="contain"
        accessibilityLabel="Customize Your Companion! Create a look that's uniquely yours."
      />
      <Friend look={look} set={set} />
      <MainButton label="Good Job So Far!" onPress={save} disabled={saving} />
      {failed || unsaved ? (
        <Text role="bodySm" style={styles.failedOnSky}>
          {saveFailedMessage}
        </Text>
      ) : (
        <Text role="bodySm" style={styles.savedNote}>
          Your character is saved.
        </Text>
      )}
    </View>
  );
  const kidPanel = (
    <View style={[styles.glass, wide ? styles.glassBeside : styles.glassBelow]}>
      <View style={styles.kidTabs} accessibilityRole="tablist">
        {pageTabs[page === lastPage ? 1 : page].map((name) => (
          <Pressable
            key={name}
            accessibilityRole="tab"
            accessibilityLabel={name}
            {...a11yState({ selected: tab === name })}
            onPress={() => openTab(name)}
            style={({ pressed }) => [
              styles.kidTab,
              tab === name && styles.kidTabOn,
              pressed && styles.pressed,
            ]}
          >
            <KidTabIcon tab={name} look={look} />
            <Text
              role="label"
              style={[styles.kidTabText, tab === name && styles.kidTabTextOn]}
              accessible={false}
            >
              {name}
            </Text>
          </Pressable>
        ))}
      </View>
      <ScrollView ref={scroller} style={styles.fill} contentContainerStyle={styles.choices}>
        {choices}
      </ScrollView>
      <View style={styles.next}>
        <MainButton label="Next" onPress={() => turnTo((page + 1) as PageNumber)} />
      </View>
    </View>
  );

  if (wide) {
    const w = Math.min(width, 1320);
    const panelWidth = Math.min(560, w * 0.46);
    const roomHeight = Math.max(420, height - barHeight - 24);
    return (
      <View style={[styles.fill, { width: w, alignSelf: 'center' }]}>
        {bar}
        <View style={styles.beside}>
          {stage(w - panelWidth - 16 * 3, roomHeight)}
          {onFriend ? (
            <ScrollView
              ref={scroller}
              style={{ width: panelWidth }}
              contentContainerStyle={styles.friendScroll}
            >
              {friend}
            </ScrollView>
          ) : (
            <View style={{ width: panelWidth, height: roomHeight }}>{kidPanel}</View>
          )}
        </View>
      </View>
    );
  }
  // On a phone the kid stays in sight above the choices.
  const stageHeight = Math.max(230, Math.min((height - barHeight) * 0.44, 470));
  return (
    <View style={styles.fill}>
      {bar}
      <View style={styles.stage}>{stage(Math.min(width - 8, 560), stageHeight)}</View>
      {onFriend ? (
        <ScrollView ref={scroller} contentContainerStyle={styles.friendScroll}>
          {friend}
        </ScrollView>
      ) : (
        kidPanel
      )}
    </View>
  );
}

/** The height of the bar along the top. */
const barHeight = 56;

const dot = { w: 44, h: 44 };
const tile = { w: 104, h: 98 };

/** The close-ups shown on choices and tabs, as [x, y, width] on each kid. */
const closeUp = {
  hair: { girl: [2, -66, 346], boy: [-8, -58, 344] },
  magic: { girl: [-14, -110, 372], boy: [-22, -88, 372] },
  back: { girl: [70, 190, 240], boy: [58, 238, 236] },
  set: { girl: [60, 184, 312], boy: [-14, 236, 396] },
  top: { girl: [94, 184, 222], boy: [36, 236, 290] },
  bottom: { girl: [96, 248, 230], boy: [48, 362, 290] },
  shoes: { girl: [116, 440, 220], boy: [52, 560, 310] },
  shoeTile: { girl: [116, 396, 214], boy: [52, 486, 310] },
  freckles: { girl: [176, 98, 108], boy: [122, 150, 132] },
  eyes: { girl: [150, 88, 146], boy: [116, 140, 146] },
  face: { girl: [92, 46, 214], boy: [58, 92, 224] },
  smile: { girl: [172, 116, 112], boy: [138, 172, 122] },
} as const satisfies Record<string, Readonly<Record<Kid, readonly [number, number, number]>>>;

/** A choice shown on the child's own character. */
function kidOption(
  label: string,
  look: LookValues,
  parts: Parts,
  view: readonly [number, number, number],
): Option {
  return {
    label,
    render: (size) => <KidWindow look={look} parts={parts} view={view} size={size} />,
  };
}

/** The look with bare legs, so no hem hides the tops of boots. */
function bareLegged(look: LookValues): LookValues {
  const { outfits, bottoms } = kidLayers[look.kid];
  const outfit = outfits.findIndex((o) => bottoms.some((b) => b.bare && b.name === o.bottom));
  return { ...look, outfit, pants: bottoms.findIndex((b) => b.name === outfits[outfit]?.bottom) };
}

/** The choices of one tab, each shown on the child's own character where it can be. */
function KidChoices({
  tab,
  look,
  strip,
  onChange,
  onAddToy,
  onFriend,
}: {
  readonly tab: KidTab;
  readonly look: LookValues;
  /** Lays each set of choices in one row to swipe. */
  readonly strip: boolean;
  readonly onChange: (part: KidPart, look: LookValues) => void;
  /** Opens "Add your own". */
  readonly onAddToy: () => void;
  /** Picks a friend and opens its dress-up page. */
  readonly onFriend: (companion: number) => void;
}) {
  const [cloth, setCloth] = useState<'top' | 'bottom'>('top');
  const kid = look.kid;
  const layers = kidLayers[kid];
  const pick =
    <K extends keyof LookValues>(part: KidPart, key: K) =>
    (value: LookValues[K]) => {
      // Tapping what is already picked changes nothing.
      if (value !== look[key]) onChange(part, { ...look, [key]: value });
    };
  const colorRow = (
    title: string,
    part: KidPart,
    garment: Garment,
    key: 'topColor' | 'bottomColor' | 'shoeColor',
  ) => (
    <Choices
      strip={strip}
      title={title}
      options={clothColors.map(([name], i) => colorOption(name, garmentColor(look, garment, i)))}
      picked={look[key]}
      onPick={pick(part, key)}
      size={dot}
    />
  );
  const patternRow = (title: string, part: KidPart, garment: Garment, color: number) => (
    <Choices
      strip={strip}
      title={title}
      options={patternsFor[garment].map((name) =>
        patternOption(name, garmentColor(look, garment, color)),
      )}
      picked={look[garment]}
      onPick={pick(part, garment)}
      size={{ w: 66, h: 58 }}
    />
  );
  switch (tab) {
    case 'Hair':
      return (
        <>
          <Choices
            strip={strip}
            title="Hair Style"
            options={layers.hair.map((name, hairStyle) =>
              kidOption(name, { ...look, hairStyle }, 'head', closeUp.hair[kid]),
            )}
            picked={look.hairStyle}
            onPick={pick('hair', 'hairStyle')}
            size={tile}
          />
          <Choices
            strip={strip}
            title="Hair Color"
            options={hairColors.map(([name, color]) =>
              colorOption(name, name === neonHair.name ? neonHair.swatch : color),
            )}
            picked={look.hairColor}
            onPick={pick('hair', 'hairColor')}
            size={dot}
          />
        </>
      );
    case 'Skin':
      return (
        <>
          <Choices
            strip={strip}
            title="Skin Tone"
            options={skinTones.map(([name, color]) => colorOption(name, color))}
            picked={look.skin}
            onPick={pick('skin', 'skin')}
            size={dot}
          />
          <Choices
            strip={strip}
            title="Freckles"
            options={freckles.map((name, amount) =>
              kidOption(name, { ...look, freckles: amount }, 'head', closeUp.freckles[kid]),
            )}
            picked={look.freckles}
            onPick={pick('skin', 'freckles')}
            size={{ w: 84, h: 66 }}
          />
          <Choices
            strip={strip}
            title="Height"
            options={heights.map(([name]) => wordOption(name))}
            picked={look.height}
            onPick={pick('outfit', 'height')}
            size={{ w: 100, h: 51 }}
          />
        </>
      );
    case 'Face':
      return (
        <FoldingChoices
          sets={[
            {
              title: 'Smile',
              options: smiles.map((name, smile) =>
                kidOption(name, { ...look, smile }, 'head', closeUp.smile[kid]),
              ),
              picked: look.smile,
              onPick: pick('eyes', 'smile'),
              shape: 0.77,
            },
            {
              title: 'Eye Color',
              options: eyeColors.map(([name], eye) =>
                kidOption(name, { ...look, eye }, 'head', closeUp.eyes[kid]),
              ),
              picked: look.eye,
              onPick: pick('eyes', 'eye'),
              shape: 0.6,
            },
            {
              title: 'Face Shape',
              options: faceShapes.map((name, faceShape) =>
                kidOption(name, { ...look, faceShape }, 'head', closeUp.face[kid]),
              ),
              picked: look.faceShape,
              onPick: pick('eyes', 'faceShape'),
              shape: 0.86,
            },
          ]}
        />
      );
    case 'Outfit': {
      // One won or bought stays among the choices while it is on.
      const all = layers.outfits.flatMap(({ from }, i) => (from && i !== look.outfit ? [] : [i]));
      const sets = all.filter((i) => layers.outfits[i]!.set);
      const tops = all.filter((i) => !layers.outfits[i]!.set);
      const loose = looseBottoms(kid);
      const isSet = sets.includes(look.outfit);
      /** Under a set, a bottom is shown and picked with the first top. */
      const withTop = isSet ? wearOutfit(look, tops[0]!) : look;
      const outfits = (title: string, own: readonly number[], view: 'set' | 'top') => ({
        title,
        options: own.map((outfit) =>
          kidOption(
            layers.outfits[outfit]!.name,
            wearOutfit(look, outfit),
            'clothes',
            closeUp[view][kid],
          ),
        ),
        picked: own.indexOf(look.outfit),
        onPick: (i: number) => {
          if (own[i] !== look.outfit) onChange('outfit', wearOutfit(look, own[i]!));
        },
        shape: 1.25,
      });
      return (
        <FoldingChoices
          first={isSet ? 0 : 1}
          sets={[
            outfits('Outfit sets', sets, 'set'),
            outfits('Tops', tops, 'top'),
            {
              title: 'Bottoms',
              options: loose.map((pants) =>
                kidOption(
                  layers.bottoms[pants]!.name,
                  { ...withTop, pants },
                  'clothes',
                  closeUp.bottom[kid],
                ),
              ),
              picked: isSet ? -1 : loose.indexOf(look.pants),
              onPick: (i) => {
                if (isSet || loose[i] !== look.pants)
                  onChange('outfit', { ...withTop, pants: loose[i]! });
              },
              shape: 1.25,
            },
          ]}
        />
      );
    }
    case 'Colors': {
      const outfit = layers.outfits[look.outfit]!;
      if (outfit.own)
        return (
          <Text role="body" style={styles.ownColors}>
            {`The ${outfit.name.toLowerCase()} keeps its own colors.`}
          </Text>
        );
      const parts = bottomOf(look) < 0 ? (['top'] as const) : (['top', 'bottom'] as const);
      const shownCloth = parts.length > 1 ? cloth : 'top';
      return (
        <>
          <View
            style={styles.halves}
            accessibilityRole="radiogroup"
            accessibilityLabel="Which part"
          >
            {parts.map((part) => (
              <Pressable
                key={part}
                accessibilityRole="radio"
                accessibilityLabel={part === 'top' ? 'Top' : 'Bottom'}
                {...a11yState({ checked: shownCloth === part })}
                onPress={() => setCloth(part)}
                style={[styles.half, shownCloth === part && styles.halfOn]}
              >
                <Text role="label" style={styles.halfText} accessible={false}>
                  {part === 'top' ? 'Top' : 'Bottom'}
                </Text>
              </Pressable>
            ))}
          </View>
          {shownCloth === 'top' ? (
            <>
              {colorRow('Top Color', 'outfit', 'top', 'topColor')}
              {patternRow('Top Pattern', 'outfit', 'top', look.topColor)}
            </>
          ) : (
            <>
              {colorRow('Bottom Color', 'outfit', 'bottom', 'bottomColor')}
              {patternRow('Bottom Pattern', 'outfit', 'bottom', look.bottomColor)}
            </>
          )}
        </>
      );
    }
    case 'Shoes': {
      const outfit = layers.outfits[look.outfit]!;
      if (outfit.shod)
        return (
          <Text role="body" style={styles.ownColors}>
            {`The ${outfit.name.toLowerCase()} set comes with its own shoes.`}
          </Text>
        );
      return (
        <>
          <Choices
            strip={strip}
            title="Shoe Style"
            options={layers.shoeStyles.map(({ name }, shoeStyle) =>
              kidOption(name, { ...bareLegged(look), shoeStyle }, 'clothes', closeUp.shoeTile[kid]),
            )}
            picked={look.shoeStyle}
            onPick={pick('shoes', 'shoeStyle')}
            size={tile}
          />
          {colorRow('Shoe Color', 'shoes', 'shoes', 'shoeColor')}
          {patternRow('Shoe Pattern', 'shoes', 'shoes', look.shoeColor)}
        </>
      );
    }
    case 'Magic':
      return <Magic look={look} onChange={onChange} onAddToy={onAddToy} />;
    case 'Friend':
      return (
        <Choices
          strip={false}
          title="Choose Your Companion"
          options={companionOptions}
          picked={look.companion}
          isOn={(i) => i === look.companion}
          says="Tap to dress one up"
          onPick={onFriend}
          size={{ w: 104, h: 92 }}
        />
      );
  }
}

/** Everything the kid can wear or carry, and the child's own toys. */
function Magic({
  look,
  onChange,
  onAddToy,
}: {
  readonly look: LookValues;
  readonly onChange: (part: KidPart, look: LookValues) => void;
  readonly onAddToy: () => void;
}) {
  const ctrl = useController();
  const { toys, held } = useSuspense(getToyBox);
  const kid = look.kid;
  const all: readonly Accessory[] = accessories;
  const worn = look.accessories.filter((a) => a !== favoriteToy || toys.length);
  const wear = (part: KidPart, next: readonly number[]) =>
    onChange(part, { ...look, accessories: next });
  const picture = (a: number): Option => {
    const accessory = all[a]!;
    const { name, place, sheet, back, vapor } = accessory;
    const wearing = { ...look, accessories: [a] };
    // A glow shows best around the kid's own head.
    if (sheet === 'hair' || vapor) return kidOption(name, wearing, 'all', closeUp.magic[kid]);
    // Worn on the back, so only the kid shows what it is.
    if (place === 'bag' && back) return kidOption(name, wearing, 'all', closeUp.back[kid]);
    return accessoryOption(accessory, kid, skinTones[look.skin]![1]);
  };
  const toggle = (a: number) => {
    const { place } = all[a]!;
    wear(
      place === 'neck' || place === 'bag' ? 'outfit' : 'hair',
      toggleAccessory(look.accessories, a),
    );
  };
  const tiles: readonly { option: Option; on: boolean; pick: () => void }[] = [
    {
      option: noneOption('None'),
      on: !worn.length,
      pick: () => {
        if (look.accessories.length) wear('hair', []);
      },
    },
    // Cutting a toy out of a photo needs the browser, so the iPhone app doesn't offer it yet.
    ...(Platform.OS === 'web'
      ? [
          {
            option: addOption(toys.length && isFull(toys) ? 'New toy' : 'Add your own'),
            on: false,
            pick: onAddToy,
          },
        ]
      : []),
    ...toys.map((toy, i) => ({
      option: toyOption(toy),
      on: worn.includes(favoriteToy) && i === held,
      pick: () => {
        // Swapping one toy for another keeps a toy in the hand.
        const carrying = worn.includes(favoriteToy);
        if (i !== held) void ctrl.fetch(holdToy, i);
        if (!carrying || i === held) toggle(favoriteToy);
      },
    })),
    ...accessoriesFor(kid)
      .filter((a) => a !== favoriteToy)
      .map((a) => ({ option: picture(a), on: worn.includes(a), pick: () => toggle(a) })),
  ];
  return (
    <Choices
      strip={false}
      title="Add a Little Magic"
      options={tiles.map((t) => t.option)}
      picked={-1}
      isOn={(i) => tiles[i]!.on}
      says={
        worn.length
          ? worn.map((a) => (a === favoriteToy ? nameOf(toys[held]!) : all[a]!.name)).join(', ')
          : 'Tap to wear or take off'
      }
      onPick={(i) => tiles[i]!.pick()}
      size={{ w: 92, h: 82 }}
    />
  );
}

/** A tab's picture: the part of the child's own character it changes, or a painted icon. */
function KidTabIcon({ tab, look }: { readonly tab: KidTab; readonly look: LookValues }) {
  const size = { w: 40, h: 36 };
  const kid = look.kid;
  switch (tab) {
    case 'Hair':
      return <KidWindow look={look} parts="head" view={closeUp.hair[kid]} size={size} />;
    case 'Skin':
      return (
        <View style={styles.round}>
          {colorOption('', skinTones[look.skin]![1]).render({ w: 30, h: 30 })}
        </View>
      );
    case 'Face':
      return (
        <View style={styles.eyeIcon}>
          <KidWindow look={look} parts="head" view={closeUp.eyes[kid]} size={{ w: 50, h: 28 }} />
        </View>
      );
    case 'Shoes':
      return <KidWindow look={look} parts="clothes" view={closeUp.shoes[kid]} size={size} />;
    case 'Outfit':
      return <TabIcon index={1} size={36} />;
    case 'Colors':
      return <TabIcon index={2} size={36} />;
    case 'Magic':
      return <TabIcon index={3} size={36} />;
    case 'Friend':
      return <TabIcon index={4} size={36} />;
  }
}

function Tab({
  label,
  on,
  onPress,
  children,
}: {
  readonly label: string;
  readonly on: boolean;
  readonly onPress: () => void;
  readonly children: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      {...a11yState({ selected: on })}
      onPress={onPress}
      style={[styles.tab, on && styles.tabOn]}
    >
      {children}
      <Text role="label" style={[styles.tabText, on && styles.tabTextOn]} accessible={false}>
        {label}
      </Text>
    </Pressable>
  );
}

type Setter = <K extends keyof LookValues>(key: K) => (value: LookValues[K]) => void;

const companionOptions: Option[] = companions.map((c) => friendFace(c, companionLabel(c)));

/** A friend's face, from whichever kind of art it has. */
function friendFace(c: (typeof companions)[number], name: string): Option {
  const art = c.art;
  if ('drawn' in art) return drawnPetOption(name, art.drawn);
  if ('cut' in art) return cutPetOption(name, art.cut);
  return paintedPetOption(name, art.painted);
}

/** The dress-up page's tabs, each with its icon in the tab sheet. */
const friendTabs = [
  ['Outfits', 0],
  ['Markings', 2],
  ['Style Details', 3],
] as const;
type FriendTab = (typeof friendTabs)[number][0];

/**
 * Page 3, "Customize Your Companion!": the friend picked on page 2, dressed up
 * at once. Three tabs: whole painted outfits, markings (each friend has its
 * own), and girl or boy (girls get eyelashes) and eye colour. Each choice shows
 * the friend as it would look. Fur always stays as Vanessa painted it. Its name
 * stays its own, and the Moonmoths come as they are.
 */
function Friend({ look, set }: { readonly look: LookValues; readonly set: Setter }) {
  const [tab, setTab] = useState<FriendTab>('Outfits');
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
  const cell = { w: 76, h: 76 };
  const plain = (name: string, i: number) => (i === 0 ? 'Just me' : name);
  const grid =
    tab === 'Outfits' ? (
      <OptionGrid
        title="Outfits"
        options={thingsFor(look.companion, 'head').map((name, petHead) =>
          friendOption(plain(name, petHead), { ...look, petHead }),
        )}
        picked={look.petHead}
        onPick={set('petHead')}
        cell={cell}
      />
    ) : tab === 'Markings' ? (
      <OptionGrid
        title="Markings"
        options={markingsFor(look.companion).map((name, petMarkings) =>
          friendOption(plain(name, petMarkings), { ...look, petMarkings }),
        )}
        picked={look.petMarkings}
        onPick={set('petMarkings')}
        cell={cell}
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
        <OptionRow
          title="Eye Color"
          options={petEyeColors.map(([name, color]) =>
            colorOption(name, color || petLayers[pet].eye),
          )}
          picked={look.petEye}
          onPick={set('petEye')}
          size={{ w: 44, h: 44 }}
        />
      </View>
    );
  return (
    <View>
      <View style={styles.tabs} accessibilityRole="tablist">
        {friendTabs.map(([name, icon]) => (
          <Tab key={name} label={name} on={tab === name} onPress={() => setTab(name)}>
            <TabIcon index={icon} />
          </Tab>
        ))}
      </View>
      <Parchment>
        <View style={styles.gridBox}>{grid}</View>
      </Parchment>
    </View>
  );
}

/** A tab's picture (a hat, a shirt, a paint palette or sparkles), or the paw. */
function TabIcon({ index, size = 44 }: { readonly index: number; readonly size?: number }) {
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

/** A small glass button on the bar. */
function RoundButton({
  label,
  onPress,
  disabled = false,
  hidden = false,
  children,
}: {
  readonly label: string;
  readonly onPress: () => void;
  readonly disabled?: boolean;
  /** Keeps its room, so the title stays in the middle. */
  readonly hidden?: boolean;
  readonly children: React.ReactNode;
}) {
  if (hidden) return <View style={styles.roundButtonRoom} />;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      {...a11yState({ disabled })}
      style={({ pressed }) => [
        styles.roundButton,
        disabled && styles.dimmed,
        pressed && styles.pressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

/** Leaves the builder for the page the child came from, once `look` is saved. */
function CloseButton({ look }: { readonly look?: LookValues }) {
  const ctrl = useController();
  const router = useRouter();
  const [close, closing, failed] = useSubmit(async () => {
    if (look) await ctrl.fetch(saveAvatarLook, look);
    if (router.canGoBack()) router.back();
    else router.replace('/');
  });
  return (
    <View>
      <RoundButton label="Save and close" onPress={close} disabled={closing}>
        <View style={[styles.cross, { transform: [{ rotate: '45deg' }] }]} />
        <View style={[styles.cross, { transform: [{ rotate: '-45deg' }] }]} />
      </RoundButton>
      {failed ? (
        <Text role="bodySm" accessibilityLiveRegion="polite" style={styles.closeFailed}>
          {saveFailedMessage}
        </Text>
      ) : null}
    </View>
  );
}

function MainButton({
  label,
  onPress,
  disabled = false,
}: {
  readonly label: string;
  readonly onPress: () => void;
  readonly disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      {...a11yState({ disabled })}
      style={({ pressed }) => [styles.main, disabled && styles.dimmed, pressed && styles.pressed]}
    >
      <Text role="heading" style={styles.mainText}>
        {`★  ${label}  ★`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ownColors: { color: storybook.onGlass, textAlign: 'center', padding: 24 },
  page: { flex: 1, backgroundColor: storybook.sky },
  sky: { position: 'absolute', inset: 0 },
  fill: { flex: 1 },
  pressed: { transform: [{ scale: 0.95 }] },
  who: { alignItems: 'center', justifyContent: 'center', flexGrow: 1, padding: 12, gap: 20 },
  whoTitle: { color: storybook.onGlass, fontSize: 32, lineHeight: 40, textAlign: 'center' },
  whoAsk: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  whoCards: { flexDirection: 'row', gap: 14 },
  whoCard: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: storybook.frameLine,
    backgroundColor: storybook.glassCard,
    overflow: 'hidden',
    boxShadow: `0 0 22px ${storybook.frameGlow}`,
  },
  whoGlow: { position: 'absolute', inset: 0 },
  whoName: { color: storybook.onGlass, fontSize: 28, lineHeight: 36 },
  bar: {
    zIndex: 1,
    height: barHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  titles: { alignItems: 'center', gap: 4, flexShrink: 1 },
  title: { color: storybook.onGlass, fontSize: 21, lineHeight: 26, textAlign: 'center' },
  steps: { flexDirection: 'row', gap: 6 },
  step: { width: 22, height: 4, borderRadius: 2, backgroundColor: storybook.glassEdge },
  stepOn: { backgroundColor: storybook.gold },
  tools: { flexDirection: 'row', gap: 6 },
  tool: { color: storybook.onGlass, fontSize: 20, lineHeight: 26 },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: storybook.glassEdge,
    backgroundColor: storybook.glassButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundButtonRoom: { width: 44, height: 44 },
  back: {
    width: 12,
    height: 12,
    marginLeft: 5,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderRadius: 2,
    borderColor: storybook.onGlass,
    transform: [{ rotate: '45deg' }],
  },
  cross: {
    position: 'absolute',
    width: 20,
    height: 3,
    borderRadius: 2,
    backgroundColor: storybook.onGlass,
  },
  closeFailed: {
    position: 'absolute',
    top: 50,
    right: 0,
    width: 200,
    padding: 10,
    borderRadius: 14,
    textAlign: 'center',
    color: storybook.onGlass,
    backgroundColor: storybook.sky,
  },
  whoClose: { position: 'absolute', top: 6, right: 12, zIndex: 1 },
  stage: { alignItems: 'center' },
  beside: { flex: 1, flexDirection: 'row', gap: 16, paddingHorizontal: 16 },
  glass: {
    flex: 1,
    backgroundColor: storybook.glass,
    borderWidth: 1.5,
    borderColor: storybook.glassEdge,
    overflow: 'hidden',
    boxShadow: '0 -6px 30px rgba(8, 5, 34, 0.45)',
  },
  glassBeside: { borderRadius: 30 },
  glassBelow: {
    marginTop: 6,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderBottomWidth: 0,
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
  },
  kidTabs: { flexDirection: 'row', gap: 6, padding: 8 },
  kidTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  kidTabOn: { backgroundColor: storybook.button, borderColor: storybook.buttonEdge },
  kidTabText: { color: storybook.onGlassQuiet, fontSize: 14, lineHeight: 17 },
  kidTabTextOn: { color: storybook.buttonText, fontWeight: '700' },
  choices: { paddingBottom: 12 },
  next: { alignItems: 'center', paddingVertical: 8, paddingHorizontal: 12 },
  halves: { flexDirection: 'row', gap: 8, paddingHorizontal: 16 },
  half: {
    flex: 1,
    minHeight: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: storybook.glassEdge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  halfOn: { backgroundColor: storybook.button, borderColor: storybook.gold },
  halfText: { color: storybook.onGlass, fontWeight: '700' },
  round: { width: 30, height: 30, borderRadius: 15, overflow: 'hidden', marginVertical: 3 },
  eyeIcon: { height: 36, justifyContent: 'center' },
  friendScroll: { alignItems: 'center', paddingHorizontal: 12, paddingBottom: 32 },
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
  main: {
    minWidth: 220,
    height: 52,
    paddingHorizontal: 24,
    borderRadius: 26,
    borderWidth: 2.5,
    borderColor: storybook.buttonEdge,
    backgroundColor: storybook.button,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow:
      'inset 0 0 12px rgba(30, 15, 70, 0.45), 0 0 16px rgba(170, 150, 255, 0.5), 0 6px 14px rgba(0, 0, 0, 0.3)',
  },
  mainText: { color: storybook.buttonText, fontSize: 22 },
  dimmed: { opacity: 0.55 },
  savedNote: { color: storybook.onGlassQuiet, textAlign: 'center' },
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
  note: { color: storybook.accent, textAlign: 'center', paddingVertical: 12 },
});
