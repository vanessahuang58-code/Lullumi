import { cutPets, outfitArt, petLayerSheets } from './art';
import { Crop } from './Crop';
import type { LookValues } from './look';
import { cutOf, markingsFor, petEyeColors } from './options';
import { WaitedImage } from '@/ui/WaitedImage';
import { View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

/** The dress-up picks a friend's painting needs. */
export type PetLook = Pick<
  LookValues,
  'companion' | 'petSex' | 'petFur' | 'petMarkings' | 'petEye' | 'petHead' | 'petBody'
>;

/** Just the friend's own picks of a look, so changing the kid leaves the friend be. */
export const petOf = (look: PetLook): PetLook => ({
  companion: look.companion,
  petSex: look.petSex,
  petFur: look.petFur,
  petMarkings: look.petMarkings,
  petEye: look.petEye,
  petHead: look.petHead,
  petBody: look.petBody,
});

/** Eyes stay open for a few seconds, then shut for a moment, sometimes twice. */
const blinkFrom = (open: number, shut: number) =>
  css.keyframes({
    '0%': { opacity: open },
    '46%': { opacity: open },
    '47%': { opacity: shut },
    '48.5%': { opacity: shut },
    '49.5%': { opacity: open },
    '93%': { opacity: open },
    '94%': { opacity: shut },
    '95%': { opacity: shut },
    '96%': { opacity: open },
    '97%': { opacity: shut },
    '98%': { opacity: shut },
    '99%': { opacity: open },
    '100%': { opacity: open },
  });
const blink = {
  animationDuration: '9s',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'linear',
} as const;
/** The blink every friend shares. */
export const eyeMotion = css.create({
  lids: { ...blink, animationName: blinkFrom(0, 1) },
  /** Upturned lashes belong to open eyes. */
  lashes: { ...blink, animationName: blinkFrom(1, 0) },
});

/**
 * A painted friend, `size` wide, in its outfit, with its markings, eye colour
 * and, for a girl, eyelashes. It blinks where `blinks` is set. An outfit is a
 * painting of its own, so each has its own sheet of these.
 */
export function PaintedFriend({
  look,
  size,
  blinks = false,
}: {
  readonly look: PetLook;
  readonly size: number;
  readonly blinks?: boolean;
}) {
  const cut = cutOf(look.companion);
  if (!cut) return null;
  const outfit = outfitArt[cut]?.[look.petHead - 1];
  const sheet = petLayerSheets[cut]?.[outfit ? look.petHead : 0];
  const colors = petEyeColors.length - 1;
  const lashes = colors;
  const markings = colors + 1;
  const shutEyes = markings + markingsFor(look.companion).length - 1;
  const layer = (sheetSource: number, frame: number) => (
    <Crop
      source={sheetSource}
      sheet={[size, size * (shutEyes + 1)]}
      from={[0, frame * size]}
      at={[0, 0]}
      size={[size, size]}
    />
  );
  const frames = [
    look.petMarkings > 0 ? markings + look.petMarkings - 1 : null,
    look.petEye > 0 ? look.petEye - 1 : null,
    look.petSex === 0 ? lashes : null,
  ];
  return (
    <View pointerEvents="none" style={{ width: size, height: size }}>
      <WaitedImage
        source={outfit ?? cutPets[cut]}
        style={{ width: size, height: size }}
        accessible={false}
      />
      {sheet === undefined ? null : (
        <>
          {frames.map((frame, i) =>
            frame === null ? null : (
              <Animated.View
                key={i}
                style={[
                  { position: 'absolute', inset: 0 },
                  blinks && frame === lashes && eyeMotion.lashes,
                ]}
              >
                {layer(sheet, frame)}
              </Animated.View>
            ),
          )}
          {blinks ? (
            <Animated.View style={[{ position: 'absolute', inset: 0, opacity: 0 }, eyeMotion.lids]}>
              {layer(sheet, shutEyes)}
            </Animated.View>
          ) : null}
        </>
      )}
    </View>
  );
}
