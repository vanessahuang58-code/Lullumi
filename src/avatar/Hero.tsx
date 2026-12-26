import { View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import {
  accessorySheet,
  collar,
  drawnAccessoryFrames,
  drawnAccessorySheet,
  earLobe,
  eyes,
  fitted,
  freckleDots,
  hairOverLobe,
  headFit,
  heldSheet,
  kidSize,
  mouth,
  paintedAccessoryFrames,
  smileSheet,
  wornSheet,
} from './art';
import { Crop } from './Crop';
import { kidSheets } from './kid-sheets';
import type { LookValues } from './look';
import { pieces } from './pieces';
import {
  accessories,
  type Accessory,
  type AccessoryName,
  eyeColors,
  garmentColor,
  hairColors,
  hairMagic,
  kidLayers,
  patternInk,
  patternsFor,
  skinTones,
  type Garment,
  type HairMagic,
  type Kid,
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
/** Behind the kid twice, to fade between; a glow on the hair behind and in front; over it twice. */
const magicFrame = { behind: [0, 1], hairBehind: 2, hair: 3, over: [4, 5], count: 6 } as const;
const faceFrame = { blush: 0, iris: 1, features: 2, lids: 3, lashes: 4, count: 5 } as const;
const bodyFrame = { skin: 0, socks: 1, shade: 2, count: 3 } as const;
const legFrame = { skin: 0, shade: 1, ankleSkin: 2, ankleShade: 3, count: 4 } as const;
const shoeFrame = { shape: 0, shade: 1, count: 2 } as const;
const outfitFrame = { skin: 0, top: 1, bottom: 2, shade: 3, count: 4 } as const;
/** Each outfit's own hands sheet. */
const handFrame = { skin: 0, ink: 1, heldSkin: 2, heldInk: 3, count: 4 } as const;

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
  const worn: readonly Accessory[] =
    parts === 'all' ? look.accessories.flatMap((a) => accessories[a] ?? []) : [];
  const placed = worn.flatMap((a) => placeAccessory(kid, a.name as AccessoryName) ?? []);
  const fits = worn.filter((a) => a.sheet === 'worn' && a.place !== 'ears');
  const earring = worn.find((a) => a.place === 'ears');
  const magic = parts === 'all' ? hairMagic(look.accessories) : undefined;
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
        {magic ? <MagicLayer look={look} magic={magic} layer="behind" still={still} /> : null}
        {worn.map((a) =>
          a.sheet === 'piece' && a.back ? <PieceOn key={a.name} look={look} name={a.back} /> : null,
        )}
        {fits.map((a) => (a.back ? <OnHead key={a.name} kid={kid} name={a.back} /> : null))}
        {head ? <HairBehind look={look} hat={worn.some((a) => a.hat)} magic={magic} /> : null}
        {clothes ? <Clothes look={look} bag={worn.some((a) => a.sheet === 'held')} /> : null}
        {placed.filter((p) => !p.front).map(renderPlaced)}
        {worn.map((a) =>
          a.sheet === 'piece' ? <PieceOn key={a.name} look={look} name={String(a.frame)} /> : null,
        )}
        {fits.map((a) =>
          a.under ? <OnHead key={a.name} kid={kid} name={String(a.frame)} neck /> : null,
        )}
        {head ? (
          <Head
            look={look}
            hat={worn.some((a) => a.hat)}
            magic={magic}
            still={still}
            earring={earring}
          />
        ) : null}
        {placed.filter((p) => p.front).map(renderPlaced)}
        {fits.map((a) =>
          a.under ? null : <OnHead key={a.name} kid={kid} name={String(a.frame)} />,
        )}
      </Animated.View>
    </View>
  );
}

/** The hairstyle's sheet, with the hair tucked in if a hat is over it. */
function headSheet(look: LookValues, hat: boolean) {
  const sheets = kidSheets[look.kid];
  return {
    source: (hat ? sheets.hairUnderHat : sheets.hair)[look.hairStyle]!,
    box: kidLayers[look.kid].heads[look.hairStyle]!,
    count: headFrame.count,
    hair: hairColors[look.hairColor]![1],
  };
}

/** The fire or electricity cut to the shape of the hairstyle. */
function magicSheet(look: LookValues, magic: HairMagic) {
  return {
    source: kidSheets[look.kid][magic][look.hairStyle]!,
    box: kidLayers[look.kid][magic][look.hairStyle]!,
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
  readonly magic: HairMagic;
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
  readonly magic: HairMagic | undefined;
}) {
  const { hair, ...sheet } = headSheet(look, hat);
  return (
    <>
      <Frame {...sheet} index={headFrame.hairBehind} tint={hair} />
      {magic ? <Frame {...magicSheet(look, magic)} index={magicFrame.hairBehind} /> : null}
      <Frame {...sheet} index={headFrame.shadeBehind} />
    </>
  );
}

function Head({
  look,
  hat,
  magic,
  still,
  earring,
}: {
  readonly look: LookValues;
  readonly hat: boolean;
  readonly magic: HairMagic | undefined;
  readonly still: boolean;
  readonly earring: Accessory | undefined;
}) {
  const { hair, ...sheet } = headSheet(look, hat);
  const skin = skinTones[look.skin]![1];
  const box = kidLayers[look.kid].face;
  const paint = { source: kidSheets[look.kid].face, count: faceFrame.count };
  const lidBox = [0, 0, box[2], box[3]] as const;
  const underHair = hairOverLobe[kidLayers[look.kid].hair[look.hairStyle]!];
  return (
    <>
      <Frame {...sheet} index={headFrame.skin} tint={skin} />
      {earring && underHair ? <Earring kid={look.kid} name={earring.frame} at={underHair} /> : null}
      <Frame {...sheet} index={headFrame.hair} tint={hair} />
      {magic ? <Frame {...magicSheet(look, magic)} index={magicFrame.hair} /> : null}
      <Frame {...sheet} index={headFrame.shade} />
      {magic ? <MagicLayer look={look} magic={magic} layer="over" still={still} /> : null}
      {earring && !underHair ? (
        <Earring kid={look.kid} name={earring.frame} at={earLobe[look.kid]} />
      ) : null}
      <Frame {...paint} box={box} index={faceFrame.blush} />
      <Freckles kid={look.kid} amount={look.freckles} />
      <Frame {...paint} box={box} index={faceFrame.iris} tint={eyeColors[look.eye]![1]} />
      <Frame {...paint} box={box} index={faceFrame.features} />
      <Fitted
        source={smileSheet}
        sheet="smiles"
        index={look.smile}
        kid={look.kid}
        at={mouth[look.kid]}
        scale={1}
      />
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
          <Frame {...paint} box={lidBox} index={faceFrame.lids} tint={skin} />
          <Frame {...paint} box={lidBox} index={faceFrame.lashes} />
        </Animated.View>
      )}
    </>
  );
}

/** The body, shoes and outfit, and the bag in the hand that holds it. */
function Clothes({ look, bag }: { readonly look: LookValues; readonly bag: boolean }) {
  const outfit = kidLayers[look.kid].outfits[look.outfit]!;
  const skin = skinTones[look.skin]![1];
  const hands = {
    source: kidSheets[look.kid].outfits[look.outfit]!.hands,
    box: outfit.hands,
    count: handFrame.count,
  };
  // The first outfits were painted on the kid's body in socks, with the shoes under the hem.
  const { boots } = kidLayers[look.kid].shoeStyles[look.shoeStyle]!;
  const shoesFirst = outfit.over || (!outfit.shoes && !boots);
  return (
    <>
      {outfit.shoes ? <Legs look={look} skin={skin} /> : <Body kid={look.kid} skin={skin} />}
      {shoesFirst ? <Shoes look={look} /> : null}
      <OutfitLayers look={look} skin={skin} />
      {shoesFirst ? null : <Shoes look={look} />}
      {bag ? <Bag kid={look.kid} grip={outfit.grip} /> : null}
      <Frame {...hands} index={bag ? handFrame.heldSkin : handFrame.skin} tint={skin} />
      <Frame {...hands} index={bag ? handFrame.heldInk : handFrame.ink} />
    </>
  );
}

function Body({ kid, skin }: { readonly kid: Kid; readonly skin: string }) {
  const body = { source: kidSheets[kid].body, box: kidLayers[kid].body, count: bodyFrame.count };
  return (
    <>
      <Frame {...body} index={bodyFrame.skin} tint={skin} />
      <Frame {...body} index={bodyFrame.socks} tint={sockColor} />
      <Frame {...body} index={bodyFrame.shade} />
    </>
  );
}

function Legs({ look, skin }: { readonly look: LookValues; readonly skin: string }) {
  const { legs: box, outfits } = kidLayers[look.kid];
  const { bare } = outfits[look.outfit]!;
  const legs = { source: kidSheets[look.kid].legs, box, count: legFrame.count };
  return (
    <>
      <Frame {...legs} index={bare ? legFrame.skin : legFrame.ankleSkin} tint={skin} />
      <Frame {...legs} index={bare ? legFrame.shade : legFrame.ankleShade} />
    </>
  );
}

function Shoes({ look }: { readonly look: LookValues }) {
  const { sheet, pattern } = kidSheets[look.kid].shoes[look.shoeStyle]!;
  const { box } = kidLayers[look.kid].shoeStyles[look.shoeStyle]!;
  const color = garmentColor(look, 'shoes', look.shoeColor);
  const shoes = { source: sheet, box, count: shoeFrame.count };
  return (
    <>
      <Frame {...shoes} index={shoeFrame.shape} tint={color} />
      <Pattern source={pattern} box={box} garment="shoes" pick={look.shoes} color={color} />
      <Frame {...shoes} index={shoeFrame.shade} />
    </>
  );
}

/** The outfit's own skin, top and bottom, under the painting's light, dark and ink. */
function OutfitLayers({ look, skin }: { readonly look: LookValues; readonly skin: string }) {
  const outfit = kidSheets[look.kid].outfits[look.outfit]!;
  const { box } = kidLayers[look.kid].outfits[look.outfit]!;
  const worn = { source: outfit.sheet, box, count: outfitFrame.count };
  const top = garmentColor(look, 'top', look.topColor);
  const bottom = garmentColor(look, 'bottom', look.bottomColor);
  return (
    <>
      <Frame {...worn} index={outfitFrame.skin} tint={skin} />
      <Frame {...worn} index={outfitFrame.top} tint={top} />
      <Pattern source={outfit.top} box={box} garment="top" pick={look.top} color={top} />
      <Frame {...worn} index={outfitFrame.bottom} tint={bottom} />
      <Pattern
        source={outfit.bottom}
        box={box}
        garment="bottom"
        pick={look.bottom}
        color={bottom}
      />
      <Frame {...worn} index={outfitFrame.shade} />
    </>
  );
}

/** A bag hanging from the fist: the handle passes under the fingers, drawn next. */
function Bag({
  kid,
  grip: [gx, gy],
}: {
  readonly kid: Kid;
  readonly grip: readonly [number, number];
}) {
  const s = kidLayers[kid].gripSize;
  const [x, y, w, h] = fitted.held.frame;
  return (
    <Frame
      source={heldSheet}
      box={[gx + x * s, gy + y * s, w * s, h * s]}
      index={0}
      count={fitted.held.names.length}
    />
  );
}

/** A painted accessory cut to fit this kid, on the clothes and under the chin. */
function PieceOn({ look, name }: { readonly look: LookValues; readonly name: string }) {
  const piece = pieces[name]?.[look.kid];
  if (!piece) return null;
  const { source, box, under = [] } = piece;
  const outfit = kidLayers[look.kid].outfits[look.outfit]!.name;
  return (
    <Frame source={source} box={box} index={under.indexOf(outfit) + 1} count={under.length + 1} />
  );
}

/** Something worn around the head, front or back, or around the neck. */
function OnHead({
  kid,
  name,
  neck = false,
}: {
  readonly kid: Kid;
  readonly name: string;
  readonly neck?: boolean;
}) {
  const { scale, up, neckUp } = headFit[kid];
  return (
    <Fitted
      source={wornSheet}
      sheet="worn"
      index={fitted.worn.names.indexOf(name)}
      kid={kid}
      at={[0, -(neck ? neckUp : up) * scale]}
      scale={scale}
    />
  );
}

/** An earring hanging straight down from the hole in the lobe at `at`. */
function Earring({
  kid,
  name,
  at: [x, y],
}: {
  readonly kid: Kid;
  readonly name: string | number;
  readonly at: readonly [number, number];
}) {
  const { frame, names } = fitted.worn;
  const s = face(kid).gap * headFit[kid].scale;
  const [fx, fy, w, h] = [frame[0] * s, frame[1] * s, frame[2] * s, frame[3] * s];
  return (
    <Frame
      source={wornSheet}
      box={[x + fx, y + fy, w, h]}
      index={names.indexOf(String(name))}
      count={names.length}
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
  kid,
  at: [ax, ay],
  scale,
}: {
  readonly source: number;
  readonly sheet: 'worn' | 'smiles';
  readonly index: number;
  readonly kid: Kid;
  readonly at: readonly [number, number];
  readonly scale: number;
}) {
  const { frame, names } = fitted[sheet];
  const { x, y, gap, tilt } = face(kid);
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

/** The middle of a kid's eyes, the distance between them, and the head's tilt in radians. */
function face(kid: Kid) {
  const [[lx, ly], [rx, ry]] = eyes[kid];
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
}: {
  readonly look: LookValues;
  readonly parts: Parts;
  readonly view: readonly [x: number, y: number, w: number];
  readonly size: { readonly w: number; readonly h: number };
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
          transformOrigin: 'top left',
          transform: [{ scale }],
        }}
      >
        <Zoom value={scale}>
          <Hero look={look} parts={parts} still />
        </Zoom>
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

/** A single picture placed on the kid: centre, width and turn, in the kid's pixels. */
interface Placed {
  readonly drawn: boolean;
  readonly frame: number;
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly turn: number;
  /** In front of the head, or on the clothes under the chin. */
  readonly front: boolean;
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
      key={`${p.drawn}-${p.frame}`}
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
 * Where each single-picture accessory sits on a kid. Spots on the head are
 * measured from the point between the eyes in eye-gaps, and turn with the
 * head's tilt. Worn and held things have none: they are drawn in place.
 */
function placeAccessory(kid: Kid, name: AccessoryName): Placed | undefined {
  const accessory = accessories.find((a) => a.name === name)!;
  if (accessory.sheet !== 'painted' && accessory.sheet !== 'drawn') return undefined;
  const { x, y, gap, tilt } = face(kid);
  const picture = { drawn: accessory.sheet === 'drawn', frame: accessory.frame };
  const onHead = (dx: number, dy: number, w: number, turn = 0): Placed => ({
    ...picture,
    cx: x + dx * gap,
    cy: y + dy * gap,
    w: w * gap,
    turn: (tilt * 180) / Math.PI + turn,
    front: true,
  });
  const below = ([px, py]: readonly [number, number], dy: number, w: number): Placed => ({
    ...picture,
    cx: px,
    cy: py + dy * gap,
    w: w * gap,
    turn: 0,
    front: false,
  });
  switch (accessory.name) {
    case 'Star clip':
      return onHead(-1.46, -0.58, 0.55);
    case 'Bow':
      return onHead(-1.46, -0.62, 0.9);
    case 'Heart clip':
      return onHead(-1.42, -0.7, 0.85, -12);
    case 'Butterfly clip':
      return onHead(-1.42, -0.72, 0.95, -12);
    case 'Star necklace':
      return below(collar[kid], 0.12, kid === 'girl' ? 0.7 : 0.8);
    case 'Bow tie':
      return below(collar[kid], 0.04, 0.72);
    default:
      // A new single-picture accessory needs a spot here.
      return accessory satisfies never;
  }
}
