import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { ToyInHand } from '@/toy/ToyInHand';
import { Whole } from '@/ui/Whole';

import {
  type Face,
  faces,
  fitted,
  freckleDots,
  headFit,
  kidSize,
  smileSheet,
  wornSheet,
} from './art';
import { Charm } from './Charm';
import { Crop } from './Crop';
import { glowHair } from './glowArt';
import { heldThing, strapOver, topHolding } from './holding';
import { PieceLights, ShopPiece } from './ShopPiece';
import { shopShoeArt } from './shopShoes';
import { kidSheets } from './kid-sheets';
import type { LookValues } from './look';
import { bagFor, pieceFor } from './pieces';
import { poseArt, type PoseArt, type PoseName } from './poses';
import {
  accessories,
  type Accessory,
  bottomOf,
  type Box,
  eyeColors,
  faceShapes,
  garmentColor,
  hairColors,
  hairMagic,
  kidLayers,
  neonHair,
  paintedOutfit,
  patternInk,
  patternsFor,
  skinTones,
  skinDepth,
  smiles,
  styleUnderHat,
  type Garment,
  type Kid,
  type WornMagic,
} from './options';
import { Zoom } from './zoom';

/** A gentle sway, as if breathing. */
const idle = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
  '25%': { transform: [{ translateY: -2 }, { rotate: '0.5deg' }] },
  '50%': { transform: [{ translateY: -3.5 }, { rotate: '0deg' }] },
  '75%': { transform: [{ translateY: -1.5 }, { rotate: '-0.5deg' }] },
  '100%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
});

/** Flames and sparks drift between two shapes: slow and soft, never a flash. */
const drift = [
  css.keyframes({ '0%': { opacity: 1 }, '50%': { opacity: 0.2 }, '100%': { opacity: 1 } }),
  css.keyframes({ '0%': { opacity: 0.2 }, '50%': { opacity: 1 }, '100%': { opacity: 0.2 } }),
] as const;

/** Vapor leaves the head, thins and fades. A second puff, half a cycle later, keeps the glow even. */
const vapor = css.keyframes({
  '0%': { opacity: 0, transform: [{ scale: 0.8 }] },
  '35%': { opacity: 0.9, transform: [{ scale: 0.93 }] },
  '65%': { opacity: 0.7, transform: [{ scale: 1.04 }] },
  '100%': { opacity: 0, transform: [{ scale: 1.17 }] },
});

/** When the eyes blink, in percent of the loop: once, then later a quick double blink. */
const blinkTimes = [
  { closing: 0.4, shut: 1.7, opening: 2.5, open: 5 },
  { closing: 63, shut: 64.2, opening: 64.8, open: 66.6 },
  { closing: 67.6, shut: 68.8, opening: 69.5, open: 71.9 },
] as const;
type EyeState = { opacity: number; transform: { scaleY: number }[] };
const blink = (open: EyeState, almost: EyeState, shut: EyeState) =>
  css.keyframes({
    '0%': open,
    ...Object.fromEntries(
      blinkTimes.flatMap((t) => [
        [`${t.closing}%`, open],
        [`${t.shut - 0.2}%`, almost],
        [`${t.shut}%`, shut],
        [`${t.opening}%`, shut],
        [`${t.opening + 0.2}%`, almost],
        [`${t.open}%`, open],
      ]),
    ),
    '100%': open,
  });
const eyeState = (opacity: number, scaleY: number): EyeState => ({
  opacity,
  transform: [{ scaleY }],
});
/** The open eye narrows down to its lower lid; there the closed lashes take its place. */
const blinks = {
  eye: blink(eyeState(1, 1), eyeState(1, 0.3), eyeState(0, 0.22)),
  lashes: blink(eyeState(0, 0.8), eyeState(0, 0.8), eyeState(1, 1)),
};
const blinking = {
  position: 'absolute',
  left: 0,
  top: 0,
  right: 0,
  bottom: 0,
  // Where the lashes of a closed eye lie.
  transformOrigin: '50% 86%',
  animationDuration: '7.4s',
  // Each newly picked look starts this over, so a blink never comes while it changes.
  animationDelay: '4s',
  // Without it the closed lashes lie on the open eyes until the first blink's delay is over.
  animationFillMode: 'backwards',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'ease-in-out',
} as const;

/** What each frame of a sheet holds, top to bottom. White shapes are tinted to a picked colour. */
const headFrame = {
  hairBehind: 0,
  shadeBehind: 1,
  skin: 2,
  hair: 3,
  shade: 4,
  // The lock on the far side, behind the cheek so the whole face shows.
  farHair: 5,
  farShade: 6,
  count: 7,
} as const;
const neonFrame = { behind: 0, front: 1, far: 2, count: 3 } as const;
/** Behind the kid twice, to fade between; a glow on the hair behind and in front; over it twice; on the far lock. */
const magicFrame = {
  behind: [0, 1],
  hairBehind: 2,
  hair: 3,
  over: [4, 5],
  farHair: 6,
  count: 7,
} as const;
/** The jaw, over the head's skin and under the hair. */
const jawFrame = { skin: 0, ink: 1, count: 2 } as const;
/** Eyes, then the blush and the marks (brows and nose) once per depth of skin. */
const faceFrame = {
  iris: 1,
  eyes: 2,
  // 3 is an eyelid, which nothing draws.
  lashes: 4,
  blush: [0, 6, 8],
  marks: [5, 7, 9],
  count: 10,
} as const;
const legFrame = { skin: 0, shade: 1, count: 2 } as const;
/** The leg going into the shoe, then the shoe. Boots have it all again, cut to stay under a hem. */
const shoeFrame = { skin: 0, shape: 1, shade: 2, count: 3 } as const;
const topFrame = { skin: 0, shape: 1, shade: 2, count: 3 } as const;
/** Each layer of a hand is its skin, then its shade with the thing it holds. */
const handFrame = { under: 0, over: 2, count: 4 } as const;
/** A thing on the shoulder is cut to go behind the head, once for every face shape. */
const shoulderFrame = { each: 2, count: 2 * faceShapes.length } as const;
const bottomFrame = { shape: 0, shade: 1, count: 2 } as const;
/** A pose's own face: a round jaw, shut eyes and a laugh. */
const poseFaceFrame = { jaw: 0, jawInk: 1, eyes: 2, mouth: 3, count: 4 } as const;

/** One frame of a layer sheet, where it sits on the kid. */
function Frame({
  source,
  box: [x, y, w, h],
  index,
  count,
  tint,
}: {
  readonly source: number;
  readonly box: readonly [number, number, number, number];
  readonly index: number;
  readonly count: number;
  readonly tint?: string;
}) {
  return (
    <Crop
      source={source}
      sheet={[w, h * count]}
      from={[0, index * h]}
      at={[x, y]}
      size={[w, h]}
      tint={tint}
    />
  );
}

/** Hairstyles that leave the shoulder bare or lie in front of it, so nothing on the back shows over them. */
const hairInFront: ReadonlySet<string> = new Set([
  'Two braids',
  'Side braid',
  'Low ponytail',
  'Box braids',
  'Bald',
]);

/** Which of the kid's layers to draw: all of them, or just the head or the clothes for a preview. */
export type Parts = 'all' | 'head' | 'clothes';

/**
 * The kid as picked in the builder. Like a video-game character, it is one
 * body with swappable layers: hair behind, body, shoes, outfit, head, face and
 * accessories, each colour a tinted shape under the painting's own light, dark
 * and ink. Drawn at the painting's own size; the stage scales it. It sways and
 * blinks unless `still`. In a `pose`, its hands are not free to hold anything.
 */
export function Hero({
  look,
  still,
  sways = true,
  parts = 'all',
  pose,
}: {
  readonly look: LookValues;
  readonly still: boolean;
  /** False when what is around it sways already. */
  readonly sways?: boolean;
  readonly parts?: Parts;
  readonly pose?: PoseName;
}) {
  const kid = look.kid;
  const { w, h } = kidSize[kid];
  const posed = pose && poseArt(pose, kid);
  const worn: readonly Accessory[] =
    parts === 'all'
      ? look.accessories
          .flatMap((a) => accessories[a] ?? [])
          .filter((a) => !posed || a.place !== 'bag')
      : [];
  const painted = worn.filter((a) => a.sheet === 'piece');
  const charms = worn.filter((a) => a.sheet === 'charm');
  /** What moves over the head goes up with it, what flies around the kid doesn't. */
  const moving = (layer: 'behind' | 'front', around: boolean) =>
    charms.map((a) =>
      (a.place === 'around') === around ? (
        <Charm key={a.name} accessory={a} look={look} layer={layer} still={still} />
      ) : null,
    );
  const onBack = painted.find((a) => a.place === 'back');
  const strap = worn.find((a) => a.sheet === 'strap');
  const bald = kidLayers[kid].hair[look.hairStyle] === 'Bald';
  const fits = worn.filter((a) => a.sheet === 'worn');
  const magic = parts === 'all' ? hairMagic(look.accessories) : undefined;
  const hat = worn.some((a) => a.hat);
  const allHair = worn.some((a) => a.allHair);
  const headLook = hat ? { ...look, hairStyle: styleUnderHat(kid, look.hairStyle, allHair) } : look;
  const styleName = kidLayers[kid].hair[headLook.hairStyle]!;
  const hairTo = posed?.layers.hairTo?.[styleName];
  const head = parts !== 'clothes';
  const clothes = parts !== 'head';
  const face = faces[kid][look.faceShape]!;
  const up = posed ? posed.headUp[look.faceShape]! : face.up;
  // Some things and bags are painted in the hand that closes around them.
  const hand = clothes
    ? worn.find((a) => (a.sheet === 'hand' || a.sheet === 'held') && heldThing(kid, a.frame))
    : undefined;
  const thing = hand && heldThing(kid, hand.frame);
  const raised = hand?.raised === true;

  return (
    <View style={{ width: w, height: h }}>
      <Sway still={still || !sways}>
        {moving('behind', true)}
        <OnHead by={up} pose={posed}>
          {moving('behind', false)}
          {magic ? <MagicLayer look={headLook} magic={magic} layer="behind" still={still} /> : null}
          {painted.map((a) =>
            a.back && a.place === 'head' ? (
              <PieceOn key={a.name} look={look} name={a.back} drifts={a.vapor && !still} />
            ) : null,
          )}
        </OnHead>
        <OnNeckline pose={posed}>
          {worn.map((a) => {
            const back = a.behind ? a.frame : a.over ? undefined : a.back;
            return back && a.place !== 'head' ? (
              <PieceOn key={a.name} look={look} name={back} />
            ) : null;
          })}
        </OnNeckline>
        {strap && !(clothes && kidLayers[kid].outfits[look.outfit]!.full) ? (
          <PieceOn look={look} name={strap.frame} />
        ) : null}
        <Above y={hairTo}>
          <OnHead by={up} pose={posed}>
            {head ? <HairBehind look={headLook} hat={hat} magic={magic} /> : null}
            {head && posed?.farBehind ? <FarHair look={headLook} hat={hat} magic={magic} /> : null}
          </OnHead>
        </Above>
        {onBack?.over && onBack.back ? <PieceOn look={look} name={onBack.back} /> : null}
        {clothes && posed ? <PosedClothes look={look} pose={posed} /> : null}
        {clothes && !posed ? (
          <Clothes
            look={look}
            bag={worn.find((a) => a.sheet === 'held' && a !== hand)}
            hand={hand}
            strap={strap?.frame}
          />
        ) : null}
        {onBack && !onBack.behind ? <PieceOn look={look} name={onBack.frame} /> : null}
        <OnNeckline pose={posed}>
          {painted.map((a) =>
            a.place === 'neck' || a.place === 'bag' ? (
              <PieceOn key={a.name} look={look} name={a.frame} still={still} />
            ) : null,
          )}
          <View style={{ position: 'absolute', top: -(posed?.layers.scarfUp ?? 0) }}>
            {fits.map((a) => (a.under ? <OnNeck key={a.name} kid={kid} name={a.frame} /> : null))}
          </View>
        </OnNeckline>
        <Above y={hairTo}>
          <OnHead by={up} pose={posed}>
            {head && !posed?.farBehind ? <FarHair look={headLook} hat={hat} magic={magic} /> : null}
          </OnHead>
        </Above>
        {clothes && posed?.cheekOverArm ? <RaisedArm look={look} pose={posed} /> : null}
        <OnHead by={up} pose={posed}>
          {head ? (
            <Head look={headLook} hat={hat} magic={magic} still={still} pose={posed} />
          ) : null}
          {onBack?.over && !hairInFront.has(styleName) ? (
            <PieceOn look={look} name={onBack.over} />
          ) : null}
          {thing && raised ? (
            <OnHead by={-face.up} pose={undefined}>
              <OnShoulder {...thing} skin={skinTones[look.skin]![1]} faceShape={look.faceShape} />
            </OnHead>
          ) : null}
          {/* Over the hair and under a hat, whose flaps may cover the ears. */}
          {painted.map((a) =>
            a.place === 'ears' ? (
              <PieceOn key={a.name} look={look} name={a.frame} still={still} />
            ) : null,
          )}
          {bald && worn.some((a) => a.clip) ? <PieceOn look={look} name="slim" /> : null}
          {painted.map((a) =>
            a.place === 'head'
              ? [a.frame, ...(a.parts ?? [])].map((name) => (
                  <PieceOn key={name} look={look} name={name} still={still} />
                ))
              : null,
          )}
          {moving('front', false)}
          {fits.map((a) =>
            a.under ? null : <OnFace key={a.name} kid={kid} face={face} name={a.frame} />,
          )}
        </OnHead>
        {clothes && posed ? <PosedArms look={look} pose={posed} /> : null}
        {/* In front of long hair too, so braids never hide what the kid holds. */}
        {hand?.frame === 'toy' ? <ToyInHand kid={kid} /> : null}
        {thing && !raised ? (
          <InHand {...thing} skin={skinTones[look.skin]![1]} layer="over" />
        ) : null}
        {moving('front', true)}
      </Sway>
    </View>
  );
}

/** Sways the kid gently from the feet, unless `still`. */
export function Sway({
  still,
  children,
}: {
  readonly still: boolean;
  readonly children: ReactNode;
}) {
  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        { transformOrigin: '50% 100%' },
        !still && {
          animationName: idle,
          animationDuration: '4.8s',
          animationIterationCount: 'infinite',
          animationTimingFunction: 'ease-in-out',
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Moves what is worn around the neck to where a pose has the neckline. */
function OnNeckline({
  pose,
  children,
}: {
  readonly pose: PoseArt | undefined;
  readonly children: ReactNode;
}) {
  if (!pose) return children;
  const [left, top] = pose.layers.neck;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left, top, width: 0, height: 0 }}>
      {children}
    </View>
  );
}

/** Moves the head and all it wears: up off the shoulders for a face with a longer chin, and to where a pose has it. */
function OnHead({
  by,
  pose,
  children,
}: {
  readonly by: number;
  readonly pose: PoseArt | undefined;
  readonly children: ReactNode;
}) {
  if (!pose && by === 0) return children;
  const { at, by: moved, tilt } = pose?.layers.head ?? { at: [0, 0], by: [0, 0], tilt: 0 };
  return (
    <View
      pointerEvents="none"
      style={[
        { position: 'absolute', left: moved[0], top: moved[1], width: 0, height: 0 },
        {
          transformOrigin: `${at[0]}px ${at[1]}px`,
          transform: [{ rotate: `${tilt}deg` }, { translateY: -by }],
        },
      ]}
    >
      {children}
    </View>
  );
}

/** The hair's own colour under flames, so no line of brown or black shows at an edge of the fire. */
const emberHair: Readonly<Record<string, string>> = {
  fire: '#F28C2E',
  'fire:Blue': '#2E8FE0',
  'fire:Rainbow': '#8FBF7A',
};

/** The hairstyle's sheet, with the hair tucked in if a hat is over it. */
function headSheet(look: LookValues, hat: boolean, magic: WornMagic | undefined) {
  const sheets = kidSheets[look.kid];
  return {
    source: (hat ? sheets.hairUnderHat : sheets.hair)[look.hairStyle]!,
    box: kidLayers[look.kid].heads[look.hairStyle]!,
    count: headFrame.count,
    hair: (magic && emberHair[magic.frame]) ?? hairColors[look.hairColor]![1],
  };
}

/** Glowing strands over the hair, when its colour has them. */
function Neon({
  look,
  hat,
  layer,
}: {
  readonly look: LookValues;
  readonly hat: boolean;
  readonly layer: 'behind' | 'front' | 'far';
}) {
  const neon = neonHair[hairColors[look.hairColor]![0]];
  if (!neon) return null;
  const sheets = kidSheets[look.kid];
  const strands = neon.color
    ? glowHair[`${hat ? 'neonUnderHat' : 'neon'}:${neon.color}`]![look.kid]
    : hat
      ? sheets.neonUnderHat
      : sheets.neon;
  const source = strands[look.hairStyle];
  if (source === undefined) return null;
  const box = kidLayers[look.kid].heads[look.hairStyle]!;
  return <Frame source={source} box={box} index={neonFrame[layer]} count={neonFrame.count} />;
}

/** The fire or electricity cut to the shape of the hairstyle. */
function magicSheet(look: LookValues, { kind, frame }: WornMagic) {
  return {
    source: (glowHair[frame]?.[look.kid] ?? kidSheets[look.kid][kind])[look.hairStyle]!,
    box: kidLayers[look.kid][kind][look.hairStyle]!,
    count: magicFrame.count,
  };
}

/** Flames or sparks around the hair or over it, fading slowly from one shape into another. */
function MagicLayer({
  look,
  magic,
  layer,
  still,
}: {
  readonly look: LookValues;
  readonly magic: WornMagic;
  readonly layer: 'behind' | 'over';
  readonly still: boolean;
}) {
  const sheet = magicSheet(look, magic);
  const [first, second] = magicFrame[layer];
  if (still) return <Frame {...sheet} index={first} />;
  return [first, second].map((index, i) => (
    <Animated.View
      key={index}
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        animationName: drift[i]!,
        animationDuration: '4s',
        animationIterationCount: 'infinite',
        animationTimingFunction: 'ease-in-out',
      }}
    >
      <Frame {...sheet} index={index} />
    </Animated.View>
  ));
}

/** The hair that falls behind the shoulders. */
function HairBehind({
  look,
  hat,
  magic,
}: {
  readonly look: LookValues;
  readonly hat: boolean;
  readonly magic: WornMagic | undefined;
}) {
  const { hair, ...sheet } = headSheet(look, hat, magic);
  return (
    <>
      <Frame {...sheet} index={headFrame.hairBehind} tint={hair} />
      {magic ? <Frame {...magicSheet(look, magic)} index={magicFrame.hairBehind} /> : null}
      <Frame {...sheet} index={headFrame.shadeBehind} />
      <Neon look={look} hat={hat} layer="behind" />
    </>
  );
}

/** The lock on the far side, behind the cheek. */
function FarHair({
  look,
  hat,
  magic,
}: {
  readonly look: LookValues;
  readonly hat: boolean;
  readonly magic: WornMagic | undefined;
}) {
  const { hair, ...sheet } = headSheet(look, hat, magic);
  return (
    <>
      <Frame {...sheet} index={headFrame.farHair} tint={hair} />
      {magic ? <Frame {...magicSheet(look, magic)} index={magicFrame.farHair} /> : null}
      <Frame {...sheet} index={headFrame.farShade} />
      <Neon look={look} hat={hat} layer="far" />
    </>
  );
}

function Head({
  look,
  hat,
  magic,
  still,
  pose,
}: {
  readonly look: LookValues;
  readonly hat: boolean;
  readonly magic: WornMagic | undefined;
  readonly still: boolean;
  readonly pose: PoseArt | undefined;
}) {
  const { hair, ...sheet } = headSheet(look, hat, magic);
  const skin = skinTones[look.skin]![1];
  const face = faces[look.kid][look.faceShape]!;
  const { box } = face;
  const sheets = kidSheets[look.kid].faces[look.faceShape]!;
  const paint = { source: sheets.face, count: faceFrame.count };
  const depth = skinDepth(look.skin);
  const jaw = { source: sheets.jaw, box: face.jaw, count: jawFrame.count };
  return (
    <>
      <Frame {...sheet} index={headFrame.skin} tint={skin} />
      <Frame {...jaw} index={jawFrame.skin} tint={skin} />
      <Frame {...jaw} index={jawFrame.ink} />
      {pose && look.faceShape === 0 ? (
        <>
          <PoseFace {...{ look, pose }} index={poseFaceFrame.jaw} tint={skin} />
          <PoseFace {...{ look, pose }} index={poseFaceFrame.jawInk} />
        </>
      ) : null}
      <Frame {...paint} box={box} index={faceFrame.blush[depth]} />
      <Freckles kid={look.kid} face={face} amount={look.freckles} />
      <Eyes look={look} still={still || pose !== undefined} closed={pose?.layers.closed} />
      <Frame {...paint} box={box} index={faceFrame.marks[depth]} />
      {pose?.layers.laughs ? null : (
        <Fitted
          source={smileSheet}
          sheet="smiles"
          index={look.smile + depth * smiles.length}
          face={face}
          at={face.mouth}
          scale={1}
        />
      )}
      {pose ? (
        <>
          <PoseFace {...{ look, pose }} index={poseFaceFrame.eyes} />
          <PoseFace {...{ look, pose }} index={poseFaceFrame.mouth} />
        </>
      ) : null}
      <Without corner={pose?.layers.hairOff?.[kidLayers[look.kid].hair[look.hairStyle]!]}>
        <Frame {...sheet} index={headFrame.hair} tint={hair} />
        {magic ? <Frame {...magicSheet(look, magic)} index={magicFrame.hair} /> : null}
        <Frame {...sheet} index={headFrame.shade} />
        <Neon look={look} hat={hat} layer="front" />
        {magic ? <MagicLayer look={look} magic={magic} layer="over" still={still} /> : null}
      </Without>
    </>
  );
}

/** Both eyes but the `closed` ones; each blinks inside its own box unless `still`. */
function Eyes({
  look,
  still,
  closed = [],
}: {
  readonly look: LookValues;
  readonly still: boolean;
  readonly closed: readonly number[] | undefined;
}) {
  const { box, lids } = faces[look.kid][look.faceShape]!;
  const paint = {
    source: kidSheets[look.kid].faces[look.faceShape]!.face,
    count: faceFrame.count,
  };
  const eyes = (at: Face['box']) => (
    <>
      <Frame {...paint} box={at} index={faceFrame.iris} tint={eyeColors[look.eye]![1]} />
      <Frame {...paint} box={at} index={faceFrame.eyes} />
    </>
  );
  if (still && closed.length === 0) return eyes(box);
  return lids.map(([x, y, width, height], side) => {
    if (closed.includes(side)) return null;
    const at: Face['box'] = [-x, -y, box[2], box[3]];
    return (
      <View
        // The same two eyes for every face, so a new shape doesn't start the blink over.
        key={side}
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: box[0] + x,
          top: box[1] + y,
          width,
          height,
          overflow: 'hidden',
        }}
      >
        {still ? (
          eyes(at)
        ) : (
          <>
            <Animated.View style={[blinking, { animationName: blinks.eye }]}>
              {eyes(at)}
            </Animated.View>
            <Animated.View style={[blinking, { animationName: blinks.lashes }]}>
              <Frame {...paint} box={at} index={faceFrame.lashes} />
            </Animated.View>
          </>
        )}
      </View>
    );
  });
}

/**
 * Legs, shoes, bottom and top, each painted to go over the one before. Trousers
 * fall over the shoes, but slim ones tuck into boots.
 */
function Clothes({
  look,
  bag,
  hand,
  strap,
}: {
  readonly look: LookValues;
  readonly bag: Accessory | undefined;
  readonly hand: Accessory | undefined;
  /** A guitar whose strap lies over the top. */
  readonly strap: string | undefined;
}) {
  const { outfits, bottoms, shoeStyles, legs: legBox, grip } = kidLayers[look.kid];
  const sheets = kidSheets[look.kid];
  const skin = skinTones[look.skin]![1];
  const outfit = outfits[look.outfit]!;
  const worn = bottomOf(look);
  const bottom = bottoms[worn];
  const bare = bottom ? bottom.bare : outfit.bare;
  const { boots, sold } = shoeStyles[look.shoeStyle]!;
  const tucked = !bare && boots && bottom?.slim;
  const legs = { source: sheets.legs, box: legBox, count: legFrame.count };
  const thing = hand && heldThing(look.kid, hand.frame);
  // An arm that is up is painted with the top.
  const fist = hand?.raised ? undefined : thing;
  const garment = thing
    ? topHolding(look.kid, look.outfit, hand.raised)
    : { ...sheets.tops[paintedOutfit(look.kid, look.outfit)]!, box: outfit.box };
  const top = { source: garment.sheet, box: garment.box, count: topFrame.count };
  const topColor = garmentColor(look, 'top', look.topColor);
  const bottomColor = garmentColor(look, 'bottom', look.bottomColor);
  // Slim trousers go on down into the boots, where a bare leg would show.
  const shoes = outfit.shod ? null : sold ? (
    <SoldShoes look={look} skin={skin} fit={tucked ? 'tucked' : bare ? 'whole' : 'under'} />
  ) : (
    <Shoes look={look} skin={tucked ? bottomColor : skin} under={!bare && !tucked} />
  );
  const trousers = bottom ? (
    <Cloth
      sheet={sheets.bottoms[worn]!}
      box={bottom.box}
      frames={bottomFrame}
      garment="bottom"
      pick={outfit.own ? 0 : look.bottom}
      color={bottomColor}
    />
  ) : null;
  return (
    <>
      {bare ? (
        <>
          <Frame {...legs} index={legFrame.skin} tint={skin} />
          <Frame {...legs} index={legFrame.shade} />
        </>
      ) : null}
      {tucked ? null : shoes}
      {tucked && sold?.mouth ? (
        // They end inside, or they would show beside a boot that is narrower than their hem.
        <View
          style={{
            position: 'absolute',
            width: kidSize[look.kid].w,
            height: sold.mouth,
            overflow: 'hidden',
          }}
        >
          {trousers}
        </View>
      ) : (
        trousers
      )}
      {tucked ? shoes : null}
      {fist ? <InHand {...fist} skin={skin} layer="under" /> : null}
      <Frame {...top} index={topFrame.skin} tint={skin} />
      <Cloth
        sheet={garment}
        box={garment.box}
        frames={topFrame}
        garment="top"
        pick={outfit.own ? 0 : look.top}
        color={topColor}
      />
      {fist && outfit.wrist ? (
        <PastCuff {...outfit.wrist}>
          <InHand {...fist} skin={skin} layer="under" />
        </PastCuff>
      ) : null}
      {bag ? <Bag name={bag.frame} kid={look.kid} grip={grip} /> : null}
      {strap && outfit.full ? <PieceOn look={look} name={strap} /> : null}
      {strap ? <Frame {...strapOver(look.kid, look.outfit)} index={0} count={1} /> : null}
    </>
  );
}

/** Shut eyes, a laugh and a jaw painted for the first face, moved to where another face has them. */
function PoseFace({
  look,
  pose: { sheets, layers },
  index,
  tint,
}: {
  readonly look: LookValues;
  readonly pose: PoseArt;
  readonly index: number;
  readonly tint?: string;
}) {
  const [round, face] = [faces[look.kid][0]!, faces[look.kid][look.faceShape]!];
  const [from, to] = [eyeLine(round), eyeLine(face)];
  const [x, y, w, h] = layers.face;
  // Turned and sized from between the eyes, or from the middle of the mouth.
  const middle = ({ mouth: [mx, my] }: Face, { x: ex, y: ey, gap, tilt }: typeof from) => {
    const [across, down] = index === poseFaceFrame.mouth ? [mx * gap, my * gap] : [0, 0];
    return [
      ex + across * Math.cos(tilt) - down * Math.sin(tilt),
      ey + across * Math.sin(tilt) + down * Math.cos(tilt),
    ] as const;
  };
  const [[fx, fy], [tx, ty]] = [middle(round, from), middle(face, to)];
  return (
    <View
      style={{
        position: 'absolute',
        left: tx - fx,
        top: ty - fy,
        width: 0,
        height: 0,
        transformOrigin: `${fx}px ${fy}px`,
        transform: [{ rotate: `${to.tilt - from.tilt}rad` }, { scale: to.gap / from.gap }],
      }}
    >
      <Frame
        source={sheets.face}
        box={[x, y, w, h]}
        index={index}
        count={poseFaceFrame.count}
        tint={tint}
      />
    </View>
  );
}

/** Legs, shoes, bottom and top as painted in a pose, after what runs on under them. */
function PosedClothes({
  look,
  pose: { sheets, layers },
}: {
  readonly look: LookValues;
  readonly pose: PoseArt;
}) {
  const { outfits, bottoms, shoeStyles } = kidLayers[look.kid];
  const skin = skinTones[look.skin]![1];
  const at = paintedOutfit(look.kid, look.outfit);
  const outfit = outfits[look.outfit]!;
  const worn = bottomOf(look);
  const bottom = bottoms[worn];
  const bare = bottom ? bottom.bare : outfit.bare;
  const boots = shoeStyles[look.shoeStyle]!.boots;
  // Boots go over gathered and slim trousers, and under wide ones.
  const over = boots && bottom && !bare && layers.bottoms[worn]!.tucks;
  const legs = { source: sheets.legs, box: layers.legs, count: legFrame.count };
  const shoes = outfit.shod ? null : (
    <Footwear
      look={look}
      sheet={sheets.shoes[look.shoeStyle]!}
      box={layers.shoes[look.shoeStyle]!.box}
      cut={boots}
      skin={skin}
      under={!bare && !over}
    />
  );
  // Neither legs nor what is painted above a shoe come out over a long skirt or a folded knee.
  const legsFrom = (bottom ? layers.bottoms[worn]! : layers.tops[at]!).legsFrom;
  const topUnder = sheets.topUnders?.[at];
  const bottomUnder = bottom && sheets.bottomUnders?.[worn];
  return (
    <>
      {topUnder ? (
        <Cloth
          sheet={topUnder}
          box={layers.tops[at]!.under!}
          frames={bottomFrame}
          garment="top"
          pick={0}
          color={garmentColor(look, 'top', look.topColor)}
        />
      ) : null}
      {bare ? (
        <Below y={legsFrom}>
          <Frame {...legs} index={legFrame.skin} tint={skin} />
          <Frame {...legs} index={legFrame.shade} />
        </Below>
      ) : null}
      {bottomUnder ? (
        <Cloth
          sheet={bottomUnder}
          box={layers.bottoms[worn]!.under!}
          frames={bottomFrame}
          garment="bottom"
          pick={0}
          color={garmentColor(look, 'bottom', look.bottomColor)}
        />
      ) : null}
      {over ? null : <Below y={legsFrom}>{shoes}</Below>}
      {bottom ? (
        <Cloth
          sheet={sheets.bottoms[worn]!}
          box={layers.bottoms[worn]!.box}
          frames={bottomFrame}
          garment="bottom"
          pick={outfit.own ? 0 : look.bottom}
          color={garmentColor(look, 'bottom', look.bottomColor)}
        />
      ) : null}
      {over ? shoes : null}
      <PosedTop look={look} sheet={sheets.tops[at]!} box={layers.tops[at]!.box} />
    </>
  );
}

/** How far everything reaches that is cut off along a level line. */
const wide = 1200;

/** Hides what is above `y`, such as a knee that a long skirt covers. */
function Below({ y, children }: { readonly y: number | undefined; readonly children: ReactNode }) {
  if (y === undefined) return children;
  return (
    <View style={[clipped, { top: y }]}>
      <View style={{ position: 'absolute', left: wide / 2, top: -y }}>{children}</View>
    </View>
  );
}

/** Hides what is below `y`, such as the tip of long hair behind a knee. */
function Above({ y, children }: { readonly y: number | undefined; readonly children: ReactNode }) {
  if (y === undefined) return children;
  return (
    <View style={[clipped, { top: y - wide }]}>
      <View style={{ position: 'absolute', left: wide / 2, top: wide - y }}>{children}</View>
    </View>
  );
}

/** Leaves out what is both right of and below `corner`. */
function Without({
  corner,
  children,
}: {
  readonly corner: readonly [x: number, y: number] | undefined;
  readonly children: ReactNode;
}) {
  if (!corner) return children;
  const [x, y] = corner;
  return (
    <>
      {/* The two parts overlap a little, or a fine line shows where they meet. */}
      <Above y={y + 0.8}>{children}</Above>
      <View style={[clipped, { left: x - wide, top: y }]}>
        <View style={{ position: 'absolute', left: wide - x, top: -y }}>{children}</View>
      </View>
    </>
  );
}

const clipped = {
  position: 'absolute',
  left: -wide / 2,
  width: wide,
  height: wide,
  overflow: 'hidden',
} as const;

/** The raised arm again, to go in front of long hair. */
function RaisedArm({ look, pose }: { readonly look: LookValues; readonly pose: PoseArt }) {
  const at = paintedOutfit(look.kid, look.outfit);
  const { arm } = pose.layers.tops[at]!;
  const sheet = pose.sheets.arms?.[at];
  return sheet && arm ? <PosedTop look={look} sheet={sheet} box={arm} /> : null;
}

/** What the arms and hands do in front of the face and long hair, and the sparks around them. */
function PosedArms({ look, pose }: { readonly look: LookValues; readonly pose: PoseArt }) {
  const { sheets, layers, cheekOverArm } = pose;
  const hands = sheets.hands !== undefined &&
    layers.hands && { source: sheets.hands, box: layers.hands, count: legFrame.count };
  return (
    <>
      {cheekOverArm ? null : <RaisedArm look={look} pose={pose} />}
      {hands ? (
        <>
          <Frame {...hands} index={legFrame.skin} tint={skinTones[look.skin]![1]} />
          <Frame {...hands} index={legFrame.shade} />
        </>
      ) : null}
      <Frame source={sheets.sparks} box={layers.sparks} index={0} count={1} />
    </>
  );
}

function PosedTop({
  look,
  sheet,
  box,
}: {
  readonly look: LookValues;
  readonly sheet: PoseArt['sheets']['tops'][number];
  readonly box: PoseArt['layers']['legs'];
}) {
  return (
    <>
      <Frame
        source={sheet.sheet}
        box={box}
        index={topFrame.skin}
        count={topFrame.count}
        tint={skinTones[look.skin]![1]}
      />
      <Cloth
        sheet={sheet}
        box={box}
        frames={topFrame}
        garment="top"
        pick={kidLayers[look.kid].outfits[look.outfit]!.own ? 0 : look.top}
        color={garmentColor(look, 'top', look.topColor)}
      />
    </>
  );
}

/** Shows only what is below a line across the wrist, so an arm goes in front of a cape or skirt and still comes out of its sleeve. */
function PastCuff({
  x,
  y,
  slope,
  children,
}: {
  readonly x: number;
  readonly y: number;
  /** In degrees. */
  readonly slope: number;
  readonly children: ReactNode;
}) {
  const reach = 200;
  const place = { position: 'absolute', width: 2 * reach, height: 2 * reach } as const;
  return (
    <View
      pointerEvents="none"
      style={[
        place,
        { left: x - reach, top: y, overflow: 'hidden' },
        { transformOrigin: '50% 0%', transform: [{ rotate: `${slope}deg` }] },
      ]}
    >
      <View
        style={[
          place,
          { left: 0, top: 0, transformOrigin: '50% 0%', transform: [{ rotate: `${-slope}deg` }] },
        ]}
      >
        <View style={{ position: 'absolute', left: reach - x, top: -y }}>{children}</View>
      </View>
    </View>
  );
}

/** The closed hand around a thing: the part up the sleeve, or the hand and the thing over it. */
export function InHand({
  source,
  box,
  skin,
  layer,
}: {
  readonly source: number;
  readonly box: readonly [number, number, number, number];
  readonly skin: string;
  readonly layer: 'under' | 'over';
}) {
  const sheet = { source, box, count: handFrame.count };
  const index = handFrame[layer];
  return (
    <>
      <Frame {...sheet} index={index} tint={skin} />
      <Frame {...sheet} index={index + 1} />
    </>
  );
}

/** A thing on the shoulder with the hand that holds it, in front of long hair but behind the face. */
function OnShoulder({
  source,
  box,
  skin,
  faceShape,
}: {
  readonly source: number;
  readonly box: Box;
  readonly skin: string;
  readonly faceShape: number;
}) {
  const sheet = { source, box, count: shoulderFrame.count };
  const index = shoulderFrame.each * faceShape;
  return (
    <>
      <Frame {...sheet} index={index} tint={skin} />
      <Frame {...sheet} index={index + 1} />
    </>
  );
}

/** A garment in its colour and pattern, under the painting's light, dark and ink. */
function Cloth({
  sheet: { sheet, pattern },
  box,
  frames,
  offset = 0,
  copies = 1,
  garment,
  pick,
  color,
}: {
  readonly sheet: { readonly sheet: number; readonly pattern?: number };
  readonly box: readonly [number, number, number, number];
  readonly frames: { readonly shape: number; readonly shade: number; readonly count: number };
  /** Skips to a later copy of the frames, out of `copies`. */
  readonly offset?: number;
  readonly copies?: number;
  readonly garment: Garment;
  readonly pick: number;
  readonly color: string;
}) {
  const cloth = { source: sheet, box, count: frames.count * copies };
  return (
    <>
      <Frame {...cloth} index={offset + frames.shape} tint={color} />
      {pattern === undefined ? null : (
        <Pattern source={pattern} box={box} garment={garment} pick={pick} color={color} />
      )}
      <Frame {...cloth} index={offset + frames.shade} />
    </>
  );
}

/** The shoes with the leg going into them; `under` keeps tall boots and frilly socks below a trouser hem. */
function Shoes({
  look,
  ...rest
}: {
  readonly look: LookValues;
  readonly skin: string;
  readonly under: boolean;
}) {
  const { box, boots, socks } = kidLayers[look.kid].shoeStyles[look.shoeStyle]!;
  return (
    <Footwear
      look={look}
      sheet={kidSheets[look.kid].shoes[look.shoeStyle]!}
      box={box}
      cut={boots || socks}
      {...rest}
    />
  );
}

function Footwear({
  look,
  sheet,
  box,
  cut,
  skin,
  under,
}: {
  readonly look: LookValues;
  readonly sheet: { readonly sheet: number; readonly pattern?: number };
  readonly box: readonly [number, number, number, number];
  /** Whether the sheet has the shoes once more, cut to stay under a hem. */
  readonly cut: boolean | undefined;
  readonly skin: string;
  readonly under: boolean;
}) {
  const { boots } = kidLayers[look.kid].shoeStyles[look.shoeStyle]!;
  const copies = cut ? 2 : 1;
  const offset = cut && under ? shoeFrame.count : 0;
  return (
    <>
      <Frame
        source={sheet.sheet}
        box={box}
        count={shoeFrame.count * copies}
        index={offset + shoeFrame.skin}
        tint={skin}
      />
      <Cloth
        sheet={sheet}
        box={box}
        frames={shoeFrame}
        offset={offset}
        copies={copies}
        garment="shoes"
        pick={under && boots ? 0 : look.shoes}
        color={garmentColor(look, 'shoes', look.shoeColor)}
      />
    </>
  );
}

/**
 * Shoes from the Lumi shop, in their own colours, with the leg going into them.
 * Boots have both cut to stay under a hem, and one more for trousers tucked in.
 */
function SoldShoes({
  look,
  skin,
  fit,
}: {
  readonly look: LookValues;
  readonly skin: string;
  readonly fit: 'whole' | 'under' | 'tucked';
}) {
  const { box, boots, sold } = kidLayers[look.kid].shoeStyles[look.shoeStyle]!;
  const source = shopShoeArt[sold!.art]![look.kid];
  const sheet = { source, box, count: boots ? (sold!.mouth ? 5 : 4) : 2 };
  if (fit === 'tucked') return <Frame {...sheet} index={4} />;
  const first = boots && fit === 'under' ? 2 : 0;
  return (
    <>
      <Frame {...sheet} index={first} tint={skin} />
      <Frame {...sheet} index={first + 1} />
    </>
  );
}

/** A bag hanging from the fist: the handle passes under the fingers, drawn next. */
function Bag({
  name,
  kid,
  grip: [gx, gy],
}: {
  readonly name: string;
  readonly kid: Kid;
  readonly grip: readonly [number, number];
}) {
  const bag = bagFor(name);
  if (!bag) return null;
  const s = kidLayers[kid].gripSize;
  const [x, y, w, h] = bag.box;
  return (
    <Frame source={bag.source} box={[gx + x * s, gy + y * s, w * s, h * s]} index={0} count={1} />
  );
}

/** A painted accessory cut to fit this kid. */
function PieceOn({
  look,
  name,
  drifts = false,
  still = true,
}: {
  readonly look: LookValues;
  readonly name: string;
  /** Whether the parts of it that can move rest. */
  readonly still?: boolean;
  /** Whether it floats away from the head like vapor, over and over. */
  readonly drifts?: boolean;
}) {
  const piece = pieceFor(name, look.kid);
  if (!piece) return null;
  const { source, under = [], lift, by } = piece;
  const layers = kidLayers[look.kid];
  const [x, y, w, h] = by?.[layers.hair[look.hairStyle]!] ?? piece.box;
  const hair = layers.hair[look.hairStyle]!;
  const up = lift?.[hair] ?? 0;
  const own = Math.max(
    under.indexOf(layers.outfits[paintedOutfit(look.kid, look.outfit)]!.name),
    under.indexOf(hair),
  );
  if (piece.turn !== undefined) {
    return <ShopPiece piece={piece} name={name} up={up} still={still} />;
  }
  const art = { source, index: own + 1, count: under.length + 1 };
  if (!drifts)
    return (
      <>
        <Frame {...art} box={[x, y - up, w, h]} />
        <PieceLights
          name={name}
          box={[x, y - up, w, h]}
          glint={piece.glint?.[own + 1]}
          still={still}
        />
      </>
    );
  return (['0s', '-3.5s'] as const).map((delay) => (
    <Animated.View
      key={delay}
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: x,
        top: y - up,
        width: w,
        height: h,
        animationName: vapor,
        animationDuration: '7s',
        animationDelay: delay,
        animationIterationCount: 'infinite',
        animationTimingFunction: 'linear',
      }}
    >
      <Frame {...art} box={[0, 0, w, h]} />
    </Animated.View>
  ));
}

/** Something worn on the face, placed by its eyes. */
function OnFace({
  kid,
  face,
  name,
}: {
  readonly kid: Kid;
  readonly face: Face;
  readonly name: string;
}) {
  const { scale, up } = headFit[kid];
  return (
    <Fitted
      source={wornSheet}
      sheet="worn"
      index={fitted.worn.names.indexOf(name)}
      face={face}
      at={[0, -up * scale]}
      scale={scale}
    />
  );
}

/** Something worn around the neck, which is the same under every face. */
function OnNeck({ kid, name }: { readonly kid: Kid; readonly name: string }) {
  const { scale, neckUp } = headFit[kid];
  return (
    <Fitted
      source={wornSheet}
      sheet="worn"
      index={fitted.worn.names.indexOf(name)}
      face={faces[kid][0]!}
      at={[0, -neckUp * scale]}
      scale={scale}
    />
  );
}

/**
 * A frame drawn around a point on the face, turned with the head's tilt. `at`
 * is the point, in eye-gaps from the middle of the eyes.
 */
function Fitted({
  source,
  sheet,
  index,
  face,
  at: [ax, ay],
  scale,
}: {
  readonly source: number;
  readonly sheet: 'worn' | 'smiles';
  readonly index: number;
  readonly face: Face;
  readonly at: readonly [number, number];
  readonly scale: number;
}) {
  const { frame, names } = fitted[sheet];
  const { x, y, gap, tilt } = eyeLine(face);
  const s = gap * scale;
  const [fx, fy, w, h] = [frame[0] * s, frame[1] * s, frame[2] * s, frame[3] * s];
  // A frame turns about its own middle, so find where that lands.
  const [dx, dy] = [ax * gap + fx + w / 2, ay * gap + fy + h / 2];
  const cx = x + dx * Math.cos(tilt) - dy * Math.sin(tilt);
  const cy = y + dx * Math.sin(tilt) + dy * Math.cos(tilt);
  return (
    <Crop
      source={source}
      sheet={[w, h * names.length]}
      from={[0, index * h]}
      at={[cx - w / 2, cy - h / 2]}
      size={[w, h]}
      style={{ transform: [{ rotate: `${tilt}rad` }] }}
    />
  );
}

/** The middle of a face's eyes, the distance between them, and the head's tilt in radians. */
function eyeLine({ eyes: [[lx, ly], [rx, ry]] }: Face) {
  return {
    x: (lx + rx) / 2,
    y: (ly + ry) / 2,
    gap: Math.hypot(rx - lx, ry - ly),
    tilt: Math.atan2(ry - ly, rx - lx),
  };
}

/** A pattern on a garment, under its light and shade. Plain has no frame of its own. */
function Pattern({
  source,
  box,
  garment,
  pick,
  color,
}: {
  readonly source: number;
  readonly box: readonly [number, number, number, number];
  readonly garment: Garment;
  readonly pick: number;
  readonly color: string;
}) {
  if (pick === 0) return null;
  const names = patternsFor[garment];
  return (
    <Frame
      source={source}
      box={box}
      index={pick - 1}
      count={names.length - 1}
      tint={patternInk(names[pick]!, color)}
    />
  );
}

/**
 * A close-up of the kid, for choices and tabs: `view` is the corner and width
 * of the part to show, on the kid; it fills `size`.
 */
export function KidWindow({
  look,
  parts,
  view: [x, y, w],
  size,
  still = true,
}: {
  readonly look: LookValues;
  readonly parts: Parts;
  readonly view: readonly [x: number, y: number, w: number];
  readonly size: { readonly w: number; readonly h: number };
  /** Whether the kid holds still, as in a small picture. */
  readonly still?: boolean;
}) {
  const scale = size.w / w;
  return (
    <View
      // Its painted layers are one picture. The button around it has the name.
      accessibilityRole="image"
      aria-hidden
      pointerEvents="none"
      style={{ width: size.w, height: size.h, overflow: 'hidden' }}
    >
      <View
        style={{
          position: 'absolute',
          left: -x * scale,
          top: -y * scale,
          width: kidSize[look.kid].w,
          height: kidSize[look.kid].h,
          transformOrigin: 'top left',
          transform: [{ scale }],
        }}
      >
        <Zoom value={scale}>
          <Whole look={{ look, parts }}>{(shown) => <Hero {...shown} still={still} />}</Whole>
        </Zoom>
      </View>
    </View>
  );
}

/**
 * A point on the round face, moved to the same place on another: it keeps its
 * spot between the eyes and the mouth.
 */
function moveTo(face: Face, round: Face, [px, py]: readonly [number, number]) {
  const [from, to] = [eyeLine(round), eyeLine(face)];
  const [dx, dy] = [(px - from.x) / from.gap, (py - from.y) / from.gap];
  const down = (dy * Math.cos(from.tilt) - dx * Math.sin(from.tilt)) / round.mouth[1];
  const across = dx * Math.cos(from.tilt) + dy * Math.sin(from.tilt);
  // The far cheek is narrower on the other faces.
  const near = face === round ? across : Math.min(across, 0.3 + (across - 0.3) * 0.35);
  const along = near + down * (face.mouth[0] - round.mouth[0]);
  const deep = down * face.mouth[1];
  return [
    to.x + to.gap * (along * Math.cos(to.tilt) - deep * Math.sin(to.tilt)),
    to.y + to.gap * (along * Math.sin(to.tilt) + deep * Math.cos(to.tilt)),
  ] as const;
}

function Freckles({
  kid,
  face,
  amount,
}: {
  readonly kid: Kid;
  readonly face: Face;
  readonly amount: number;
}) {
  if (amount === 0) return null;
  const dots = freckleDots[kid]
    .filter((_, i) => amount === 3 || (amount === 2 ? i % 2 === 0 : i % 3 === 0))
    .map(([x, y, r]) => [...moveTo(face, faces[kid][0]!, [x, y]), r] as const);
  return (
    <>
      {dots.map(([x, y, r]) => (
        <View
          key={`${x}-${y}`}
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: x - r,
            top: y - r,
            width: r * 2,
            height: r * 2,
            borderRadius: r,
            backgroundColor: '#C8704F',
            opacity: 0.8,
          }}
        />
      ))}
    </>
  );
}
