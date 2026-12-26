import hairBangs from '@/assets/books/starring/stickers/hair-bangs.webp';
import hairBig from '@/assets/books/starring/stickers/hair-big.webp';
import hairBigHat from '@/assets/books/starring/stickers/hair-big-hat.webp';
import hairBob from '@/assets/books/starring/stickers/hair-bob.webp';
import hairBoxBraids from '@/assets/books/starring/stickers/hair-box-braids.webp';
import hairBraidedBun from '@/assets/books/starring/stickers/hair-braided-bun.webp';
import hairBraids from '@/assets/books/starring/stickers/hair-braids.webp';
import hairBraidsUp from '@/assets/books/starring/stickers/hair-braids-up.webp';
import hairBunBob from '@/assets/books/starring/stickers/hair-bun-bob.webp';
import hairBuns from '@/assets/books/starring/stickers/hair-buns.webp';
import hairBuzz from '@/assets/books/starring/stickers/hair-buzz.webp';
import hairCoils from '@/assets/books/starring/stickers/hair-coils.webp';
import hairCornrows from '@/assets/books/starring/stickers/hair-cornrows.webp';
import hairCrownBraid from '@/assets/books/starring/stickers/hair-crown-braid.webp';
import hairCurls from '@/assets/books/starring/stickers/hair-curls.webp';
import hairCurlyTails from '@/assets/books/starring/stickers/hair-curly-tails.webp';
import hairCurtains from '@/assets/books/starring/stickers/hair-curtains.webp';
import hairFringe from '@/assets/books/starring/stickers/hair-fringe.webp';
import hairHalfKnot from '@/assets/books/starring/stickers/hair-half-knot.webp';
import hairHalfUp from '@/assets/books/starring/stickers/hair-half-up.webp';
import hairLocs from '@/assets/books/starring/stickers/hair-locs.webp';
import hairLocsUp from '@/assets/books/starring/stickers/hair-locs-up.webp';
import hairLong from '@/assets/books/starring/stickers/hair-long.webp';
import hairLowPonytail from '@/assets/books/starring/stickers/hair-low-ponytail.webp';
import hairMiddle from '@/assets/books/starring/stickers/hair-middle.webp';
import hairMohawk from '@/assets/books/starring/stickers/hair-mohawk.webp';
import hairPigtails from '@/assets/books/starring/stickers/hair-pigtails.webp';
import hairPonytail from '@/assets/books/starring/stickers/hair-ponytail.webp';
import hairPuffs from '@/assets/books/starring/stickers/hair-puffs.webp';
import hairRoseBuns from '@/assets/books/starring/stickers/hair-rose-buns.webp';
import hairShort from '@/assets/books/starring/stickers/hair-short.webp';
import hairSideBraid from '@/assets/books/starring/stickers/hair-side-braid.webp';
import hairSideSweep from '@/assets/books/starring/stickers/hair-side-sweep.webp';
import hairSpikes from '@/assets/books/starring/stickers/hair-spikes.webp';
import hairSpikesHat from '@/assets/books/starring/stickers/hair-spikes-hat.webp';
import hairSpikyTop from '@/assets/books/starring/stickers/hair-spiky-top.webp';
import hairSwept from '@/assets/books/starring/stickers/hair-swept.webp';
import hairTopBun from '@/assets/books/starring/stickers/hair-top-bun.webp';
import hairTucked from '@/assets/books/starring/stickers/hair-tucked.webp';
import hairTwists from '@/assets/books/starring/stickers/hair-twists.webp';
import hairTwoBraids from '@/assets/books/starring/stickers/hair-two-braids.webp';
import hairUpSpikes from '@/assets/books/starring/stickers/hair-up-spikes.webp';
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

/** Hairstyles in the sticker style, by the builder's names; a bald head has none. */
const hair: Readonly<Record<string, number | null>> = {
  'Long waves': hairLong,
  'High ponytail': hairPonytail,
  'Two braids': hairBraids,
  'Space buns': hairBuns,
  'Short bob': hairBob,
  'Little pigtails': hairPigtails,
  'Half-up ponytail': hairHalfUp,
  'Curly pigtails': hairCurlyTails,
  'Low bun': hairBunBob,
  'Shaggy waves': hairTucked,
  'Low ponytail': hairLowPonytail,
  'Spiral curls': hairCurls,
  'Curly puffs': hairPuffs,
  Afro: hairBig,
  'Box braids': hairBoxBraids,
  Locs: hairLocs,
  'Side braid': hairSideBraid,
  'Messy top bun': hairTopBun,
  'Rose buns': hairRoseBuns,
  'Braided crown': hairCrownBraid,
  'Long straight': hairBangs,
  'Braided ponytail': hairBraidsUp,
  Bald: null,
  Messy: hairShort,
  'Wolf cut': hairTucked,
  'Curtain hair': hairMiddle,
  'Bowl cut': hairFringe,
  'Swept back': hairSwept,
  'Faux hawk': hairSpikyTop,
  'Big spikes': hairSpikes,
  'Curly top': hairCurls,
  'Short coils': hairCoils,
  Cornrows: hairCornrows,
  'Braided bun': hairBraidedBun,
  'Locs ponytail': hairLocsUp,
  'Long locs': hairLocs,
  'Buzz cut': hairBuzz,
  'Long curtains': hairCurtains,
  'Side sweep': hairSideSweep,
  'Slick back': hairSwept,
  Spiky: hairUpSpikes,
  'Spiky top': hairSpikyTop,
  'Messy half-up': hairHalfKnot,
  'Side part': hairSwept,
  'Fluffy curtains': hairMiddle,
  'Dread ponytail': hairLocsUp,
  'Two cornrow braids': hairTwoBraids,
  Twists: hairTwists,
  'Curly mohawk': hairMohawk,
};

/** Hair that stands too tall for a hat, tucked in under one. */
const underHat: Readonly<Record<string, number>> = {
  'High ponytail': hairBangs,
  'Space buns': hairMiddle,
  'Half-up ponytail': hairLong,
  'Low bun': hairTucked,
  Afro: hairBigHat,
  'Curly puffs': hairCurls,
  'Swept back': hairShort,
  'Faux hawk': hairBuzz,
  'Big spikes': hairSpikesHat,
  'Short coils': hairBuzz,
  'Braided bun': hairCornrows,
  'Locs ponytail': hairCornrows,
  'Messy top bun': hairFringe,
  'Rose buns': hairBangs,
  'Braided crown': hairLong,
  'Braided ponytail': hairCornrows,
  'Slick back': hairShort,
  Spiky: hairBuzz,
  'Spiky top': hairBuzz,
  'Messy half-up': hairShort,
  'Side part': hairShort,
  'Dread ponytail': hairCornrows,
  Twists: hairBuzz,
  'Curly mohawk': hairBuzz,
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
    hair: (hat ? underHat[style] : undefined) ?? hair[style] ?? null,
    /** Under the hair at the sides of the face. */
    ears: drawn(true),
    /** Over the hair. */
    over: drawn(false),
  };
}
