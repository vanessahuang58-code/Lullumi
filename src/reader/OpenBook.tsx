import { useReducedMotion } from '@reactive/silk-native';
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import {
  Platform,
  StyleSheet,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import type { BookTone } from './bookTones';
import { PageFrame } from './PageFrame';

/** How far the cover shows past the page on top, at the side and at the foot. */
const coverPastPage = 24;
const coverBelowPage = 22;
const coverAbovePage = 10;
/** Room an open book needs beyond its page's right edge, and its foot. */
export const bookEdge = { side: coverPastPage + 4, foot: coverBelowPage + 34 } as const;
/** The groove the cover bends at, beside the spine. */
const hingeWidth = 20;
/** The sheets drawn under the page on top, on both sides together. */
const sheets = 16;
const fewestSheets = 3;

/** How long a page takes to turn over. */
export const turnMs = 1100;
/** In seconds: when the closed book starts to open, how long its cover and each loose sheet swing, and when the sheets follow. */
const openAt = 0.35;
const swingsFor = 1.7;
const firstSheetAt = openAt + 0.4;
const secondSheetAt = openAt + 0.72;
/** When the last sheet has landed. */
const openedAt = secondSheetAt + swingsFor + 0.08;

/** An open book needs this much width to show two pages side by side. */
const spreadFrom = 700;

/**
 * Whether the open book shows both its pages: always on a wide window, and on
 * an upright one when there's something for each page (`both`). A phone shows
 * the right one, and the left one goes past the screen's edge.
 */
export function useSpread(both: boolean) {
  const { width, height } = useWindowDimensions();
  return width >= spreadFrom && (both || width > height);
}

/** This book's right page, turning over on top of the book that comes after it. */
export interface TurningPage {
  /** What is on its other side, which becomes the left page. */
  readonly back: ReactNode;
  /** Away to the left for the next page, or back again to the right for the one before. */
  readonly to: 'left' | 'right';
}

/**
 * An open book lying on the page: a thick cloth cover, the sheets before and
 * after this one, and framed paper on top, in the book's own colors. It grows
 * with what's on its pages.
 */
export function OpenBook({
  tone,
  dark = false,
  spread,
  left,
  right,
  rightToItsEdge = false,
  read = 0,
  cover,
  turning,
  style,
}: {
  readonly tone: BookTone;
  /** Dim paper for bedtime. */
  readonly dark?: boolean;
  /** Both pages show, side by side (`useSpread`). */
  readonly spread: boolean;
  readonly left?: ReactNode;
  readonly right: ReactNode;
  /** What's on the right page goes to the paper's edge, and keeps clear of the frame itself. */
  readonly rightToItsEdge?: boolean;
  /** How far into the book this is, from 0 to 1: the sheets move from right to left. */
  readonly read?: number;
  /** Starts closed, with this on its front, and opens. Leave it out for a book that is open. */
  readonly cover?: ReactNode;
  readonly turning?: TurningPage | undefined;
  readonly style?: StyleProp<ViewStyle>;
}) {
  const still = useReducedMotion();
  const [opened, setOpened] = useState(cover === undefined);
  // Without its cover any more, or with reduced motion, it is simply open.
  const opening = !opened && !still && cover !== undefined;
  useEffect(() => {
    if (!opening) return;
    const timer = setTimeout(() => setOpened(true), openedAt * 1000);
    return () => clearTimeout(timer);
  }, [opening]);

  const before = Math.round(fewestSheets + (sheets - 2 * fewestSheets) * read);
  const paper = { tone, dark, large: spread };
  return (
    <Animated.View
      style={[
        styles.book,
        style,
        opening && styles.solid,
        opening && (spread ? motion.settlingToSpread : motion.settling),
      ]}
      pointerEvents={turning ? 'none' : 'auto'}
    >
      {turning ? null : (
        <Board
          tone={tone}
          dark={dark}
          style={opening ? [spread && styles.rightHalf, motion.nearing] : styles.wholeBoard}
          flat={!opening}
          spread={spread}
        />
      )}
      {opening ? <Spine tone={tone} spread={spread} /> : null}
      <View style={[styles.half, !spread && styles.offPage, opening && styles.unseen]}>
        {turning ? null : <Sheets count={before} side={-1} dark={dark} />}
        <Paper {...paper} side={-1}>
          {left}
        </Paper>
      </View>
      <View style={[styles.half, opening && styles.solid]}>
        {turning ? null : <Sheets count={sheets - before} side={1} dark={dark} />}
        <Animated.View
          style={[
            styles.leaf,
            turning && styles.solid,
            turning && (spread ? motion.turningInSpread : motion.turning),
            turning?.to === 'right' && styles.reversed,
          ]}
        >
          <Paper {...paper} side={1} hidesBack={!!turning} toItsEdge={rightToItsEdge}>
            {right}
          </Paper>
          {turning ? (
            <View style={[StyleSheet.absoluteFill, styles.back]}>
              <Paper {...paper} side={-1} hidesBack>
                {turning.back}
              </Paper>
            </View>
          ) : null}
        </Animated.View>
        {opening ? (
          <Opening {...paper} lastBack={left}>
            {cover}
          </Opening>
        ) : null}
      </View>
    </Animated.View>
  );
}

/** One side of a sheet: framed paper, a little in the shade where it goes into the spine. */
function Paper({
  tone,
  dark,
  large,
  side,
  hidesBack = false,
  toItsEdge = false,
  children,
}: {
  readonly tone: BookTone;
  readonly dark: boolean;
  readonly large: boolean;
  /** -1 for a left page, 1 for a right one. */
  readonly side: -1 | 1;
  /** Turning in 3D, so its other side covers it once it's over. */
  readonly hidesBack?: boolean;
  /** Leaves out the room round what's on it. */
  readonly toItsEdge?: boolean;
  readonly children?: ReactNode;
}) {
  return (
    <View
      style={[
        styles.paper,
        side < 0 ? styles.leftCorners : styles.rightCorners,
        { backgroundImage: paperLight(side, dark) },
        large && styles.largePaper,
        toItsEdge && styles.noRoom,
        hidesBack && styles.oneSided,
      ]}
    >
      <PageFrame tone={tone} large={large} dim={dark} />
      {children}
    </View>
  );
}

const paperLight = (side: -1 | 1, dark: boolean) =>
  `linear-gradient(${side * 90}deg, ${
    dark
      ? '#100d26 0, #1b1738 4%, #252046 12%, #29244c 60%, #241f45'
      : '#dcc69b 0, #f3e4c4 3.5%, #fdf5e3 11%, #fffaf0 60%, #fdf4e1'
  })`;

/** The edges of the sheets under a page, each a little further out and down. */
function Sheets({
  count,
  side,
  dark,
}: {
  readonly count: number;
  readonly side: -1 | 1;
  readonly dark: boolean;
}) {
  const [light, line] = dark ? ['#3a3463', '#1a1636'] : ['#fff6e2', '#cdb283'];
  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        side < 0 ? styles.leftCorners : styles.rightCorners,
        {
          // One box with many hard shadows: lighter for a phone than a box for each sheet.
          boxShadow: Array.from({ length: count }, (_, i) => {
            const [color, out, down] = [i % 2 ? light : line, side * (i + 1) * 1.2, (i + 1) * 1.05];
            // The second one reaches back to the spine.
            return `${out}px ${down}px 0 ${color}, 0 ${down}px 0 ${color}`;
          }).join(', '),
        },
      ]}
    />
  );
}

/** The cloth cover, lying open under the pages. */
function Board({
  tone,
  dark,
  flat,
  spread,
  style,
}: {
  readonly tone: BookTone;
  readonly dark: boolean;
  readonly flat: boolean;
  readonly spread: boolean;
  readonly style: ComponentProps<typeof Animated.View>['style'];
}) {
  return (
    <Animated.View
      style={[styles.board, clothOf(tone), thickness(tone), !flat && styles.closedBoard, style]}
    >
      {dark ? <View style={[StyleSheet.absoluteFill, styles.boardShade]} /> : null}
      {flat && spread ? <View style={[styles.gutter, { backgroundColor: tone.edge }]} /> : null}
    </Animated.View>
  );
}

const clothOf = ({ cloth: [light, cloth, shade] }: BookTone) => ({
  backgroundImage: `linear-gradient(120deg, ${light}, ${cloth} 45%, ${shade})`,
});

/** The board's thick edge, seen from a little above, and the shade the book casts. */
const thickness = ({ edge }: BookTone) => ({
  boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 2px 0 ${edge}, 0 4px 0 ${edge}, 0 6px 0 ${edge}, 0 8px 0 ${edge}, 0 14px 20px rgba(10, 2, 51, 0.45)`,
});

/** The closed book's back, seen from the side until the cover is well open. */
function Spine({ tone, spread }: { readonly tone: BookTone; readonly spread: boolean }) {
  const { cloth, edge } = tone;
  return (
    <Animated.View
      style={[
        styles.spine,
        spread && styles.spineOfSpread,
        { backgroundImage: `linear-gradient(90deg, ${edge}, ${cloth[0]} 50%, ${edge})` },
        motion.spineGoing,
      ]}
    />
  );
}

/** What swings open over the first page: the thick cover, then two loose sheets after it. */
function Opening({
  tone,
  dark,
  large,
  lastBack,
  children,
}: {
  readonly tone: BookTone;
  readonly dark: boolean;
  readonly large: boolean;
  /** What is on the last sheet's other side: the left page. */
  readonly lastBack: ReactNode;
  /** The front of the cover. */
  readonly children: ReactNode;
}) {
  const paper = { tone, dark, large, hidesBack: true };
  return (
    <>
      {[1, 0].map((loose) => (
        <Animated.View
          key={loose}
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            styles.solid,
            styles.fromSpine,
            loose ? motion.secondSheet : motion.firstSheet,
          ]}
        >
          <Paper {...paper} side={1} />
          <View style={[StyleSheet.absoluteFill, styles.back]}>
            <Paper {...paper} side={-1}>
              {loose ? lastBack : null}
            </Paper>
          </View>
        </Animated.View>
      ))}
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, styles.solid, styles.fromSpine, motion.coverOpening]}
      >
        {/* Layers of board, so the cover is thick as it comes round. */}
        {[0, 2, 4, 6].map((up) => (
          <View
            key={up}
            style={[styles.board, styles.closedBoard, { backgroundColor: tone.edge }, lifted(up)]}
          />
        ))}
        <View style={[styles.board, styles.closedBoard, styles.oneSided, clothOf(tone), lifted(8)]}>
          <View style={styles.hinge} />
          <View style={styles.front}>{children}</View>
        </View>
        <View
          style={[
            styles.board,
            styles.closedBoard,
            styles.oneSided,
            styles.inside,
            { backgroundColor: tone.lining, borderColor: tone.cloth[1] },
          ]}
        />
      </Animated.View>
    </>
  );
}

/**
 * Raised toward the reader, in points. React Native's own types and its phones'
 * apps have no such move: there, the later of two pieces is simply on top.
 */
const raise = (points: number) =>
  (Platform.OS === 'web' ? [{ translateZ: `${points}px` }] : []) as unknown as [];
const lifted = (points: number) => ({ transform: raise(points) });

const styles = StyleSheet.create({
  book: { flexDirection: 'row', flexGrow: 1 },
  half: { flex: 1, minWidth: 0 },
  // The left page of a book on a phone: only its edge is on the screen.
  offPage: { position: 'absolute', top: 0, bottom: 0, right: '100%', width: '100%' },
  unseen: { opacity: 0 },
  leaf: { flexGrow: 1, transformOrigin: '0% 50%' },
  reversed: { animationDirection: 'reverse' } as object,
  paper: { flexGrow: 1, justifyContent: 'center', paddingVertical: 38, paddingHorizontal: 26 },
  largePaper: { paddingVertical: 42, paddingHorizontal: 44 },
  noRoom: { paddingVertical: 0, paddingHorizontal: 0 },
  leftCorners: {
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
  rightCorners: {
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  board: {
    position: 'absolute',
    top: -coverAbovePage,
    bottom: -coverBelowPage,
    left: -8,
    right: -coverPastPage,
    borderRadius: 15,
  },
  // As far to the left as to the right; on a phone it goes on past the screen's edge.
  wholeBoard: { left: -coverPastPage },
  closedBoard: { borderTopLeftRadius: 7, borderBottomLeftRadius: 7 },
  rightHalf: { left: '50%', marginLeft: -8 },
  boardShade: { borderRadius: 15, backgroundColor: 'rgba(12, 8, 40, 0.5)' },
  gutter: { position: 'absolute', top: 0, bottom: 0, left: '50%', width: 12, marginLeft: -6 },
  spine: {
    position: 'absolute',
    top: -coverAbovePage,
    bottom: -coverBelowPage,
    left: -8,
    width: 46,
    transformOrigin: '0% 50%',
    transform: [...raise(-32), { rotateY: '-90deg' }],
  },
  spineOfSpread: { left: '50%', marginLeft: -8 },
  hinge: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: hingeWidth,
    backgroundImage:
      'linear-gradient(90deg, rgba(0, 0, 0, 0.25), rgba(255, 255, 255, 0.18) 45%, rgba(0, 0, 0, 0.45))',
  },
  front: { position: 'absolute', top: 0, bottom: 0, left: hingeWidth, right: 0 },
  inside: { borderWidth: 12, transform: [{ rotateY: '180deg' }] },
  fromSpine: { transformOrigin: '0% 50%' },
  back: { transform: [{ rotateY: '180deg' }], backfaceVisibility: 'hidden' },
  oneSided: { backfaceVisibility: 'hidden' },
  // React Native's types lack it.
  solid: { transformStyle: 'preserve-3d' } as object,
});

const softly = cubicBezier(0.45, 0.05, 0.35, 1);

/**
 * Over to the left about the spine, from `from` points above the page to `to`.
 * They stay well apart, so no browser mixes up which one is on top.
 */
const over = (from: number, to: number) =>
  css.keyframes({
    '0%': { transform: [...raise(from), { rotateY: '0deg' }] },
    '100%': { transform: [...raise(to), { rotateY: '-180deg' }] },
  });

/** The closed book floats in turned a little, and lies down as it opens. */
const lyingDown = (aside: `${number}%`) =>
  css.keyframes({
    '0%': {
      transform: [
        { perspective: 2600 },
        { translateX: aside },
        { rotateX: '10deg' },
        { rotateY: '-32deg' },
        { scale: 0.8 },
      ],
    },
    '100%': {
      transform: [
        { perspective: 2600 },
        { translateX: '0%' },
        { rotateX: '0deg' },
        { rotateY: '0deg' },
        { scale: 1 },
      ],
    },
  });

const opens = {
  animationDelay: `${openAt}s`,
  animationDuration: `${swingsFor}s`,
  animationTimingFunction: softly,
  animationFillMode: 'both',
} as const;

const turningFrom = (perspective: number) =>
  css.keyframes({
    '0%': { transform: [{ perspective }, { rotateY: '0deg' }] },
    '100%': { transform: [{ perspective }, { rotateY: '-180deg' }] },
  });

const turns = {
  animationDuration: `${turnMs}ms`,
  animationTimingFunction: softly,
  animationFillMode: 'both',
} as const;

const motion = css.create({
  settling: { ...opens, animationName: lyingDown('0%') },
  // Closed, it is only the right half, so it starts in the middle.
  settlingToSpread: { ...opens, animationName: lyingDown('-25%') },
  nearing: {
    ...opens,
    animationName: css.keyframes({
      '0%': { transform: raise(-32) },
      '100%': { transform: raise(0) },
    }),
  },
  spineGoing: {
    ...opens,
    animationDuration: '0.9s',
    animationName: css.keyframes({
      '0%': { opacity: 1 },
      '99%': { opacity: 1 },
      '100%': { opacity: 0 },
    }),
  },
  coverOpening: { ...opens, animationName: over(24, 1) },
  firstSheet: { ...opens, animationName: over(16, 8), animationDelay: `${firstSheetAt}s` },
  secondSheet: { ...opens, animationName: over(8, 16), animationDelay: `${secondSheetAt}s` },
  turning: { ...turns, animationName: turningFrom(2000) },
  // From further away, so a big page stays inside the window.
  turningInSpread: { ...turns, animationName: turningFrom(4000) },
});
