import { View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { freckleDots, kidSize } from './art';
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
  sheetAt,
  skinTones,
  type Garment,
  type Kid,
  type Thing,
} from './options';

/** A gentle sway, as if breathing. */
const idle = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
  '25%': { transform: [{ translateY: -2 }, { rotate: '0.5deg' }] },
  '50%': { transform: [{ translateY: -3.5 }, { rotate: '0deg' }] },
  '75%': { transform: [{ translateY: -1.5 }, { rotate: '-0.5deg' }] },
  '100%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
});

/** Eyelids close and open, too fast for the tilted head to look half asleep: once, then later a quick double blink. */
const blinkFor = (h: number) =>
  css.keyframes({
    '0%': { height: 0 },
    '0.3%': { height: h },
    '2.1%': { height: h },
    '2.5%': { height: 0 },
    '63%': { height: 0 },
    '63.3%': { height: h },
    '64.8%': { height: h },
    '65.2%': { height: 0 },
    '67.2%': { height: 0 },
    '67.5%': { height: h },
    '69%': { height: h },
    '69.4%': { height: 0 },
    '100%': { height: 0 },
  });
const blinks: Readonly<Record<Kid, ReturnType<typeof blinkFor>>> = {
  girl: blinkFor(sheetAt(kidLayers.girl.face).box[3]),
  boy: blinkFor(sheetAt(kidLayers.boy.face).box[3]),
};

/** Two sets of sparks take turns, slowly: one fades up as the other fades down. */
const comeAndGo = css.keyframes({
  '0%': { opacity: 1 },
  '50%': { opacity: 0.12 },
  '100%': { opacity: 1 },
});
const breathe = css.keyframes({
  '0%': { opacity: 0.55 },
  '50%': { opacity: 0.95 },
  '100%': { opacity: 0.55 },
});

/** The socks, under every outfit. */
const sockColor = '#F4E3D6';

/**
 * What each frame of a sheet holds, top to bottom. White shapes are tinted to a
 * picked colour, and an `over` is the light, shade and ink that goes on them.
 */
const hairFrame = { back: 0, backOver: 1, front: 2, frontOver: 3 } as const;
const faceFrame = {
  skin: 0,
  over: 1,
  blush: 2,
  iris: 3,
  features: 4,
  lids: 5,
  lashes: 6,
  glow: 7,
} as const;
const bodyFrame = { skin: 0, socks: 1, over: 2 } as const;
/** Both hands hanging, or only the far one when the near one holds something. */
const handFrame = { both: 0, bothOver: 1, far: 2, farOver: 3 } as const;
const shoeFrame = { shape: 0, over: 1 } as const;
const outfitFrame = { skin: 0, top: 1, bottom: 2, over: 3 } as const;

/** Where a drawing is measured from, and its size there. */
interface Spot {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
}
const here: Spot = { x: 0, y: 0, scale: 1 };
const onNeck = (kid: Kid): Spot => {
  const { neck, scale } = kidLayers[kid];
  return { x: neck[0], y: neck[1], scale };
};
const onHead = (kid: Kid): Spot => {
  const [x, y] = kidLayers[kid].head;
  return { x, y, scale: 1 };
};

/** One frame of a sheet, where it sits on the kid. */
function Frame({
  sheet,
  index,
  tint,
  spot = here,
}: {
  readonly sheet: string;
  readonly index: number;
  readonly tint?: string;
  readonly spot?: Spot;
}) {
  const { box, count } = sheetAt(sheet);
  const [x, y, w, h] = box.map((n) => n * spot.scale) as [number, number, number, number];
  return (
    <Crop
      source={kidSheets[sheet]!}
      sheet={[w, h * count]}
      from={[0, index * h]}
      at={[spot.x + x, spot.y + y]}
      size={[w, h]}
      tint={tint}
    />
  );
}

/** One layer of something worn or held, if it has that layer. */
function Layer({
  thing: { sheet, layers },
  name,
  spot,
  tint,
}: {
  readonly thing: Thing;
  readonly name: string;
  readonly spot: Spot;
  readonly tint?: string;
}) {
  const index = layers.indexOf(name);
  return index < 0 ? null : <Frame sheet={sheet} index={index} spot={spot} tint={tint} />;
}

/** Which of the kid's layers to draw: all of them, or just the head or the clothes for a preview. */
export type Parts = 'all' | 'head' | 'clothes';

/**
 * The kid as picked in the builder. Like a video-game character, it is one
 * body with swappable layers, each colour a tinted shape under its own light,
 * shade and ink. What is worn has layers too, so it goes around the kid: a
 * hat's brim behind the hair and its crown in front, a cape behind the body, a
 * cup in front of the clothes with the fingers in front of the cup. Drawn in
 * the kid's own units; the stage scales it. It sways and blinks unless `still`.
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
  const worn = parts === 'all' ? look.accessories.flatMap((a) => accessories[a] ?? []) : [];
  const things = worn.flatMap((a) => a.thing ?? []);
  const onTheHead = things.filter((t) => t.on === 'head');
  const onTheNeck = things.filter((t) => t.on === 'neck');
  const hat = things.some((t) => t.hat);
  const head = parts !== 'clothes';
  const clothes = parts !== 'head';
  const layer = (of: readonly Thing[], name: string, spot: Spot) =>
    of.map((t) => <Layer key={t.sheet} thing={t} name={name} spot={spot} />);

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
        {layer(onTheNeck, 'behind', onNeck(kid))}
        {layer(onTheHead, 'behind', onHead(kid))}
        {head ? <Hair look={look} hat={hat} side="back" /> : null}
        {layer(onTheNeck, 'back', onNeck(kid))}
        {clothes ? (
          <Clothes look={look} held={things.find((t) => t.on === 'hand')}>
            {layer(onTheNeck, 'front', onNeck(kid))}
          </Clothes>
        ) : null}
        {head ? (
          <Face
            look={look}
            still={still}
            glowing={look.accessories.some((a) => accessories[a]?.name === 'Glowing eyes')}
          >
            {layer(onTheHead, 'under', onHead(kid))}
            <Hair look={look} hat={hat} side="front" />
          </Face>
        ) : null}
        {layer(onTheHead, 'over', onHead(kid))}
        {(['pulseA', 'pulseB'] as const).map((pulse, i) => (
          <Animated.View
            key={pulse}
            pointerEvents="none"
            style={[
              { position: 'absolute', left: 0, top: 0 },
              // Never a flash: each set takes over two seconds to fade.
              !still && {
                animationName: comeAndGo,
                animationDuration: '4.6s',
                animationDelay: i ? '-2.3s' : '0s',
                animationIterationCount: 'infinite',
                animationTimingFunction: 'ease-in-out',
              },
            ]}
          >
            {layer(onTheHead, pulse, onHead(kid))}
          </Animated.View>
        ))}
      </Animated.View>
    </View>
  );
}

/** The hair behind the shoulders or in front of the face, tucked in if a hat is over it. */
function Hair({
  look,
  hat,
  side,
}: {
  readonly look: LookValues;
  readonly hat: boolean;
  readonly side: 'back' | 'front';
}) {
  const style = kidLayers[look.kid].hair[look.hairStyle]!;
  const sheet = hat ? style.hat : style.sheet;
  return (
    <>
      <Frame sheet={sheet} index={hairFrame[side]} tint={hairColors[look.hairColor]![1]} />
      <Frame sheet={sheet} index={hairFrame[`${side}Over`]} />
    </>
  );
}

/** The face. Its children, the hair in front, lie on the skin, under the eyes and mouth. */
function Face({
  look,
  still,
  glowing,
  children,
}: {
  readonly look: LookValues;
  readonly still: boolean;
  readonly glowing: boolean;
  readonly children: React.ReactNode;
}) {
  const skin = skinTones[look.skin]![1];
  const eye = eyeColors[look.eye]![1];
  const sheet = kidLayers[look.kid].face;
  const { box } = sheetAt(sheet);
  const lidSpot: Spot = { x: -box[0], y: -box[1], scale: 1 };
  return (
    <>
      <Frame sheet={sheet} index={faceFrame.skin} tint={skin} />
      <Frame sheet={sheet} index={faceFrame.over} />
      <Frame sheet={sheet} index={faceFrame.blush} />
      <Freckles kid={look.kid} amount={look.freckles} />
      {children}
      <Frame sheet={sheet} index={faceFrame.iris} tint={eye} />
      <Frame sheet={sheet} index={faceFrame.features} />
      {glowing ? (
        <Animated.View
          pointerEvents="none"
          style={[
            { position: 'absolute', left: 0, top: 0, opacity: 0.8 },
            !still && {
              animationName: breathe,
              animationDuration: '5s',
              animationIterationCount: 'infinite',
              animationTimingFunction: 'ease-in-out',
            },
          ]}
        >
          <Frame sheet={sheet} index={faceFrame.glow} tint={lit(eye)} />
        </Animated.View>
      ) : null}
      <Frame sheet="things/smiles" index={look.smile} spot={onHead(look.kid)} />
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
          <Frame sheet={sheet} index={faceFrame.lids} tint={skin} spot={lidSpot} />
          <Frame sheet={sheet} index={faceFrame.lashes} spot={lidSpot} />
        </Animated.View>
      )}
    </>
  );
}

/** A colour with light in it: the same hue, bright. */
function lit(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const most = Math.max(...rgb);
  return `rgb(${rgb.map((c) => Math.round(110 + (c / most) * 145)).join(', ')})`;
}

/**
 * The body, shoes and outfit, then the children, worn over it at the neck, and
 * last what is `held`, in the near hand.
 */
function Clothes({
  look,
  held,
  children,
}: {
  readonly look: LookValues;
  readonly held?: Thing;
  readonly children: React.ReactNode;
}) {
  const { body, hands, shoes, outfits } = kidLayers[look.kid];
  const skin = skinTones[look.skin]![1];
  const outfit = outfits[look.outfit]!;
  const worn = held?.up ? outfit.up : outfit.sheet;
  const color = (garment: Garment, pick: number) =>
    garmentColor(look.kid, look.outfit, garment, pick);
  const top = color('top', look.topColor);
  const bottom = color('bottom', look.bottomColor);
  const shoe = color('shoes', look.shoeColor);
  const neck = onNeck(look.kid);
  return (
    <>
      <Frame sheet={body} index={bodyFrame.skin} tint={skin} />
      <Frame sheet={body} index={bodyFrame.socks} tint={sockColor} />
      <Frame sheet={body} index={bodyFrame.over} />
      <Frame sheet={shoes} index={shoeFrame.shape} tint={shoe} />
      <Pattern of={shoes} garment="shoes" pick={look.shoes} color={shoe} />
      <Frame sheet={shoes} index={shoeFrame.over} />
      <Frame sheet={hands} index={held ? handFrame.far : handFrame.both} tint={skin} />
      <Frame sheet={hands} index={held ? handFrame.farOver : handFrame.bothOver} />
      <Frame sheet={worn} index={outfitFrame.skin} tint={skin} />
      <Frame sheet={worn} index={outfitFrame.top} tint={top} />
      <Pattern of={worn} garment="top" pick={look.top} color={top} />
      <Frame sheet={worn} index={outfitFrame.bottom} tint={bottom} />
      <Pattern of={worn} garment="bottom" pick={look.bottom} color={bottom} />
      <Frame sheet={worn} index={outfitFrame.over} />
      {children}
      {held ? (
        <>
          <Layer thing={held} name="skin" spot={neck} tint={skin} />
          <Layer thing={held} name="over" spot={neck} />
        </>
      ) : null}
      {held && !held.up && outfit.bare ? (
        <>
          <Frame sheet="things/bare-arm" index={0} spot={neck} tint={skin} />
          <Frame sheet="things/bare-arm" index={1} spot={neck} />
        </>
      ) : null}
    </>
  );
}

/** A pattern on a garment, under its light and shade. Plain has no frame of its own. */
function Pattern({
  of,
  garment,
  pick,
  color,
}: {
  /** The sheet of the outfit or shoes. */
  readonly of: string;
  readonly garment: Garment;
  readonly pick: number;
  readonly color: string;
}) {
  if (pick === 0) return null;
  const names = patternsFor[garment];
  const { box } = sheetAt(of);
  return (
    <Crop
      source={kidSheets[`${of}-${garment === 'shoes' ? 'pattern' : garment}`]!}
      sheet={[box[2], box[3] * (names.length - 1)]}
      from={[0, (pick - 1) * box[3]]}
      at={[box[0], box[1]]}
      size={[box[2], box[3]]}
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
        <Hero look={look} parts={parts} still />
      </View>
    </View>
  );
}

function Freckles({ kid, amount }: { readonly kid: Kid; readonly amount: number }) {
  if (amount === 0) return null;
  const dots = freckleDots(kid).filter(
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
            backgroundColor: '#B8623F',
            opacity: 0.6,
          }}
        />
      ))}
    </>
  );
}
