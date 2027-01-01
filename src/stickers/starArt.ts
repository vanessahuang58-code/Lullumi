import one from '@/assets/stickers/stars/1.webp';
import two from '@/assets/stickers/stars/2.webp';
import three from '@/assets/stickers/stars/3.webp';
import four from '@/assets/stickers/stars/4.webp';
import five from '@/assets/stickers/stars/5.webp';
import six from '@/assets/stickers/stars/6.webp';
import seven from '@/assets/stickers/stars/7.webp';
import eight from '@/assets/stickers/stars/8.webp';
import nine from '@/assets/stickers/stars/9.webp';
import ten from '@/assets/stickers/stars/10.webp';
import toCome from '@/assets/stickers/stars/to-come.webp';

/** The ten places of a sticker page, each a star of its own color (Vanessa, 12-28). */
export const starArt = [one, two, three, four, five, six, seven, eight, nine, ten] as const;

/** A place still to be won: the same star in quiet gray. */
export const starToCome = toCome;
