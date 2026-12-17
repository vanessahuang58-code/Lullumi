import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

/** Ink and paper of the builder's parchment card. */
export const parchment = {
  paper: '#F4E2C2',
  edge: 'rgba(140, 96, 48, 0.45)',
  rule: 'rgba(150, 110, 60, 0.28)',
  ink: '#2E2440',
  accent: '#6E55B8',
  picked: '#8D6FD1',
  cell: 'rgba(236, 214, 176, 0.7)',
} as const;

export interface Option {
  readonly label: string;
  readonly render: (size: { readonly w: number; readonly h: number }) => ReactNode;
  /** Round swatches are colours; square ones are pictures. */
  readonly round?: boolean;
}

/**
 * One row of choices on the parchment: its title, the picked name and count,
 * and as many choices as fit with arrows either side. An arrow steps the pick
 * itself, so the character changes with every press.
 */
export function OptionRow({
  title,
  options,
  picked,
  onPick,
  size,
  allowNone = false,
  isOn = (index) => index === picked,
  sub,
  arrowsPick = true,
}: {
  readonly title: string;
  readonly options: readonly Option[];
  /** The picked option's index, or -1 for none. */
  readonly picked: number;
  readonly onPick: (index: number) => void;
  readonly size: { readonly w: number; readonly h: number };
  /** Pressing the picked choice again unpicks it. */
  readonly allowNone?: boolean;
  /** Which choices show as picked, for rows where several can be. */
  readonly isOn?: (index: number) => boolean;
  /** What the row says is picked, in place of the picked name and count. */
  readonly sub?: string;
  /** Arrows step the pick; when false they only show more choices. */
  readonly arrowsPick?: boolean;
}) {
  const [width, setWidth] = useState(0);
  const [start, setStart] = useState(0);
  const gap = 8;
  const n = options.length;
  const fit = Math.max(1, Math.min(n, Math.floor((width + gap) / (size.w + gap))));
  // Keep the picked choice in sight, else show the window last scrolled to.
  let first = Math.max(0, Math.min(n - fit, start));
  if (arrowsPick && picked >= 0 && (picked < first || picked >= first + fit)) {
    first = Math.max(0, Math.min(n - fit, picked - Math.floor(fit / 2)));
  }
  const shown = width > 0 ? options.slice(first, first + fit) : [];
  const step = (by: number) => {
    if (!arrowsPick) {
      setStart(Math.max(0, Math.min(n - fit, first + by * fit)));
      return;
    }
    const next = picked < 0 ? (by > 0 ? 0 : n - 1) : (picked + by + n) % n;
    if (next < first) setStart(next);
    else if (next >= first + fit) setStart(next - fit + 1);
    else setStart(first);
    onPick(next);
  };

  return (
    <View style={styles.row}>
      <View style={styles.heading}>
        <Text role="label" style={styles.title}>
          {title}
        </Text>
        <Text role="caption" style={styles.sub}>
          {sub ?? (picked >= 0 ? `${options[picked]?.label} · ${picked + 1}/${n}` : 'None yet')}
        </Text>
      </View>
      <View style={styles.choices}>
        <Arrow label={`Previous ${title.toLowerCase()}`} onPress={() => step(-1)} back />
        <View
          style={[styles.window, { gap, minHeight: size.h + 6 }]}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          accessibilityRole="radiogroup"
          accessibilityLabel={title}
        >
          {shown.map((option, i) => {
            const index = first + i;
            const on = isOn(index);
            return (
              <Pressable
                key={index}
                accessibilityRole="radio"
                accessibilityLabel={option.label}
                {...a11yState({ checked: on })}
                onPress={() => onPick(on && allowNone ? -1 : index)}
                style={[
                  styles.choice,
                  {
                    width: size.w,
                    height: size.h,
                    borderRadius: option.round ? size.h / 2 : 12,
                  },
                  option.round ? styles.dot : styles.cell,
                  on && (option.round ? styles.dotOn : styles.cellOn),
                ]}
              >
                {option.render(size)}
              </Pressable>
            );
          })}
        </View>
        <Arrow label={`Next ${title.toLowerCase()}`} onPress={() => step(1)} />
      </View>
    </View>
  );
}

function Arrow({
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
  row: {
    borderTopWidth: 1.5,
    borderTopColor: parchment.rule,
    paddingTop: 6,
    paddingBottom: 4,
    gap: 2,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    paddingHorizontal: 12,
    flexWrap: 'wrap',
  },
  title: { color: parchment.ink, fontSize: 17, fontWeight: '700' },
  sub: { color: parchment.accent, fontWeight: '600' },
  choices: { flexDirection: 'row', alignItems: 'center' },
  window: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  choice: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  cell: {
    borderWidth: 2,
    borderColor: 'rgba(150, 110, 60, 0.35)',
    backgroundColor: parchment.cell,
  },
  cellOn: {
    borderWidth: 3,
    borderColor: parchment.picked,
    backgroundColor: 'rgba(170, 140, 235, 0.28)',
    boxShadow: '0 0 8px rgba(141, 111, 209, 0.6)',
  },
  dot: { borderWidth: 2, borderColor: 'rgba(80, 55, 30, 0.55)' },
  dotOn: {
    borderWidth: 3,
    borderColor: parchment.picked,
    boxShadow: `0 0 0 3px #FFF4DC, 0 0 10px rgba(141, 111, 209, 0.7)`,
  },
  arrow: { width: 32, height: 44, alignItems: 'center', justifyContent: 'center' },
  chevron: {
    width: 13,
    height: 13,
    borderColor: parchment.accent,
    borderLeftWidth: 3.5,
    borderBottomWidth: 3.5,
    borderRadius: 2,
  },
  chevronBack: { transform: [{ rotate: '45deg' }], marginLeft: 6 },
  chevronNext: { transform: [{ rotate: '-135deg' }], marginRight: 6 },
});
