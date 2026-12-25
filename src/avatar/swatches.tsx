import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import {
  drawnAccessoryFrames,
  drawnAccessorySheet,
  drawnPetFrames,
  drawnPetSheet,
  hairFaceSheet,
  hairLineSheet,
  hairShapeSheet,
  hairSketchFrames,
  moth,
  paintedPets,
  patternSheet,
  patternTiles,
  thumbSheet,
} from './art';
import { Crop } from './Crop';
import { patternInk, patternTile, thumbs, type PaintedPet } from './options';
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

/** A painting from the builder's thumbnail sheet, centred and filling the cell. */
export function thumbOption(label: string, cell: string): Option {
  return { label, render: (size) => <Thumb cell={cell} size={size} /> };
}

function Thumb({ cell, size }: { readonly cell: string; readonly size: Size }) {
  const index = thumbs.items.indexOf(cell);
  const s = Math.max(size.w / thumbs.w, size.h / thumbs.h);
  return (
    <Crop
      source={thumbSheet}
      sheet={[thumbs.w * s, thumbs.h * thumbs.items.length * s]}
      from={[(thumbs.w * s - size.w) / 2, index * thumbs.h * s + (thumbs.h * s - size.h) / 2]}
      at={[0, 0]}
      size={[size.w, size.h]}
    />
  );
}

/**
 * A painted companion cut out along its own outline, the whole animal fitted
 * into the cell, so it sits on the parchment instead of in a painted square.
 */
export function paintedPetOption(label: string, pet: PaintedPet): Option {
  const art =
    pet === 'moth' ? { w: moth.w, h: moth.h, layers: [moth.wings[0], moth.body] } : petLayers(pet);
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

function petLayers(pet: Exclude<PaintedPet, 'moth'>) {
  const art = paintedPets[pet];
  return { w: art.w, h: art.h, layers: [art.body, art.head] };
}

/** A pattern swatch in the garment's colour, the pattern drawn as it will be on the clothes. */
export function patternOption(label: string, color: string): Option {
  const base = color || '#C9B79A';
  return {
    label,
    render: ({ w, h }) => {
      const s = Math.max(w, h) / patternTiles.size;
      const tile = patternTile[label] ?? 0;
      return (
        <View style={{ width: w, height: h, backgroundColor: base }}>
          {tile === 0 ? null : (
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

/** A hairstyle still to be painted: a sketched face with the hair in the picked colour. */
export function sketchOption(label: string, sketch: number, hairColor: string): Option {
  return {
    label,
    render: ({ w, h }) => {
      const s = Math.max(w / hairSketchFrames.w, h / hairSketchFrames.h);
      const sheet = [
        hairSketchFrames.w * s,
        hairSketchFrames.h * hairSketchFrames.count * s,
      ] as const;
      const from = [
        (hairSketchFrames.w * s - w) / 2,
        sketch * hairSketchFrames.h * s + (hairSketchFrames.h * s - h) / 2,
      ] as const;
      const part = (source: number, tint?: string) => (
        <Crop source={source} sheet={sheet} from={from} at={[0, 0]} size={[w, h]} tint={tint} />
      );
      return (
        <View style={{ width: w, height: h }}>
          {part(hairFaceSheet)}
          {part(hairShapeSheet, hairColor)}
          {part(hairLineSheet)}
        </View>
      );
    },
  };
}

/** A drawn accessory, fitted into the cell with a little room around it. */
export function drawnAccessoryOption(label: string, frame: number): Option {
  return {
    label,
    render: ({ w, h }) => {
      const s = Math.min((w * 0.84) / drawnAccessoryFrames.w, (h * 0.84) / drawnAccessoryFrames.h);
      const fw = drawnAccessoryFrames.w * s;
      const fh = drawnAccessoryFrames.h * s;
      return (
        <View style={{ width: w, height: h }}>
          <Crop
            source={drawnAccessorySheet}
            sheet={[fw, fh * drawnAccessoryFrames.count]}
            from={[0, frame * fh]}
            at={[(w - fw) / 2, (h - fh) / 2]}
            size={[fw, fh]}
          />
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

const styles = StyleSheet.create({
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
