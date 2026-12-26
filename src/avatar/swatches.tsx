import { Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';

import {
  accessorySheet,
  cutPets,
  cutPetSize,
  drawnAccessoryFrames,
  drawnAccessorySheet,
  drawnPetFrames,
  drawnPetSheet,
  fitted,
  heldSheet,
  moth,
  paintedAccessoryFrames,
  paintedPets,
  patternSheet,
  patternTiles,
  petMarkingSheets,
  petThingFrame,
  petThingSheets,
  wornSheet,
} from './art';
import { Crop } from './Crop';
import {
  type Accessory,
  type Kid,
  patternInk,
  patternTile,
  petBodyThings,
  petHeadThings,
  petLayers,
  type PaintedPet,
  type CutPet,
  type PetId,
} from './options';
import { markingInk } from './PetLayers';
import { pieces } from './pieces';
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
export function accessoryOption(accessory: Accessory, kid: Kid): Option {
  return {
    label: accessory.name,
    render: (size) => <AccessoryPicture accessory={accessory} kid={kid} size={size} />,
  };
}

function AccessoryPicture({
  accessory: { sheet, frame, back },
  kid,
  size: { w, h },
}: {
  readonly accessory: Accessory;
  readonly kid: Kid;
  readonly size: Size;
}) {
  if (sheet === 'worn' || sheet === 'held') {
    const { frame: box, names, inked } = fitted[sheet];
    const frames = [back, frame]
      .flatMap((name) => names.indexOf(String(name)))
      .filter((i) => i >= 0);
    // The front of a piece with a back sits on the near side: show all of both.
    const shown = frames.map((i) => inked[i]!);
    const left = Math.min(...shown.map((b) => b[0]));
    const top = Math.min(...shown.map((b) => b[1]));
    const across = Math.max(...shown.map((b) => b[0] + b[2])) - left;
    const down = Math.max(...shown.map((b) => b[1] + b[3])) - top;
    const s = Math.min((w * 0.82) / across, (h * 0.8) / down);
    return (
      <View style={{ width: w, height: h }}>
        {frames.map((i) => (
          <Crop
            key={i}
            source={sheet === 'worn' ? wornSheet : heldSheet}
            sheet={[box[2] * s, box[3] * names.length * s]}
            from={[(left - box[0]) * s, (i * box[3] + top - box[1]) * s]}
            at={[(w - across * s) / 2, (h - down * s) / 2]}
            size={[across * s, down * s]}
          />
        ))}
      </View>
    );
  }
  if (sheet === 'piece') {
    const piece = pieces[String(frame)]?.[kid];
    if (!piece) return null;
    const { source, box } = piece;
    const s = Math.min((w * 0.82) / box[2], (h * 0.8) / box[3]);
    return (
      <View style={styles.middle}>
        <Image
          source={source}
          style={{ width: box[2] * s, height: box[3] * s }}
          accessible={false}
        />
      </View>
    );
  }
  const frames = sheet === 'painted' ? paintedAccessoryFrames : drawnAccessoryFrames;
  const count =
    sheet === 'painted' ? paintedAccessoryFrames.boxes.length : drawnAccessoryFrames.count;
  const [bw, bh] =
    sheet === 'painted' ? paintedAccessoryFrames.boxes[Number(frame)]! : [frames.w, frames.h];
  const s = Math.min((w * 0.78) / bw, (h * 0.76) / bh);
  return (
    <View style={{ width: w, height: h }}>
      <Crop
        source={sheet === 'painted' ? accessorySheet : drawnAccessorySheet}
        sheet={[frames.w * s, frames.h * count * s]}
        from={[0, Number(frame) * frames.h * s]}
        at={[(w - bw * s) / 2, (h - bh * s) / 2]}
        size={[bw * s, bh * s]}
      />
    </View>
  );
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
export function cutPetOption(label: string, pet: CutPet, outfit?: number): Option {
  return {
    label,
    render: ({ w, h }) => {
      const s = w / (cutPetSize * 0.62);
      const size = cutPetSize * s;
      return (
        <View style={{ width: w, height: h, overflow: 'hidden' }}>
          <Image
            source={outfit ?? cutPets[pet]}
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

/** Nothing worn or no markings: an empty cell with a soft cross. */
export function noneOption(label = 'None'): Option {
  return {
    label,
    render: ({ w, h }) => (
      <View style={{ width: w, height: h, alignItems: 'center', justifyContent: 'center' }}>
        <View
          style={{
            width: h * 0.5,
            height: h * 0.5,
            borderRadius: h,
            borderWidth: 2.5,
            borderColor: storybook.accent,
            opacity: 0.55,
          }}
        />
      </View>
    ),
  };
}

/** A thing a friend can wear, fitted into the cell. */
export function petThingOption(label: string, kind: 'head' | 'body'): Option {
  const sheet = kind === 'head' ? petHeadThings : petBodyThings;
  const index = sheet.indexOf(label);
  const count = sheet.length;
  return {
    label,
    render: ({ w, h }) => {
      // Things sit in the middle of their 200-wide frame; show its middle 140.
      const s = Math.min(w, h) / 140;
      const f = petThingFrame.size * s;
      const centreY = kind === 'head' ? 95 : 105;
      return (
        <View style={{ width: w, height: h }}>
          <Crop
            source={petThingSheets[kind]}
            sheet={[f, f * count]}
            from={[(f - w) / 2, index * f + centreY * s - h / 2]}
            at={[0, 0]}
            size={[w, h]}
          />
        </View>
      );
    },
  };
}

/** A friend's marking, drawn on a patch of its fur in the picked colour. */
export function markingOption(label: string, pet: PetId, marking: number, fur: string): Option {
  const count = petLayers[pet].markings.length;
  return {
    label,
    round: true,
    render: ({ w, h }) => (
      <View style={{ width: w, height: h, backgroundColor: fur }}>
        <Crop
          source={petMarkingSheets[pet]}
          sheet={[w, h * count]}
          from={[0, marking * h]}
          at={[0, 0]}
          size={[w, h]}
          tint={markingInk(label, fur)}
        />
      </View>
    ),
  };
}
const styles = StyleSheet.create({
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
