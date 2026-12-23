import { View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import {
  accessorySheet,
  collar,
  drawnAccessoryFrames,
  drawnAccessorySheet,
  earLobe,
  eyes,
  freckleDots,
  kidSize,
  paintedAccessoryFrames,
  pursePlace,
} from './art';
import { Crop } from './Crop';
import { kidSheets } from './kid-sheets';
import type { LookValues } from './look';
import {
  accessories,
  eyeColors,
  garmentColor,
  hairColors,
  kidLayers,
  patternInk,
  patternsFor,
  skinTones,
  type Garment,
  type Kid,
} from './options';

/** A gentle sway, as if breathing. */
const idle = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
  '25%': { transform: [{ translateY: -2 }, { rotate: '0.5deg' }] },
  '50%': { transform: [{ translateY: -3.5 }, { rotate: '0deg' }] },
  '75%': { transform: [{ translateY: -1.5 }, { rotate: '-0.5deg' }] },
  '100%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
});

/** Eyelids close and open: once, then later a quick double blink. */
const blinkFor = (h: number) =>
  css.keyframes({
    '0%': { height: 0 },
    '1.3%': { height: h },
    '2.1%': { height: h },
    '4.2%': { height: 0 },
    '63%': { height: 0 },
    '64.2%': { height: h },
    '64.8%': { height: h },
    '66.4%': { height: 0 },
    '67.6%': { height: h },
    '68.2%': { height: h },
    '70.2%': { height: 0 },
    '100%': { height: 0 },
  });
const blinks: Readonly<Record<Kid, ReturnType<typeof blinkFor>>> = {
  girl: blinkFor(kidLayers.girl.face[3]),
  boy: blinkFor(kidLayers.boy.face[3]),
};

/** Her socks, under every outfit. */
const sockColor = '#F4E3D6';

/** What each frame of a sheet holds, top to bottom. White shapes are tinted to a picked colour. */
const headFrame = { hairBehind: 0, shadeBehind: 1, skin: 2, hair: 3, shade: 4, count: 5 } as const;
const faceFrame = { blush: 0, iris: 1, features: 2, lids: 3, lashes: 4, count: 5 } as const;
const bodyFrame = { skin: 0, socks: 1, shade: 2, count: 3 } as const;
const shoeFrame = { shape: 0, shade: 1, count: 2 } as const;
const outfitFrame = { skin: 0, top: 1, bottom: 2, shade: 3, count: 4 } as const;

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

/** Which of the kid's layers to draw: all of them, or just the head or the clothes for a preview. */
export type Parts = 'all' | 'head' | 'clothes';

/**
 * The kid as picked in the builder. Like a video-game character, it is one
 * body with swappable layers: hair behind, body, shoes, outfit, head, face and
 * accessories, each colour a tinted shape under the painting's own light, dark
 * and ink. Drawn at the painting's own size; the stage scales it. It sways and
 * blinks unless `still`.
 */
export function Hero({
  look,
  still,
  parts = 'all',
}: {
  readonly look: LookValues;
  readonly still: boolean;
  readonly parts?: Parts;
}) {
  const kid = look.kid;
  const { w, h } = kidSize[kid];
  const behind: Placed[] = [];
  const overClothes: Placed[] = [];
  const front: Placed[] = [];
  if (parts === 'all')
    for (const a of look.accessories) placeAccessory(kid, a, behind, overClothes, front);
  const head = parts !== 'clothes';
  const clothes = parts !== 'head';

  return (
    <View style={{ width: w, height: h }}>
      <Animated.View
        style={[
          { position: 'absolute', left: 0, top: 0, width: w, height: h },
          { transformOrigin: '50% 100%' },
          !still && {
            animationName: idle,
            animationDuration: '4.8s',
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
          },
        ]}
      >
        {behind.map(renderPlaced)}
        {head ? <HairBehind look={look} /> : null}
        {clothes ? <Clothes look={look} /> : null}
        {overClothes.map(renderPlaced)}
        {head ? <Head look={look} still={still} /> : null}
        {front.map(renderPlaced)}
      </Animated.View>
    </View>
  );
}

function headSheet(look: LookValues) {
  return {
    source: kidSheets[look.kid].hair[look.hairStyle]!,
    box: kidLayers[look.kid].head,
    count: headFrame.count,
    hair: hairColors[look.hairColor]![1],
  };
}

/** The hair that falls behind the shoulders. */
function HairBehind({ look }: { readonly look: LookValues }) {
  const { hair, ...sheet } = headSheet(look);
  return (
    <>
      <Frame {...sheet} index={headFrame.hairBehind} tint={hair} />
      <Frame {...sheet} index={headFrame.shadeBehind} />
    </>
  );
}

function Head({ look, still }: { readonly look: LookValues; readonly still: boolean }) {
  const { hair, ...sheet } = headSheet(look);
  const skin = skinTones[look.skin]![1];
  const box = kidLayers[look.kid].face;
  const face = { source: kidSheets[look.kid].face, count: faceFrame.count };
  const lidBox = [0, 0, box[2], box[3]] as const;
  return (
    <>
      <Frame {...sheet} index={headFrame.skin} tint={skin} />
      <Frame {...sheet} index={headFrame.hair} tint={hair} />
      <Frame {...sheet} index={headFrame.shade} />
      <Frame {...face} box={box} index={faceFrame.blush} />
      <Freckles kid={look.kid} amount={look.freckles} />
      <Frame {...face} box={box} index={faceFrame.iris} tint={eyeColors[look.eye]![1]} />
      <Frame {...face} box={box} index={faceFrame.features} />
      {still ? null : (
        <Animated.View
          pointerEvents="none"
          style={{
            position: 'absolute',
            left: box[0],
            top: box[1],
            width: box[2],
            height: 0,
            overflow: 'hidden',
            animationName: blinks[look.kid],
            animationDuration: '7.4s',
            animationDelay: '1.2s',
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
          }}
        >
          <Frame {...face} box={lidBox} index={faceFrame.lids} tint={skin} />
          <Frame {...face} box={lidBox} index={faceFrame.lashes} />
        </Animated.View>
      )}
    </>
  );
}

/** The body, shoes and outfit. The outfit's sheet also holds its hands. */
function Clothes({ look }: { readonly look: LookValues }) {
  const layers = kidLayers[look.kid];
  const sheets = kidSheets[look.kid];
  const skin = skinTones[look.skin]![1];
  const outfit = sheets.outfits[look.outfit]!;
  const body = { source: sheets.body, box: layers.body, count: bodyFrame.count };
  const shoes = { source: sheets.shoes, box: layers.shoes, count: shoeFrame.count };
  const worn = { source: outfit.sheet, box: layers.outfit, count: outfitFrame.count };
  const color = (garment: Garment, pick: number) =>
    garmentColor(look.kid, look.outfit, garment, pick);
  const top = color('top', look.topColor);
  const bottom = color('bottom', look.bottomColor);
  const shoe = color('shoes', look.shoeColor);
  return (
    <>
      <Frame {...body} index={bodyFrame.skin} tint={skin} />
      <Frame {...body} index={bodyFrame.socks} tint={sockColor} />
      <Frame {...body} index={bodyFrame.shade} />
      <Frame {...shoes} index={shoeFrame.shape} tint={shoe} />
      <Pattern
        source={sheets.shoesPattern}
        box={layers.shoes}
        garment="shoes"
        pick={look.shoes}
        color={shoe}
      />
      <Frame {...shoes} index={shoeFrame.shade} />
      <Frame {...worn} index={outfitFrame.skin} tint={skin} />
      <Frame {...worn} index={outfitFrame.top} tint={top} />
      <Pattern source={outfit.top} box={layers.outfit} garment="top" pick={look.top} color={top} />
      <Frame {...worn} index={outfitFrame.bottom} tint={bottom} />
      <Pattern
        source={outfit.bottom}
        box={layers.outfit}
        garment="bottom"
        pick={look.bottom}
        color={bottom}
      />
      <Frame {...worn} index={outfitFrame.shade} />
    </>
  );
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
}: {
  readonly look: LookValues;
  readonly parts: Parts;
  readonly view: readonly [x: number, y: number, w: number];
  readonly size: { readonly w: number; readonly h: number };
}) {
  const scale = size.w / w;
  return (
    <View pointerEvents="none" style={{ width: size.w, height: size.h, overflow: 'hidden' }}>
      <View
        style={{
          position: 'absolute',
          left: -x * scale,
          top: -y * scale,
          transformOrigin: 'top left',
          transform: [{ scale }],
        }}
      >
        <Hero look={look} parts={parts} still />
      </View>
    </View>
  );
}

function Freckles({ kid, amount }: { readonly kid: Kid; readonly amount: number }) {
  if (amount === 0) return null;
  const dots = freckleDots[kid].filter(
    (_, i) => amount === 3 || (amount === 2 ? i % 2 === 0 : i % 3 === 0),
  );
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

/** An accessory frame placed on the kid: centre, width and turn, in the kid's pixels. */
interface Placed {
  readonly key: string;
  readonly drawn: boolean;
  readonly frame: number;
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly turn: number;
}

function renderPlaced(p: Placed) {
  const sheet = p.drawn ? drawnAccessoryFrames : paintedAccessoryFrames;
  const [bw, bh] = p.drawn
    ? [drawnAccessoryFrames.w, drawnAccessoryFrames.h]
    : paintedAccessoryFrames.boxes[p.frame]!;
  const s = p.w / bw;
  const h = bh * s;
  const rows = p.drawn ? drawnAccessoryFrames.count : paintedAccessoryFrames.boxes.length;
  return (
    <Crop
      key={p.key}
      source={p.drawn ? drawnAccessorySheet : accessorySheet}
      sheet={[sheet.w * s, sheet.h * rows * s]}
      from={[0, p.frame * sheet.h * s]}
      at={[p.cx - p.w / 2, p.cy - h / 2]}
      size={[p.w, h]}
      style={{ transform: [{ rotate: `${p.turn}deg` }] }}
    />
  );
}

/**
 * Where each accessory sits on a kid. Spots on the head are measured from the
 * point between the eyes in eye-gaps, and turn with the head's tilt.
 */
function placeAccessory(
  kid: Kid,
  index: number,
  behind: Placed[],
  overClothes: Placed[],
  front: Placed[],
) {
  const accessory = accessories[index];
  if (!accessory) return;
  const [[lx, ly], [rx, ry]] = eyes[kid];
  const mx = (lx + rx) / 2;
  const my = (ly + ry) / 2;
  const d = Math.hypot(rx - lx, ry - ly);
  const tilt = (Math.atan2(ry - ly, rx - lx) * 180) / Math.PI;
  const key = accessory.name;
  const onHead = (
    frame: number,
    dx: number,
    dy: number,
    w: number,
    extraTurn = 0,
    atBack = false,
  ) => {
    (atBack ? behind : front).push({
      key: `${key}-${frame}`,
      drawn: accessory.sheet === 'drawn',
      frame,
      cx: mx + dx * d,
      cy: my + dy * d,
      w: w * d,
      turn: tilt + extraTurn,
    });
  };
  const at = (frame: number, [cx, cy]: readonly [number, number], w: number) => {
    // Earrings hang by the face; everything else lies on the clothes, under the chin.
    (accessory.place === 'ears' ? front : overClothes).push({
      key: `${key}-${frame}`,
      drawn: accessory.sheet === 'drawn',
      frame,
      cx,
      cy,
      w,
      turn: 0,
    });
  };

  switch (accessory.name) {
    case 'Star clip':
      return onHead(0, -1.46, -0.58, 0.55);
    case 'Bow':
      return onHead(1, -1.46, -0.62, 0.9);
    case 'Headphones':
      onHead(8, -0.3, -0.48, 3.6, 0, true);
      onHead(6, -0.3, -0.48, 3.6);
      return onHead(7, -0.3, -0.48, 3.6);
    case 'Little purse': {
      const [px, py, pw] = pursePlace[kid];
      return at(3, [px, py], pw);
    }
    case 'Glasses':
      return onHead(4, 0, 0.04, 1.85);
    case 'Star cap':
      return onHead(5, -0.35, -1.08, 3.6, 7.6);
    case 'Princess crown':
      return onHead(accessory.frame, -0.2, kid === 'girl' ? -1.4 : -1.58, 1.6);
    case 'Sparkly tiara':
      return onHead(accessory.frame, -0.25, -1.3, 1.7);
    case 'Flower crown':
      return onHead(accessory.frame, -0.3, -1.28, 2.6);
    // Ears sit on a band over the hair, whatever the hairstyle.
    case 'Bunny ears':
      return onHead(accessory.frame, -0.3, kid === 'girl' ? -1.65 : -2.05, 1.9);
    case 'Kitty ears':
      return onHead(accessory.frame, -0.3, kid === 'girl' ? -1.45 : -1.8, 2.1);
    case 'Heart sunglasses':
      return onHead(accessory.frame, 0, 0.04, 1.95);
    case 'Heart clip':
      return onHead(accessory.frame, -1.42, -0.7, 0.85, -12);
    case 'Butterfly clip':
      return onHead(accessory.frame, -1.42, -0.72, 0.95, -12);
    case 'Star earrings':
      return at(accessory.frame, [earLobe[kid][0], earLobe[kid][1] + 0.2 * d], 0.46 * d);
    case 'Hoop earrings':
      return at(accessory.frame, [earLobe[kid][0], earLobe[kid][1] + 0.16 * d], 0.4 * d);
    case 'Star necklace':
      return at(accessory.frame, [collar[kid][0], collar[kid][1] + 0.18 * d], 1.0 * d);
    case 'Bow tie':
      return at(accessory.frame, [collar[kid][0], collar[kid][1] + 0.04 * d], 0.72 * d);
    default:
      // A new accessory needs a spot here.
      return accessory satisfies never;
  }
}
