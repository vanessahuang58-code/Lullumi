import { Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';

import {
  cutPets,
  drawnPetFrames,
  drawnPetSheet,
  fitted,
  moth,
  paintedPets,
  patternSheet,
  patternTiles,
  wornSheet,
} from './art';
import { ToyPicture } from '@/toy/ToyInHand';
import { nameOf, type ToyValues } from '@/toy/toy';

import { Crop } from './Crop';
import { InHand } from './Hero';
import { heldThing } from './holding';
import {
  type Accessory,
  type Kid,
  patternInk,
  patternTile,
  type PaintedPet,
  type CutPet,
} from './options';
import { PaintedFriend, type PetLook } from './PetLayers';
import { bagFor, pieceFor } from './pieces';
import { alonePrizeArt } from './prizeArt';
import { shopShoeArt } from './shopShoes';
import { shopWornAlone } from './shopWorn';
import { charmAlone } from './charms';
import type { Option } from './OptionRow';

type Size = { readonly w: number; readonly h: number };

/** A colour to pick, as a shiny round paint dot. */
export function colorOption(label: string, color: string): Option {
  return {
    label,
    round: true,
    render: ({ w, h }) => (
      <View style={{ width: w, height: h, backgroundColor: color }}>
        <View
          style={{
            position: 'absolute',
            left: w * 0.2,
            top: h * 0.14,
            width: w * 0.32,
            height: h * 0.24,
            borderRadius: w,
            backgroundColor: 'rgba(255, 255, 255, 0.4)',
          }}
        />
      </View>
    ),
  };
}

/**
 * A painted companion cut out along its own outline, the whole animal fitted
 * into the cell, so it sits on the parchment instead of in a painted square.
 */
export function paintedPetOption(label: string, pet: PaintedPet): Option {
  const art =
    pet === 'moth' ? { w: moth.w, h: moth.h, layers: [moth.wings[0], moth.body] } : cutOut(pet);
  return {
    label,
    render: ({ w, h }) => {
      const s = Math.min(w / art.w, h / art.h) * 0.92;
      return (
        <View style={styles.middle}>
          <View style={{ width: art.w * s, height: art.h * s }}>
            {art.layers.map((layer, i) => (
              <Image key={i} source={layer} style={StyleSheet.absoluteFill} accessible={false} />
            ))}
          </View>
        </View>
      );
    },
  };
}

function cutOut(pet: Exclude<PaintedPet, 'moth'>) {
  const art = paintedPets[pet];
  return { w: art.w, h: art.h, layers: [art.body, art.head] };
}

/** A pattern swatch in the garment's colour, the pattern drawn as it will be on the clothes. */
export function patternOption(label: string, color: string): Option {
  return {
    label,
    render: ({ w, h }) => {
      const s = Math.max(w, h) / patternTiles.size;
      const tile = patternTile(label);
      return (
        <View style={{ width: w, height: h, backgroundColor: color }}>
          {tile <= 0 ? null : (
            <Crop
              source={patternSheet}
              sheet={[patternTiles.size * s, patternTiles.size * patternTiles.count * s]}
              from={[0, tile * patternTiles.size * s]}
              at={[0, 0]}
              size={[w, h]}
              tint={patternInk(label, color)}
            />
          )}
        </View>
      );
    },
  };
}

/** An accessory on its own, fitted into the cell with a little room around it. Hair magic is shown on the kid. */
export function accessoryOption(accessory: Accessory, kid: Kid, skin: string): Option {
  return {
    label: accessory.name,
    render: (size) => <AccessoryPicture accessory={accessory} kid={kid} skin={skin} size={size} />,
  };
}

/** An accessory by itself, large: its own picture when the way it is worn leaves some out. */
export function AccessoryAlone({
  accessory,
  kid,
  skin,
  size,
}: {
  readonly accessory: Accessory;
  readonly kid: Kid;
  /** The colour of a hand holding it. */
  readonly skin: string;
  readonly size: Size;
}) {
  const own = alonePrizeArt[accessory.frame];
  if (!own) return <AccessoryPicture accessory={accessory} kid={kid} skin={skin} size={size} />;
  return <Alone source={own} size={size} />;
}

/** A pair of shoes from the shop by itself, by its name in shopShoes.ts. */
export function shoesOption(label: string, art: string): Option {
  return { label, render: (size) => <Alone source={shopShoeArt[art]!.alone} size={size} /> };
}

/** A picture of the whole thing by itself, fitted into the cell. */
function Alone({ source, size }: { readonly source: number; readonly size: Size }) {
  return (
    <View style={styles.middle}>
      <Image
        source={source}
        style={{ width: size.w * 0.82, height: size.h * 0.8 }}
        contentFit="contain"
        accessible={false}
      />
    </View>
  );
}

function AccessoryPicture({
  accessory: { sheet, frame, back, apart, parts: front = [] },
  kid,
  skin,
  size: { w, h },
}: {
  readonly accessory: Accessory;
  readonly kid: Kid;
  /** The colour of a hand holding it. */
  readonly skin: string;
  readonly size: Size;
}) {
  const alone = shopWornAlone[frame] ?? (sheet === 'charm' ? charmAlone(frame) : undefined);
  if (alone) return <Alone source={alone} size={{ w, h }} />;
  if (sheet === 'worn') {
    const { frame: box, names, inked } = fitted.worn;
    const i = names.indexOf(frame);
    const [left, top, across, down] = inked[i]!;
    const s = Math.min((w * 0.82) / across, (h * 0.8) / down);
    return (
      <View style={{ width: w, height: h }}>
        <Crop
          source={wornSheet}
          sheet={[box[2] * s, box[3] * names.length * s]}
          from={[(left - box[0]) * s, (i * box[3] + top - box[1]) * s]}
          at={[(w - across * s) / 2, (h - down * s) / 2]}
          size={[across * s, down * s]}
        />
      </View>
    );
  }
  if (sheet === 'hand') {
    const thing = heldThing(kid, frame);
    if (!thing) return null;
    const [, , across, down] = thing.box;
    const s = Math.min((w * 0.82) / across, (h * 0.86) / down);
    return (
      <View style={styles.middle}>
        <View style={{ width: across * s, height: down * s }}>
          <InHand
            source={thing.source}
            box={[0, 0, across * s, down * s]}
            skin={skin}
            layer="over"
          />
        </View>
      </View>
    );
  }
  const parts =
    sheet === 'held'
      ? [bagFor(frame)]
      : [...(back === undefined || apart ? [] : [back]), frame, ...front].map((name) =>
          pieceFor(name, kid),
        );
  const shown = parts.flatMap((part) => part ?? []);
  const left = Math.min(...shown.map(({ box }) => box[0]));
  const top = Math.min(...shown.map(({ box }) => box[1]));
  const across = Math.max(...shown.map(({ box }) => box[0] + box[2])) - left;
  const down = Math.max(...shown.map(({ box }) => box[1] + box[3])) - top;
  const s = Math.min((w * 0.82) / across, (h * 0.8) / down);
  return (
    <View style={styles.middle}>
      <View style={{ width: across * s, height: down * s }}>
        {shown.map(({ source, box, under = [], turn = 0 }) => (
          <View
            key={source}
            style={{
              position: 'absolute',
              left: (box[0] - left) * s,
              top: (box[1] - top) * s,
              width: box[2] * s,
              // A hair less with another frame below, whose top edge would show.
              height: box[3] * s - Math.sign(under.length),
              overflow: 'hidden',
              transform: [{ rotate: `${turn}deg` }],
            }}
          >
            <Image
              source={source}
              // The plain frame is the first.
              style={{ width: box[2] * s, height: box[3] * s * (under.length + 1) }}
              accessible={false}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

/** One of the child's own toys, with the name they gave it. */
export function toyOption(toy: ToyValues): Option {
  return {
    label: nameOf(toy),
    render: ({ w, h }) => {
      const room = toy.name ? h - 20 : h;
      const s = Math.min((w * 0.82) / toy.width, (room * 0.9) / toy.height);
      const [across, down] = [toy.width * s, toy.height * s];
      return (
        <View style={{ width: w, height: h, alignItems: 'center' }}>
          <ToyPicture toy={toy} box={[(w - across) / 2, (room - down) / 2, across, down]} />
          {toy.name ? (
            <Text
              role="label"
              style={[styles.plusLabel, { marginTop: room - 2, maxWidth: w - 8 }]}
              accessible={false}
              numberOfLines={1}
            >
              {toy.name}
            </Text>
          ) : null}
        </View>
      );
    },
  };
}

/** A drawn friend's face, filling the cell. */
export function drawnPetOption(label: string, frame: number): Option {
  return {
    label,
    render: ({ w, h }) => {
      // The face fills the top half of the drawing.
      const s = w / (drawnPetFrames.w * 0.78);
      const fw = drawnPetFrames.w * s;
      return (
        <View style={{ width: w, height: h }}>
          <Crop
            source={drawnPetSheet}
            sheet={[fw, drawnPetFrames.h * drawnPetFrames.count * s]}
            from={[(fw - w) / 2, (frame * drawnPetFrames.h + 40) * s]}
            at={[0, 0]}
            size={[w, h]}
          />
        </View>
      );
    },
  };
}

/** A friend painted in the final style, shown by its head and shoulders. */
export function cutPetOption(label: string, pet: CutPet): Option {
  return {
    label,
    render: ({ w, h }) => {
      const size = w / 0.62;
      return (
        <View style={{ width: w, height: h, overflow: 'hidden' }}>
          <Image
            source={cutPets[pet]}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              left: (w - size) / 2,
              top: -size * 0.06,
            }}
            accessible={false}
          />
        </View>
      );
    },
  };
}

/** A choice shown as a short word, for picks with no picture, such as girl or boy. */
export function wordOption(label: string): Option {
  return {
    label,
    render: ({ w, h }) => (
      <View style={{ width: w, height: h, alignItems: 'center', justifyContent: 'center' }}>
        <Text role="label" style={{ color: storybook.ink, fontSize: 18, fontWeight: '700' }}>
          {label}
        </Text>
      </View>
    ),
  };
}

/** A plus: something of the child's own goes here. */
export function addOption(label: string): Option {
  return {
    label,
    render: ({ w, h }) => (
      <View style={{ width: w, height: h, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={styles.plus} accessible={false}>
          +
        </Text>
        <Text role="label" style={styles.plusLabel} accessible={false} numberOfLines={1}>
          {label}
        </Text>
      </View>
    ),
  };
}

/** Nothing worn or no markings: the "not this" ring, with its word under it. */
export function noneOption(label = 'None'): Option {
  return {
    label,
    render: ({ w, h }) => {
      const ring = h * 0.42;
      return (
        <View style={{ width: w, height: h, alignItems: 'center', justifyContent: 'center' }}>
          <View
            style={{
              width: ring,
              height: ring,
              borderRadius: ring,
              borderWidth: 3.5,
              borderColor: storybook.ink,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: ring - 5,
                height: 3.5,
                backgroundColor: storybook.ink,
                transform: [{ rotate: '-45deg' }],
              }}
            />
          </View>
          {h > 60 ? (
            <Text
              role="label"
              style={{ color: storybook.ink, fontSize: 15, fontWeight: '700', marginTop: 5 }}
            >
              {label}
            </Text>
          ) : null}
        </View>
      );
    },
  };
}

/** All of a friend as it would look with one more pick, to choose from. */
export function friendOption(label: string, look: PetLook): Option {
  return {
    label,
    render: ({ w, h }) => <PaintedFriend look={look} size={Math.min(w, h) * 0.92} />,
  };
}
const styles = StyleSheet.create({
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  plus: { color: storybook.gold, fontSize: 40, lineHeight: 42, fontWeight: '700' },
  plusLabel: { color: storybook.ink, fontSize: 13, lineHeight: 18, fontWeight: '700' },
});
