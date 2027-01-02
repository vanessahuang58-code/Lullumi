import barnaby from '@/assets/stickers/barnaby.webp';
import barnabyGold from '@/assets/stickers/barnaby-gold.webp';
import cheddar from '@/assets/stickers/cheddar.webp';
import cheddarGold from '@/assets/stickers/cheddar-gold.webp';
import dream from '@/assets/stickers/dream.webp';
import dreamGold from '@/assets/stickers/dream-gold.webp';
import fizz from '@/assets/stickers/fizz.webp';
import fizzGold from '@/assets/stickers/fizz-gold.webp';
import gumdrop from '@/assets/stickers/gumdrop.webp';
import gumdropGold from '@/assets/stickers/gumdrop-gold.webp';
import hazel from '@/assets/stickers/hazel.webp';
import hazelGold from '@/assets/stickers/hazel-gold.webp';
import lulu from '@/assets/stickers/lulu.webp';
import luluGold from '@/assets/stickers/lulu-gold.webp';
import lumi from '@/assets/stickers/lumi.webp';
import lumiGold from '@/assets/stickers/lumi-gold.webp';
import luna from '@/assets/stickers/luna.webp';
import lunaGold from '@/assets/stickers/luna-gold.webp';
import maple from '@/assets/stickers/maple.webp';
import mapleGold from '@/assets/stickers/maple-gold.webp';
import mimi from '@/assets/stickers/mimi.webp';
import mimiGold from '@/assets/stickers/mimi-gold.webp';
import mochi from '@/assets/stickers/mochi.webp';
import mochiGold from '@/assets/stickers/mochi-gold.webp';
import moonmoths from '@/assets/stickers/moonmoths.webp';
import moonmothsGold from '@/assets/stickers/moonmoths-gold.webp';
import nori from '@/assets/stickers/nori.webp';
import noriGold from '@/assets/stickers/nori-gold.webp';
import nova from '@/assets/stickers/nova.webp';
import novaGold from '@/assets/stickers/nova-gold.webp';
import opal from '@/assets/stickers/opal.webp';
import opalGold from '@/assets/stickers/opal-gold.webp';
import pip from '@/assets/stickers/pip.webp';
import pipGold from '@/assets/stickers/pip-gold.webp';
import rory from '@/assets/stickers/rory.webp';
import roryGold from '@/assets/stickers/rory-gold.webp';
import stretch from '@/assets/stickers/stretch.webp';
import stretchGold from '@/assets/stickers/stretch-gold.webp';
import tiny from '@/assets/stickers/tiny.webp';
import tinyGold from '@/assets/stickers/tiny-gold.webp';

/**
 * Each friend as a sticker, plain and gold, in the order they are first won.
 * Their white edge, shadow and glow are painted into the pictures by
 * scripts/make-stickers.py: Safari smears a CSS `filter` shadow on a
 * picture that is dragged.
 */
export const stickerArt = {
  lumi: [lumi, lumiGold],
  luna: [luna, lunaGold],
  moonmoths: [moonmoths, moonmothsGold],
  nova: [nova, novaGold],
  cheddar: [cheddar, cheddarGold],
  pip: [pip, pipGold],
  tiny: [tiny, tinyGold],
  dream: [dream, dreamGold],
  hazel: [hazel, hazelGold],
  mochi: [mochi, mochiGold],
  barnaby: [barnaby, barnabyGold],
  fizz: [fizz, fizzGold],
  maple: [maple, mapleGold],
  nori: [nori, noriGold],
  opal: [opal, opalGold],
  rory: [rory, roryGold],
  stretch: [stretch, stretchGold],
  lulu: [lulu, luluGold],
  gumdrop: [gumdrop, gumdropGold],
  mimi: [mimi, mimiGold],
} as const satisfies Readonly<Record<string, readonly [plain: number, gold: number]>>;

export type StickerFriend = keyof typeof stickerArt;

export const stickerFriends = Object.keys(stickerArt) as readonly StickerFriend[];
