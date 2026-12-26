import { Image } from 'expo-image';
import { useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import coverBack from '@/assets/books/starring/sock-monster-who-wanted-a-pair/cover-back.webp';
import { pageSide, scenes, starringPages, starringViews, type Scene } from '@/reader/starring';
import { StickerHero } from '@/reader/StickerHero';
import { playful } from '@/theme/palette';

import { heroName, stickerLook, type TryHero } from './tryHero';

const bookId = 'sock-monster-who-wanted-a-pair';
const pages = starringPages(bookId)!;
const { face, whole } = starringViews(bookId)!;

/** What the child does on each page, for screen readers. */
const doing = [
  'holds up two socks that do not match',
  'follows a trail of fluff to the washing machine',
  'finds Fuzzwick, a small monster made of socks',
  'sits beside Fuzzwick',
  'makes sock puppets with Fuzzwick',
  'puts on a puppet show',
  'gets a stack of socks back from Fuzzwick',
  'sits on the stairs with Fuzzwick',
];

/** The page whose blanket carries the puppet show's name. */
const showPage = 5;

/** One page's painting, with the visitor's hero in it. */
export function TryPage({ page, hero }: { readonly page: number; readonly hero: TryHero }) {
  const picture = pages[page]!;
  const name = heroName(hero);
  return (
    <SquarePicture label={`${name} ${doing[page]}`} back={picture}>
      {(side) => (
        <>
          <HeroOnPage key={page} scene={scenes.get(picture)!} hero={hero} side={side} />
          {page === showPage ? <ShowSign name={name} scale={side / pageSide} /> : null}
        </>
      )}
    </SquarePicture>
  );
}

/** The book's cover: the hero and Fuzzwick, with the hero's name in the title. */
export function TryCover({ hero }: { readonly hero: TryHero }) {
  const name = heroName(hero);
  return (
    <SquarePicture label={`Book cover: ${name} and the Sock Monster`} back={coverBack}>
      {(side) => {
        const scale = side / pageSide;
        return (
          <>
            <View style={{ position: 'absolute', left: 120 * scale, top: 240 * scale }}>
              <HeroOnPage scene={scenes.get(whole[0])!} hero={hero} side={1160 * scale} />
            </View>
            <TitleLine text={name} size={fitted(name, 150, 1150) * scale} top={28 * scale} />
            <TitleLine text="and the Sock Monster" size={88 * scale} top={176 * scale} />
          </>
        );
      }}
    </SquarePicture>
  );
}

/** The hero's face up close, to show a look. */
export function TryFace({ hero, size }: { readonly hero: TryHero; readonly size: number }) {
  const [picture, x, y, side] = face;
  const scale = size / side;
  return (
    <View
      style={[styles.face, { width: size, height: size }]}
      accessibilityRole="image"
      // The choice it sits in says what it is.
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
    >
      <View style={{ position: 'absolute', left: -x * scale, top: -y * scale }}>
        <HeroOnPage scene={scenes.get(picture)!} hero={hero} side={pageSide * scale} />
      </View>
    </View>
  );
}

/** The hero as one page draws them. Picks each look apart from the name, so typing it redraws nothing. */
function HeroOnPage({
  hero: { hairStyle, hairColor, skin, glasses },
  scene,
  side,
}: {
  readonly hero: TryHero;
  readonly scene: Scene;
  readonly side: number;
}) {
  const look = stickerLook({ hairStyle, hairColor, skin, glasses });
  return <StickerHero scene={scene} look={look} side={side} />;
}

/** A square picture as wide as its place, with `children` drawn over it to its measured size. */
function SquarePicture({
  label,
  back,
  children,
}: {
  readonly label: string;
  /** Shows until the hero is in. */
  readonly back: number;
  readonly children: (side: number) => ReactNode;
}) {
  const [side, setSide] = useState(0);
  return (
    <View
      style={styles.square}
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      onLayout={(event) => setSide(event.nativeEvent.layout.width)}
    >
      <Image source={back} style={StyleSheet.absoluteFill} contentFit="cover" accessible={false} />
      {side === 0 ? null : children(side)}
    </View>
  );
}

/** About how wide a bold rounded letter is, as a share of its size, rounded up. */
function letterWidth(letter: string) {
  if (/\p{Extended_Pictographic}/u.test(letter)) return 1.4;
  // Wide letters, and scripts whose letters fill a square.
  if (/[mw]|[^\p{Script=Latin}\s'’-]/iu.test(letter)) return 1;
  return letter === letter.toLowerCase() ? 0.64 : 0.76;
}

/** The size, up to `size`, that fits `text` into `room` on one line. */
const fitted = (text: string, size: number, room: number) =>
  Math.min(size, room / [...text].reduce((wide, letter) => wide + letterWidth(letter), 0));

const outline = [0, 45, 90, 135, 180, 225, 270, 315].map((degrees) => {
  const turn = (degrees * Math.PI) / 180;
  return [Math.cos(turn), Math.sin(turn)] as const;
});

/** Plum letters with a white sticker edge, which copies of the letters make on every platform. */
function TitleLine({
  text,
  size,
  top,
}: {
  readonly text: string;
  readonly size: number;
  readonly top: number;
}) {
  const words = { left: 0, right: 0, top, fontSize: size, lineHeight: size * 1.2 };
  return (
    <View testID="sticker-title" style={StyleSheet.absoluteFill}>
      {outline.map(([x, y], i) => (
        <Text
          key={i}
          style={[
            styles.title,
            styles.edge,
            words,
            { transform: [{ translateX: x * size * 0.11 }, { translateY: y * size * 0.11 }] },
          ]}
        >
          {text}
        </Text>
      ))}
      <Text style={[styles.title, words]}>{text}</Text>
    </View>
  );
}

/** "AMARA’S PUPPET SHOW", lettered on the blanket. */
function ShowSign({ name, scale }: { readonly name: string; readonly scale: number }) {
  const whose = `${name.toLocaleUpperCase('en')}’S`;
  const size = fitted(whose, 74, 350) * scale;
  return (
    <View
      testID="sticker-title"
      style={{
        position: 'absolute',
        left: (636 - 200) * scale,
        top: (548 - 74) * scale,
        width: 400 * scale,
        height: 140 * scale,
        justifyContent: 'center',
        transform: [{ rotate: '4.3deg' }],
      }}
    >
      <Text style={[styles.sign, { fontSize: size, lineHeight: size * 1.05 }]}>{whose}</Text>
      <Text style={[styles.sign, { fontSize: 42 * scale, lineHeight: 50 * scale }]}>
        PUPPET SHOW
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  square: { width: '100%', aspectRatio: 1, overflow: 'hidden' },
  face: { overflow: 'hidden' },
  title: {
    position: 'absolute',
    textAlign: 'center',
    fontFamily: playful,
    fontWeight: 700,
    color: '#5a2a5c',
  },
  edge: { color: '#ffffff' },
  sign: { textAlign: 'center', fontFamily: playful, fontWeight: 700, color: '#7d5290' },
});
