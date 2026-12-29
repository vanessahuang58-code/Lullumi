import { cutPets, outfitArt, petLayerSheets } from './art';
import { Crop } from './Crop';
import type { LookValues } from './look';
import { cutOf, markingsFor, petEyeColors } from './options';
import { Image } from '@/ui/Image';
import { View } from 'react-native';

/** The dress-up picks a friend's painting needs. */
export type PetLook = Pick<
  LookValues,
  'companion' | 'petSex' | 'petFur' | 'petMarkings' | 'petEye' | 'petHead' | 'petBody'
>;

/**
 * A painted friend, `size` wide, in its outfit, with its markings, eye colour
 * and, for a girl, eyelashes. An outfit is a painting of its own, so each has
 * its own sheet of these.
 */
export function PaintedFriend({ look, size }: { readonly look: PetLook; readonly size: number }) {
  const cut = cutOf(look.companion);
  if (!cut) return null;
  const outfit = outfitArt[cut]?.[look.petHead - 1];
  const sheet = petLayerSheets[cut]?.[outfit ? look.petHead : 0];
  const colors = petEyeColors.length - 1;
  const lashes = colors;
  const markings = colors + 1;
  const count = markings + markingsFor(look.companion).length - 1;
  const frames = [
    look.petMarkings > 0 ? markings + look.petMarkings - 1 : null,
    look.petEye > 0 ? look.petEye - 1 : null,
    look.petSex === 0 ? lashes : null,
  ];
  return (
    <View pointerEvents="none" style={{ width: size, height: size }}>
      <Image
        source={outfit ?? cutPets[cut]}
        style={{ width: size, height: size }}
        accessible={false}
      />
      {sheet === undefined
        ? null
        : frames.map((frame, i) =>
            frame === null ? null : (
              <Crop
                key={i}
                source={sheet}
                sheet={[size, size * count]}
                from={[0, frame * size]}
                at={[0, 0]}
                size={[size, size]}
              />
            ),
          )}
    </View>
  );
}
