import { Image } from 'expo-image';
import { View } from 'react-native';

import { petLayerSheets, petThingFrame, petThingSheets } from './art';
import { Crop } from './Crop';
import type { LookValues } from './look';
import {
  markingsFor,
  petBehind,
  petBodyThings,
  petEyeColors,
  petFrame,
  petFurColors,
  petHeadThings,
  petLayers,
  petThingScale,
  thingsFor,
  type PetId,
} from './options';

/** The dress-up picks the friend's layers need. */
export type PetLook = Pick<
  LookValues,
  'companion' | 'petSex' | 'petFur' | 'petMarkings' | 'petEye' | 'petHead' | 'petBody'
>;

/**
 * The dress-up laid over one part of a friend's painting, drawn `width` wide:
 * fur colour, markings and the painting's shade over them, eye colour,
 * eyelashes for a girl, and the things worn on that part. The face part (the
 * head, or a drawn friend's only part) gets the eyes and head things; the
 * body gets body things.
 */
export function PetLayers({
  pet,
  part,
  look,
  width,
}: {
  readonly pet: PetId;
  readonly part: 'body' | 'head';
  readonly look: PetLook;
  readonly width: number;
}) {
  const info = petLayers[pet];
  const s = width / info.w;
  const h = info.h * s;
  const source = petLayerSheets[pet][part]!;
  const frames = petFrame.markings + info.markings.length;
  const face = part === 'head' || info.parts.length === 1;
  const furHex = petFurColors[look.petFur]?.[1] ?? '';
  const eyeHex = info.eyeColor ? (petEyeColors[look.petEye]?.[1] ?? '') : '';
  const marking = markingsFor(look.companion)[look.petMarkings] ?? 'None';

  const frame = (i: number, key: string, tint?: string, opacity?: number) => (
    <Crop
      key={key}
      source={source}
      sheet={[width, h * frames]}
      from={[0, i * h]}
      at={[0, 0]}
      size={[width, h]}
      tint={tint}
      opacity={opacity}
    />
  );

  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width, height: h }}>
      {furHex ? frame(petFrame.fur, 'fur', furHex) : null}
      {look.petMarkings > 0
        ? frame(
            petFrame.markings + look.petMarkings - 1,
            'markings',
            markingInk(marking, furHex || info.fur),
            furHex ? 0.95 : 0.85,
          )
        : null}
      {furHex ? frame(petFrame.shade, 'shade') : null}
      {face && eyeHex ? frame(petFrame.iris, 'iris', eyeHex) : null}
      {face && eyeHex ? frame(petFrame.shine, 'shine') : null}
      {face && look.petSex === 0 ? frame(petFrame.lashes, 'lashes') : null}
      {face && look.petHead > 0 ? (
        <Thing
          kind="head"
          name={thingsFor(look.companion, 'head')[look.petHead]!}
          pet={pet}
          s={s}
        />
      ) : null}
      {part === 'body' && look.petBody > 0 && !isBehind(look) ? (
        <Thing kind="body" name={bodyThing(look)} pet={pet} s={s} />
      ) : null}
    </View>
  );
}

/** A body thing that hangs behind the friend, such as a cape, drawn before its painting. */
export function PetBehind({
  pet,
  look,
  width,
}: {
  readonly pet: PetId;
  readonly look: PetLook;
  readonly width: number;
}) {
  if (!isBehind(look)) return null;
  const s = width / petLayers[pet].w;
  return (
    <View
      pointerEvents="none"
      style={{ position: 'absolute', left: 0, top: 0, width, height: petLayers[pet].h * s }}
    >
      <Thing kind="body" name={bodyThing(look)} pet={pet} s={s} />
    </View>
  );
}

function bodyThing(look: PetLook): string {
  return thingsFor(look.companion, 'body')[look.petBody] ?? 'None';
}

function isBehind(look: PetLook): boolean {
  return petBehind.has(bodyThing(look));
}

/** One worn thing, placed at the friend's head top or neck and turned with it. */
function Thing({
  kind,
  name,
  pet,
  s,
}: {
  readonly kind: 'head' | 'body';
  /** The thing's name, as in its sheet's list. */
  readonly name: string;
  readonly pet: PetId;
  readonly s: number;
}) {
  const [x, y, w, turn] = kind === 'head' ? petLayers[pet].head : petLayers[pet].neck;
  const meets = petThingFrame[kind];
  const sheet = kind === 'head' ? petHeadThings : petBodyThings;
  const index = sheet.indexOf(name);
  if (index < 0) return null;
  const k = ((w * (petThingScale[name] ?? 1)) / meets.width) * s;
  const size = petThingFrame.size * k;
  const count = sheet.length;
  return (
    <View
      style={{
        position: 'absolute',
        left: x * s - meets.x * k,
        top: y * s - meets.y * k,
        width: size,
        height: size,
        overflow: 'hidden',
        transformOrigin: `${(meets.x / petThingFrame.size) * 100}% ${(meets.y / petThingFrame.size) * 100}%`,
        transform: [{ rotate: `${turn}deg` }],
      }}
    >
      <Image
        source={petThingSheets[kind]}
        contentFit="fill"
        accessible={false}
        style={{
          position: 'absolute',
          left: 0,
          top: -index * size,
          width: size,
          height: size * count,
        }}
      />
    </View>
  );
}

/** Stars and sparkles are gold, hearts pink; stripes, spots and patches a deeper shade of the fur. */
export function markingInk(marking: string, fur: string): string {
  if (/Star|Sparkles/.test(marking)) return '#F6CC62';
  if (/Hearts/.test(marking)) return '#E8679A';
  return deepen(fur, 0.36);
}

function deepen(hex: string, by: number): string {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * (1 - by)));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
