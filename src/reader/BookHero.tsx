import { MyHero } from '@/avatar/MyHero';
import { MyCastHero } from '@/heroes/HeroCast';

import type { Book } from './books';
import { HeroCloseUp } from './HeroInPicture';

/**
 * The child's own character around a book's pages, always in that book's style:
 * see `Book.hero`. `face` is round and `size` wide, `whole` is `size` tall.
 */
export function BookHero({
  hero,
  show,
  size,
  otherwise = null,
}: {
  readonly hero: Book['hero'];
  readonly show: 'face' | 'whole';
  readonly size: number;
  readonly otherwise?: React.ReactNode;
}) {
  if (hero === undefined) return otherwise;
  if (hero === 'painted') return <MyHero show={show} size={size} otherwise={otherwise} />;
  if (hero === 'cast') return <MyCastHero show={show} size={size} />;
  return <HeroCloseUp view={hero[show]} size={size} round={show === 'face'} />;
}
