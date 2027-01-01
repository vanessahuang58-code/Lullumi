import asteroids from '@/assets/starring/charms/asteroids.webp';
import beads from '@/assets/starring/charms/beads.webp';
import butterfliesBlue from '@/assets/starring/charms/butterflies-blue.webp';
import butterfliesPink from '@/assets/starring/charms/butterflies-pink.webp';
import butterfliesPurple from '@/assets/starring/charms/butterflies-purple.webp';
import cloudHearts from '@/assets/starring/charms/cloud-hearts.webp';
import cloudLucky from '@/assets/starring/charms/cloud-lucky.webp';
import cloudRain from '@/assets/starring/charms/cloud-rain.webp';
import cloudSnow from '@/assets/starring/charms/cloud-snow.webp';
import dizzy from '@/assets/starring/charms/dizzy.webp';
import hairStars from '@/assets/starring/charms/hair-stars.webp';
import rainbow from '@/assets/starring/charms/rainbow.webp';

/** The moving accessories (avatar/Charm.tsx) as sticker drawings, by frame and colour. */
export const charmStickers: Readonly<Record<string, number>> = {
  'beads:Seaside': beads,
  'hairStars:Twinkling': hairStars,
  'flapping:Blue': butterfliesBlue,
  'flapping:Pink': butterfliesPink,
  'flapping:Purple': butterfliesPurple,
  'rainCloud:Fluffy': cloudRain,
  'snowCloud:Frosty': cloudSnow,
  'luckyCloud:Lucky': cloudLucky,
  'heartCloud:Sweet': cloudHearts,
  'rainbow:Magic': rainbow,
  'dizzy:Dizzy': dizzy,
  'asteroids:Floating': asteroids,
};
