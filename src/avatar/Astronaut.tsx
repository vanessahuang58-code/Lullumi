import { StyleSheet, View } from 'react-native';

import boyEyes from '@/assets/avatar/astronaut/boy/eyes.webp';
import boyHair from '@/assets/avatar/astronaut/boy/hair.webp';
import boyLight from '@/assets/avatar/astronaut/boy/light.webp';
import boySkin from '@/assets/avatar/astronaut/boy/skin.webp';
import boyWhole from '@/assets/avatar/astronaut/boy/whole.webp';
import girlEyes from '@/assets/avatar/astronaut/girl/eyes.webp';
import girlHair from '@/assets/avatar/astronaut/girl/hair.webp';
import girlLight from '@/assets/avatar/astronaut/girl/light.webp';
import girlSkin from '@/assets/avatar/astronaut/girl/skin.webp';
import girlWhole from '@/assets/avatar/astronaut/girl/whole.webp';
import { Image } from '@/ui/Image';

import { Crop } from './Crop';
import type { AvatarLook } from './look';
import { eyeColors, hairColors, skinTones, type Kid } from './options';

/** Vanessa's painting (12-29) and the plain shapes over it that take a child's colors; `light` is the shading over those. */
const paintings: Readonly<Record<Kid, Readonly<Record<Part, number>>>> = {
  girl: { whole: girlWhole, skin: girlSkin, hair: girlHair, eyes: girlEyes, light: girlLight },
  boy: { whole: boyWhole, skin: boySkin, hair: boyHair, eyes: boyEyes, light: boyLight },
};
type Part = 'whole' | 'skin' | 'hair' | 'eyes' | 'light';

/** Where the reaching hand is in the picture, which is as tall as it is wide. */
export const astronautHand = { x: 0.985, y: 0.455 };

/** The child in a space suit, flying to the right with a hand out, in a box `size` wide and tall. */
export function Astronaut({ look, size }: { readonly look: AvatarLook; readonly size: number }) {
  const painting = paintings[look.kid];
  const whole = [size, size] as const;
  const colored = [
    ['skin', skinTones[look.skin]![1]],
    ['hair', hairColors[look.hairColor]![1]],
    ['eyes', eyeColors[look.eye]![1]],
  ] as const;
  return (
    <View pointerEvents="none" style={{ width: size, height: size }}>
      <Image source={painting.whole} accessible={false} style={StyleSheet.absoluteFill} />
      {colored.map(([part, tint]) => (
        <Crop
          key={part}
          source={painting[part]}
          sheet={whole}
          from={[0, 0]}
          at={[0, 0]}
          size={whole}
          tint={tint}
        />
      ))}
      <Image source={painting.light} accessible={false} style={StyleSheet.absoluteFill} />
    </View>
  );
}
