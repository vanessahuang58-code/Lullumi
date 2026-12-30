import { a11yState, Pressable } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';

import type { Option } from './OptionRow';
import { SwipePages } from './SwipePages';

/**
 * Choices in a grid of `columns` × `rows` on the parchment, with arrows either
 * side, or a swipe, that turn to the next page of choices when there are more.
 * The picked one has a purple frame and a tick.
 */
export function OptionGrid({
  title,
  options,
  picked,
  onPick,
  cell,
  columns = 4,
  rows = 2,
}: {
  /** What the choices are, for screen readers. */
  readonly title: string;
  readonly options: readonly Option[];
  readonly picked: number;
  readonly onPick: (index: number) => void;
  readonly cell: { readonly w: number; readonly h: number };
  readonly columns?: number;
  readonly rows?: number;
}) {
  const perPage = columns * rows;
  const pages = Math.max(1, Math.ceil(options.length / perPage));
  const [turned, setTurned] = useState<number | null>(null);
  // Open on the picked choice's page until an arrow turns it.
  const page = turned ?? Math.max(0, Math.floor(picked / perPage));
  const shown = options.slice(page * perPage, (page + 1) * perPage);
  const turn = (by: number) => setTurned((page + by + pages) % pages);
  const gap = 10;
  return (
    <View style={styles.row}>
      <Arrow
        label={`Previous ${title.toLowerCase()}`}
        onPress={() => turn(-1)}
        off={pages < 2}
        back
      />
      <SwipePages page={page} pages={pages} onTurn={setTurned} beside={10}>
        <View
          style={[styles.grid, { gap, width: columns * cell.w + (columns - 1) * gap }]}
          accessibilityRole="radiogroup"
          accessibilityLabel={title}
        >
          {shown.map((option, i) => {
            const index = page * perPage + i;
            const on = index === picked;
            return (
              <Pressable
                key={index}
                accessibilityRole="radio"
                accessibilityLabel={option.label}
                {...a11yState({ checked: on })}
                onPress={() => onPick(index)}
                style={[
                  styles.cell,
                  { width: cell.w, height: cell.h },
                  option.round && styles.roundCell,
                  on && styles.cellOn,
                ]}
              >
                {option.round ? (
                  option.render({ w: cell.h * 0.78, h: cell.h * 0.78 })
                ) : (
                  <View style={styles.window}>{option.render(cell)}</View>
                )}
                {on ? (
                  <View style={styles.tick} accessible={false}>
                    <View style={styles.tickMark} />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </SwipePages>
      <Arrow label={`Next ${title.toLowerCase()}`} onPress={() => turn(1)} off={pages < 2} />
    </View>
  );
}

function Arrow({
  label,
  onPress,
  off,
  back = false,
}: {
  readonly label: string;
  readonly onPress: () => void;
  readonly off: boolean;
  readonly back?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={off}
      {...a11yState({ disabled: off })}
      style={[styles.arrow, off && styles.arrowOff]}
    >
      <View style={[styles.chevron, back ? styles.chevronBack : styles.chevronNext]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    borderRadius: 14,
    borderWidth: 2,
    borderColor: storybook.cellEdge,
    backgroundColor: storybook.cell,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  /** The picture ends inside the cell's round corners; the tick may stick out. */
  window: {
    ...StyleSheet.absoluteFill,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  roundCell: { overflow: 'hidden' },
  cellOn: {
    borderWidth: 3,
    borderColor: storybook.picked,
    backgroundColor: storybook.pickedWash,
    boxShadow: `0 0 8px ${storybook.pickedGlow}`,
  },
  tick: {
    position: 'absolute',
    top: -9,
    right: -9,
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: storybook.swatchRing,
    backgroundColor: storybook.picked,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tickMark: {
    width: 11,
    height: 6,
    marginTop: -3,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderColor: '#FFFFFF',
    transform: [{ rotate: '-45deg' }],
  },
  arrow: {
    width: 44,
    height: 56,
    marginHorizontal: -4,
    // Over the edge of the page that swipes beside it.
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowOff: { opacity: 0.35 },
  chevron: {
    width: 15,
    height: 15,
    borderColor: storybook.accent,
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    borderRadius: 2,
  },
  chevronBack: { transform: [{ rotate: '45deg' }], marginLeft: 6 },
  chevronNext: { transform: [{ rotate: '-135deg' }], marginRight: 6 },
});
