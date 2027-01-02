import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';

import { Arrow, Choice } from './Choices';
import type { Option } from './OptionRow';
import { SwipePages } from './SwipePages';

const columns = 3;
const perPage = columns * 3;
const gap = 10;
const side = 16;

/** One thing to pick, such as a smile or an eye colour. */
export interface FoldingSet {
  readonly title: string;
  readonly options: readonly Option[];
  readonly picked: number;
  readonly onPick: (index: number) => void;
  /** A choice's height for its width. */
  readonly shape: number;
}

/**
 * Sets of choices folded into one list (Vanessa 12-26): one is open at a time,
 * three choices to a row, with more on the next page. Its last button folds it
 * away and opens the next set; a folded set still says what is picked.
 */
export function FoldingChoices({
  sets,
  first = 0,
}: {
  readonly sets: readonly FoldingSet[];
  /** The set that starts open. */
  readonly first?: number;
}) {
  const [open, setOpen] = useState(first);
  const [width, setWidth] = useState(0);
  const tile = Math.floor((width - side * 2 - 3 - gap * (columns - 1)) / columns);
  return (
    <View style={styles.sets} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {sets.map((set, i) => {
        const isOpen = i === open;
        const next = sets[i + 1];
        return (
          <View key={set.title} style={[styles.set, isOpen && styles.setOpen]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${set.title}: ${set.options[set.picked]?.label ?? 'none'}`}
              {...a11yState({ expanded: isOpen })}
              onPress={() => setOpen(isOpen ? -1 : i)}
              style={({ pressed }) => [styles.heading, pressed && styles.pressed]}
            >
              <Text role="label" style={styles.title} accessible={false}>
                {set.title}
              </Text>
              <Text role="caption" style={styles.says} numberOfLines={1} accessible={false}>
                {set.options[set.picked]?.label}
              </Text>
              <View style={[styles.fold, isOpen && styles.foldOpen]} />
            </Pressable>
            {isOpen && width > 0 ? (
              <>
                <Pages set={set} size={{ w: tile, h: Math.round(tile * set.shape) }} />
                {next ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Next: ${next.title}`}
                    onPress={() => setOpen(i + 1)}
                    style={({ pressed }) => [styles.next, pressed && styles.pressed]}
                  >
                    <Text role="label" style={styles.nextText} accessible={false}>
                      {`Next: ${next.title}`}
                    </Text>
                  </Pressable>
                ) : null}
              </>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

/** Three rows of three at a time, opening on the page of what is picked. Arrows or a swipe turn it. */
function Pages({
  set: { title, options, picked, onPick },
  size,
}: {
  readonly set: FoldingSet;
  readonly size: { readonly w: number; readonly h: number };
}) {
  const [page, setPage] = useState(Math.floor(Math.max(picked, 0) / perPage));
  const pages = Math.ceil(options.length / perPage);
  const first = page * perPage;
  const turn = (by: number) => setPage((page + by + pages) % pages);
  return (
    <>
      <SwipePages page={page} pages={pages} onTurn={setPage}>
        <View style={styles.grid} accessibilityRole="radiogroup" accessibilityLabel={title}>
          {options.slice(first, first + perPage).map((option, i) => (
            <Choice
              key={option.label}
              option={option}
              on={first + i === picked}
              size={size}
              onPick={() => onPick(first + i)}
            />
          ))}
        </View>
      </SwipePages>
      {pages > 1 ? (
        <View style={styles.pager}>
          <Arrow label={`Previous page of ${title.toLowerCase()}`} onPress={() => turn(-1)} back />
          <View
            style={styles.dots}
            accessible
            accessibilityRole="text"
            accessibilityLabel={`Page ${page + 1} of ${pages}`}
          >
            {Array.from({ length: pages }, (_, i) => (
              <View key={i} style={[styles.dot, i === page && styles.dotOn]} />
            ))}
          </View>
          <Arrow label={`Next page of ${title.toLowerCase()}`} onPress={() => turn(1)} />
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  sets: { gap: 8, paddingHorizontal: 8, paddingVertical: 4 },
  set: { borderRadius: 18, borderWidth: 1.5, borderColor: storybook.tileEdge },
  setOpen: { backgroundColor: storybook.tile, paddingBottom: 12 },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingHorizontal: side,
    gap: 12,
  },
  pressed: { transform: [{ scale: 0.97 }] },
  title: {
    color: storybook.onGlass,
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700',
    flexGrow: 1,
  },
  says: { color: storybook.gold, fontSize: 15, lineHeight: 22, fontWeight: '600', flexShrink: 1 },
  fold: {
    width: 10,
    height: 10,
    marginBottom: 5,
    borderColor: storybook.onGlass,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderRadius: 2,
    transform: [{ rotate: '45deg' }],
  },
  foldOpen: { marginBottom: -5, transform: [{ rotate: '-135deg' }] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap, paddingHorizontal: side - 8 },
  pager: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  dots: { flexDirection: 'row', gap: 8 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: storybook.tileEdge },
  dotOn: { backgroundColor: storybook.gold },
  next: {
    alignSelf: 'center',
    marginTop: 12,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 22,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: storybook.gold,
  },
  nextText: { color: storybook.gold, fontSize: 16, lineHeight: 22, fontWeight: '700' },
});
