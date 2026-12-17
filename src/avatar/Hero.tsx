import { View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import {
  accessorySheet,
  collar,
  drawnAccessoryFrames,
  drawnAccessorySheet,
  earLobe,
  eyes,
  garmentSheets,
  kidSheets,
  lidSheet,
  lidSheetSize,
  lids,
  paintedAccessoryFrames,
  pursePlace,
} from './art';
import { Crop } from './Crop';
import { wearable, type LookValues } from './look';
import {
  accessories,
  clothColors,
  clothPatterns,
  garments,
  heroes,
  patternInk,
  shoePatterns,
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
  girl: blinkFor(lids.girl.box[3]),
  boy: blinkFor(lids.boy.box[3]),
  boy2: blinkFor(lids.boy2.box[3]),
};

/**
 * One painted kid with every pick from the builder: skin, hair and eye colours
 * from the painting's own recoloured parts, clothes recoloured and patterned,
 * freckles, and accessories. Drawn at the painting's own size; the stage
 * scales it. It sways and blinks unless `still`.
 */
export function Hero({ look, still }: { readonly look: LookValues; readonly still: boolean }) {
  const kid = look.kid;
  const hero = heroes[kid];
  const sheet = [hero.sheetW, hero.sheetH] as const;
  const layer = (name: 'skin' | 'hair' | 'eye', pick: number) => {
    const { box, rows } = hero.layers[name];
    const row = rows[pick];
    if (!row) return null;
    return (
      <Crop
        key={name}
        source={kidSheets[kid]}
        sheet={sheet}
        from={row}
        at={[box[0], box[1]]}
        size={[box[2], box[3]]}
      />
    );
  };
  const lid = lids[kid];
  const back: Placed[] = [];
  const front: Placed[] = [];
  for (const a of wearable(kid, look.accessories)) placeAccessory(kid, a, back, front);

  return (
    <View style={{ width: hero.w, height: hero.h }}>
      <Animated.View
        style={[
          { position: 'absolute', left: 0, top: 0, width: hero.w, height: hero.h },
          { transformOrigin: '50% 100%' },
          !still && {
            animationName: idle,
            animationDuration: '4.8s',
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
          },
        ]}
      >
        {back.map(renderPlaced)}
        <Crop
          source={kidSheets[kid]}
          sheet={sheet}
          from={[0, 0]}
          at={[0, 0]}
          size={[hero.w, hero.h]}
        />
        {layer('skin', look.skin)}
        <GarmentLayers kid={kid} garment="top" pattern={look.top} color={look.topColor} />
        <GarmentLayers kid={kid} garment="bottom" pattern={look.bottom} color={look.bottomColor} />
        <GarmentLayers kid={kid} garment="shoes" pattern={look.shoes} color={look.shoeColor} />
        {layer('hair', look.hairColor)}
        {layer('eye', look.eye)}
        <Freckles kid={kid} amount={look.freckles} />
        {still ? null : (
          <Animated.View
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: lid.box[0],
              top: lid.box[1],
              width: lid.box[2],
              height: 0,
              overflow: 'hidden',
              animationName: blinks[kid],
              animationDuration: '7.4s',
              animationDelay: '1.2s',
              animationIterationCount: 'infinite',
              animationTimingFunction: 'ease-in-out',
            }}
          >
            <Crop
              source={lidSheet}
              sheet={[lidSheetSize.w, lidSheetSize.h]}
              from={[lid.column, look.skin * lid.box[3]]}
              at={[0, 0]}
              size={[lid.box[2], lid.box[3]]}
            />
          </Animated.View>
        )}
        {front.map(renderPlaced)}
      </Animated.View>
    </View>
  );
}

/**
 * A garment in the picked colour and pattern: the shape tinted to the colour,
 * the pattern over it, and the painting's own light and shade on top. The
 * painted colour keeps the painting, with only the pattern laid on.
 */
function GarmentLayers({
  kid,
  garment,
  pattern,
  color,
}: {
  readonly kid: Kid;
  readonly garment: Garment;
  readonly pattern: number;
  readonly color: number;
}) {
  const [x, y, w, h] = garments[kid][garment];
  const patterns = garment === 'shoes' ? shoePatterns : clothPatterns;
  // The sheet holds the shape, its shade, then a frame for each pattern after Plain.
  const frames = 1 + patterns.length;
  const hex = clothColors[color]?.[1] ?? '';
  const patternName = patterns[pattern] ?? 'Plain';
  if (!hex && pattern === 0) return null;
  const frame = (i: number, tint?: string, opacity?: number) => (
    <Crop
      source={garmentSheets[kid][garment]}
      sheet={[w, h * frames]}
      from={[0, i * h]}
      at={[x, y]}
      size={[w, h]}
      tint={tint}
      opacity={opacity}
    />
  );
  return (
    <>
      {hex ? frame(0, hex) : null}
      {pattern > 0 ? frame(1 + pattern, patternInk(patternName, hex), hex ? 1 : 0.9) : null}
      {hex ? frame(1) : null}
    </>
  );
}

function Freckles({ kid, amount }: { readonly kid: Kid; readonly amount: number }) {
  if (amount === 0) return null;
  const dots = heroes[kid].freckles.filter(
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
function placeAccessory(kid: Kid, index: number, back: Placed[], front: Placed[]) {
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
    behind = false,
  ) => {
    (behind ? back : front).push({
      key: `${key}-${frame}`,
      drawn: accessory.sheet === 'drawn',
      frame,
      cx: mx + dx * d,
      cy: my + dy * d,
      w: w * d,
      turn: tilt + extraTurn,
    });
  };
  const at = (frame: number, [cx, cy]: readonly [number, number], w: number, turn = 0) => {
    front.push({
      key: `${key}-${frame}`,
      drawn: accessory.sheet === 'drawn',
      frame,
      cx,
      cy,
      w,
      turn,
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
      return onHead(accessory.frame, -0.2, { girl: -1.4, boy: -1.58, boy2: -2.05 }[kid], 1.6);
    case 'Sparkly tiara':
      return onHead(accessory.frame, -0.25, kid === 'boy2' ? -1.75 : -1.3, 1.7);
    case 'Flower crown':
      return onHead(accessory.frame, -0.3, kid === 'boy2' ? -1.7 : -1.28, 2.6);
    case 'Bunny ears':
      return onHead(accessory.frame, -0.3, kid === 'boy2' ? -2.1 : -1.75, 2.3, 0, true);
    case 'Kitty ears':
      return onHead(accessory.frame, -0.3, kid === 'boy2' ? -1.95 : -1.55, 2.5, 0, true);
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
