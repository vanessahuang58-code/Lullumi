import hairBangs from '@/assets/books/starring/stickers/hair-bangs.webp';
import hairBig from '@/assets/books/starring/stickers/hair-big.webp';
import hairBigHat from '@/assets/books/starring/stickers/hair-big-hat.webp';
import hairBob from '@/assets/books/starring/stickers/hair-bob.webp';
import hairBraids from '@/assets/books/starring/stickers/hair-braids.webp';
import hairBun from '@/assets/books/starring/stickers/hair-bun.webp';
import hairBunBob from '@/assets/books/starring/stickers/hair-bun-bob.webp';
import hairBuns from '@/assets/books/starring/stickers/hair-buns.webp';
import hairBuzz from '@/assets/books/starring/stickers/hair-buzz.webp';
import hairCurls from '@/assets/books/starring/stickers/hair-curls.webp';
import hairFringe from '@/assets/books/starring/stickers/hair-fringe.webp';
import hairHalfUp from '@/assets/books/starring/stickers/hair-half-up.webp';
import hairLong from '@/assets/books/starring/stickers/hair-long.webp';
import hairMiddle from '@/assets/books/starring/stickers/hair-middle.webp';
import hairPigtails from '@/assets/books/starring/stickers/hair-pigtails.webp';
import hairPuffs from '@/assets/books/starring/stickers/hair-puffs.webp';
import hairShort from '@/assets/books/starring/stickers/hair-short.webp';
import hairSpikes from '@/assets/books/starring/stickers/hair-spikes.webp';
import hairSpikesHat from '@/assets/books/starring/stickers/hair-spikes-hat.webp';
import hairSwept from '@/assets/books/starring/stickers/hair-swept.webp';
import hairTucked from '@/assets/books/starring/stickers/hair-tucked.webp';
import wornBeanie from '@/assets/books/starring/stickers/worn-beanie.webp';
import wornBlossoms from '@/assets/books/starring/stickers/worn-blossoms.webp';
import wornBow from '@/assets/books/starring/stickers/worn-bow.webp';
import wornBunny from '@/assets/books/starring/stickers/worn-bunny.webp';
import wornButterfly from '@/assets/books/starring/stickers/worn-butterfly.webp';
import wornCap from '@/assets/books/starring/stickers/worn-cap.webp';
import wornCrown from '@/assets/books/starring/stickers/worn-crown.webp';
import wornGlasses from '@/assets/books/starring/stickers/worn-glasses.webp';
import wornHeadphones from '@/assets/books/starring/stickers/worn-headphones.webp';
import wornHeartClip from '@/assets/books/starring/stickers/worn-heart-clip.webp';
import wornHeartShades from '@/assets/books/starring/stickers/worn-heart-shades.webp';
import wornHoops from '@/assets/books/starring/stickers/worn-hoops.webp';
import wornKitty from '@/assets/books/starring/stickers/worn-kitty.webp';
import wornMidnight from '@/assets/books/starring/stickers/worn-midnight.webp';
import wornRoseband from '@/assets/books/starring/stickers/worn-roseband.webp';
import wornShades from '@/assets/books/starring/stickers/worn-shades.webp';
import wornStarClip from '@/assets/books/starring/stickers/worn-star-clip.webp';
import wornStarEarrings from '@/assets/books/starring/stickers/worn-star-earrings.webp';
import wornStraw from '@/assets/books/starring/stickers/worn-straw.webp';
import wornSun from '@/assets/books/starring/stickers/worn-sun.webp';
import wornTiara from '@/assets/books/starring/stickers/worn-tiara.webp';
import wornTopHat from '@/assets/books/starring/stickers/worn-top-hat.webp';
import wornWreath from '@/assets/books/starring/stickers/worn-wreath.webp';
import type { LookValues } from '@/avatar/look';
import { accessories, kidLayers, type AccessoryName } from '@/avatar/options';

/** Hairstyles in the sticker style, by the builder's names. */
const hair: Readonly<Record<string, number>> = {
  'Long waves': hairLong,
  'Wavy bob': hairBob,
  'Bun and curls': hairBunBob,
  'Top bun': hairBun,
  'Half up': hairHalfUp,
  'Space buns': hairBuns,
  'Bob and bun': hairBunBob,
  'Tucked back': hairMiddle,
  Afro: hairBig,
  'Curly puffs': hairPuffs,
  'Long pigtails': hairPigtails,
  'Two braids': hairBraids,
  'Long with bangs': hairBangs,
  Messy: hairShort,
  'Middle part': hairMiddle,
  'Soft fringe': hairFringe,
  'Top knot': hairBun,
  'Swept back': hairSwept,
  'Loose waves': hairTucked,
  'Big spikes': hairSpikes,
  'Buzz cut': hairBuzz,
  'Curly top': hairCurls,
};

/** Hair that stands too tall for a hat, tucked in under one. */
const underHat: Readonly<Record<string, number>> = {
  'Bun and curls': hairTucked,
  'Top bun': hairMiddle,
  'Half up': hairLong,
  'Space buns': hairMiddle,
  'Bob and bun': hairTucked,
  Afro: hairBigHat,
  'Curly puffs': hairCurls,
  'Top knot': hairMiddle,
  'Swept back': hairShort,
  'Big spikes': hairSpikesHat,
};

/** Things worn on the head, face and ears. The story's pajamas and busy hands leave out the rest. */
const worn: Partial<Readonly<Record<AccessoryName, number>>> = {
  'Star cap': wornCap,
  'Star beanie': wornBeanie,
  'Princess crown': wornCrown,
  'Sparkly tiara': wornTiara,
  'Flower crown': wornWreath,
  'Bunny ears': wornBunny,
  'Kitty ears': wornKitty,
  Headphones: wornHeadphones,
  'Straw hat': wornStraw,
  'Sun hat': wornSun,
  'Midnight hat': wornMidnight,
  'Top hat': wornTopHat,
  'Rose headband': wornRoseband,
  'Pink flowers': wornBlossoms,
  'Star clip': wornStarClip,
  Bow: wornBow,
  'Heart clip': wornHeartClip,
  'Butterfly clip': wornButterfly,
  Glasses: wornGlasses,
  'Heart sunglasses': wornHeartShades,
  'Round sunglasses': wornShades,
  'Star earrings': wornStarEarrings,
  'Hoop earrings': wornHoops,
};

/** The saved character's hair and worn things, as sticker drawings. */
export function stickerParts(look: LookValues) {
  const on = look.accessories.flatMap((index) => accessories[index] ?? []);
  const style = kidLayers[look.kid].hair[look.hairStyle]!;
  const hat = on.some((a) => 'hat' in a);
  const drawn = (ears: boolean) =>
    on.flatMap((a) => ((a.place === 'ears') === ears ? (worn[a.name] ?? []) : []));
  return {
    hair: ((hat ? underHat[style] : undefined) ?? hair[style])!,
    /** Under the hair at the sides of the face. */
    ears: drawn(true),
    /** Over the hair. */
    over: drawn(false),
  };
}
