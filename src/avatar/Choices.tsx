import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { useRef, useState, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';

import type { Option } from './OptionRow';

const gap = 9;
const gridGap = gap + 1;
const side = 16;

/**
 * One set of choices: its title, the picked one's name between two arrows that
 * step through them, then the choices themselves. With `strip` they are one row
 * to swipe, which keeps the kid in sight on a phone; without, all are laid out.
 */
export function Choices({
  title,
  options,
  picked,
  onPick,
  size: drawn,
  strip,
  isOn = (index) => index === picked,
  says,
}: {
  readonly title: string;
  readonly options: readonly Option[];
  /** The picked option's index, or -1 for none. */
  readonly picked: number;
  readonly onPick: (index: number) => void;
  readonly size: { readonly w: number; readonly h: number };
  readonly strip: boolean;
  /** Which choices show as picked, where several can be. */
  readonly isOn?: (index: number) => boolean;
  /** What is picked, in place of the picked name. There are no arrows to step through then. */
  readonly says?: string;
}) {
  const n = options.length;
  // Two rows of choices show at once on a phone; a big screen has room for larger ones.
  const zoom = options[0]?.round ? 1 : strip ? 0.88 : 1.16;
  const least = { w: Math.round(drawn.w * zoom), h: Math.round(drawn.h * zoom) };
  const [gridWidth, setGridWidth] = useState(0);
  const size =
    strip || options[0]?.round || !gridWidth ? least : filling(least, gridWidth - side * 2);
  const steps = says === undefined;
  const row = useRef<ComponentRef<typeof ScrollView>>(null);
  const rowWidth = useRef(0);
  /** Brings a choice to the middle of the row. */
  const show = (index: number, animated: boolean) =>
    row.current?.scrollTo({
      x: Math.max(0, index * (size.w + gap) + size.w / 2 - rowWidth.current / 2),
      animated,
    });
  const pick = (index: number) => {
    onPick(index);
    show(index, true);
  };
  const step = (by: number) => pick((Math.max(picked, 0) + by + n) % n);

  const choices = options.map((option, index) => {
    return (
      <Choice
        key={option.label}
        option={option}
        on={isOn(index)}
        size={size}
        onPick={() => pick(index)}
        role={steps ? 'radio' : 'checkbox'}
      />
    );
  });
  return (
    <View style={styles.set}>
      <View style={styles.heading}>
        <Text role="label" style={styles.title}>
          {title}
        </Text>
        {steps ? (
          <View style={styles.stepper}>
            <Arrow label={`Previous ${title.toLowerCase()}`} onPress={() => step(-1)} back />
            <Text role="caption" style={styles.says} numberOfLines={1}>
              {options[picked]?.label}
            </Text>
            <Arrow label={`Next ${title.toLowerCase()}`} onPress={() => step(1)} />
          </View>
        ) : (
          <Text role="caption" style={[styles.says, styles.worn]} numberOfLines={3}>
            {says}
          </Text>
        )}
      </View>
      {strip ? (
        <ScrollView
          ref={row}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.strip}
          accessibilityRole="radiogroup"
          accessibilityLabel={title}
          onLayout={(e) => {
            rowWidth.current = e.nativeEvent.layout.width;
            if (picked > 0) show(picked, false);
          }}
        >
          {choices}
        </ScrollView>
      ) : (
        <View
          style={styles.grid}
          accessibilityRole="radiogroup"
          accessibilityLabel={title}
          onLayout={(e) => setGridWidth(e.nativeEvent.layout.width)}
        >
          {choices}
        </View>
      )}
    </View>
  );
}

/** The size at which a row of choices reaches from side to side, never under `least`. */
function filling(least: { readonly w: number; readonly h: number }, room: number) {
  const columns = Math.max(1, Math.floor((room + gridGap) / (least.w + gridGap)));
  const w = Math.max(least.w, Math.floor((room + gridGap) / columns) - gridGap);
  return { w, h: Math.round((least.h * w) / least.w) };
}

/** One choice to tap: its picture on glass, with a gold edge once picked. */
export function Choice({
  option,
  on,
  size,
  onPick,
  role = 'radio',
}: {
  readonly option: Option;
  readonly on: boolean;
  readonly size: { readonly w: number; readonly h: number };
  readonly onPick: () => void;
  readonly role?: 'radio' | 'checkbox';
}) {
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={option.label}
      {...a11yState({ checked: on })}
      onPress={onPick}
      style={({ pressed }) => [
        styles.choice,
        { width: size.w, height: size.h, borderRadius: option.round ? size.h / 2 : 18 },
        option.round ? styles.dot : styles.tile,
        on && (option.round ? styles.dotOn : styles.tileOn),
        pressed && styles.pressed,
      ]}
    >
      {option.render(size)}
    </Pressable>
  );
}

export function Arrow({
  label,
  onPress,
  back = false,
}: {
  readonly label: string;
  readonly onPress: () => void;
  readonly back?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.arrow}
    >
      <View style={[styles.chevron, back ? styles.chevronBack : styles.chevronNext]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  set: { paddingVertical: 2 },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    minHeight: 44,
    gap: 12,
  },
  title: {
    color: storybook.onGlass,
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700',
    flexShrink: 0,
  },
  stepper: { flexDirection: 'row', alignItems: 'center' },
  says: {
    color: storybook.gold,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
    textAlign: 'center',
    minWidth: 104,
  },
  worn: { flexShrink: 1, minWidth: 0, textAlign: 'right' },
  strip: { gap, paddingHorizontal: 16, paddingVertical: 6 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: gridGap,
    paddingHorizontal: side,
    paddingVertical: 6,
  },
  pressed: { transform: [{ scale: 0.93 }] },
  choice: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  tile: { borderWidth: 1.5, borderColor: storybook.tileEdge, backgroundColor: storybook.tile },
  tileOn: {
    borderWidth: 3,
    borderColor: storybook.gold,
    backgroundColor: storybook.tilePicked,
    boxShadow: `0 0 14px ${storybook.goldGlow}`,
  },
  dot: { borderWidth: 2, borderColor: storybook.tileEdge },
  dotOn: {
    borderWidth: 3,
    borderColor: storybook.gold,
    boxShadow: `0 0 12px ${storybook.goldGlow}`,
  },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  chevron: {
    width: 11,
    height: 11,
    borderColor: storybook.onGlass,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderRadius: 2,
  },
  chevronBack: { transform: [{ rotate: '45deg' }], marginLeft: 5 },
  chevronNext: { transform: [{ rotate: '-135deg' }], marginRight: 5 },
});
