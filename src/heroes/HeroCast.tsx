import { createContext, use, useMemo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Book, Picture } from '@/reader/books';

import type { HeroArt, HeroLayer, HeroView } from './heroArt';
import { HeroLayers } from './HeroLayers';
import type { HeroLookValues } from './look';

interface Cast {
  readonly art: HeroArt;
  readonly look: HeroLookValues;
  readonly pictures: readonly Picture[];
}

const CastContext = createContext<Cast | undefined>(undefined);

/** Puts the visitor's own child into every picture inside of a book that stars them. */
export function HeroCast({
  book: { cast: art, pictures },
  look,
  children,
}: {
  readonly book: Book;
  readonly look: HeroLookValues;
  readonly children: ReactNode;
}) {
  const cast = useMemo(() => art && { art, look, pictures }, [art, look, pictures]);
  return <CastContext value={cast}>{children}</CastContext>;
}

/** Finds the pieces that draw a picture with the visitor's own child in it, if the open book has them. */
export function useHeroLayers(): (picture: Picture) => readonly HeroLayer[] | undefined {
  const cast = use(CastContext);
  return (picture) => {
    const page = cast ? cast.pictures.indexOf(picture) : -1;
    return page < 0 ? undefined : cast!.art.layers(page, cast!.look);
  };
}

/** The visitor's own child, as the open book draws them. */
export function MyCastHero({ show, size }: { readonly show: HeroView; readonly size: number }) {
  const cast = use(CastContext);
  return cast ? <HeroCloseUp art={cast.art} look={cast.look} show={show} size={size} /> : null;
}

/** A close view of the child in a look: the face, in a circle unless `round` says no, or all of them. */
export function HeroCloseUp({
  art,
  look,
  show,
  size,
  round = show === 'face',
}: {
  readonly art: HeroArt;
  readonly look: HeroLookValues;
  readonly show: HeroView;
  readonly size: number;
  readonly round?: boolean;
}) {
  const { page, x, y, side } = art.view(show);
  const whole = size / side;
  return (
    <View
      style={[styles.closeUp, { width: size, height: size, borderRadius: round ? size / 2 : 14 }]}
      accessibilityRole="image"
      accessibilityLabel="Your character"
    >
      <View style={{ width: whole, height: whole, left: -x * whole, top: -y * whole }}>
        <HeroLayers layers={art.layers(page, look)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  closeUp: { overflow: 'hidden', flexShrink: 0 },
});
