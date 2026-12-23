import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';

import type { Option } from './OptionRow';

/**
 * One set of choices with every one in sight: the picked one's name between
 * two arrows that step through them, then the choices themselves.
 */
export function Choices({
  title,
  options,
  picked,
  onPick,
  size,
  isOn = (index) => index === picked,
  says,
}: {
  readonly title: string;
  readonly options: readonly Option[];
  /** The picked option's index, or -1 for none. */
  readonly picked: number;
  readonly onPick: (index: number) => void;
  readonly size: { readonly w: number; readonly h: number };
  /** Which choices show as picked, where several can be. The arrows are left out then. */
  readonly isOn?: (index: number) => boolean;
  /** What is picked, in place of the picked name. Given where several can be picked. */
  readonly says?: string;
}) {
  const n = options.length;
  const step = (by: number) => onPick((Math.max(picked, 0) + by + n) % n);
  const steps = says === undefined;
  return (
    <View style={styles.set}>
      <View style={styles.heading}>
        {steps ? (
          <Arrow label={`Previous ${title.toLowerCase()}`} onPress={() => step(-1)} back />
        ) : null}
        <View style={styles.names}>
          <Text role="label" style={styles.title}>
            {title}
          </Text>
          <Text role="caption" style={styles.says}>
            {says ?? options[picked]?.label}
          </Text>
        </View>
        {steps ? <Arrow label={`Next ${title.toLowerCase()}`} onPress={() => step(1)} /> : null}
      </View>
      <View style={styles.choices} accessibilityRole="radiogroup" accessibilityLabel={title}>
        {options.map((option, index) => {
          const on = isOn(index);
          return (
            <Pressable
              key={option.label}
              accessibilityRole={steps ? 'radio' : 'checkbox'}
              accessibilityLabel={option.label}
              {...a11yState({ checked: on })}
              onPress={() => onPick(index)}
              style={[
                styles.choice,
                { width: size.w, height: size.h, borderRadius: option.round ? size.h / 2 : 16 },
                option.round ? styles.dot : styles.cell,
                on && (option.round ? styles.dotOn : styles.cellOn),
              ]}
            >
              {option.render(size)}
            </Pressable>
          );
        })}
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
  set: { gap: 8, paddingVertical: 8, paddingHorizontal: 8 },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  names: { minWidth: 160, alignItems: 'center' },
  title: { color: storybook.ink, fontSize: 17, fontWeight: '700' },
  says: { color: storybook.accent, fontWeight: '600', textAlign: 'center' },
  choices: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  choice: { overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  cell: { borderWidth: 2, borderColor: storybook.cellEdge, backgroundColor: storybook.cell },
  cellOn: {
    borderWidth: 3,
    borderColor: storybook.picked,
    backgroundColor: storybook.pickedWash,
    boxShadow: `0 0 10px ${storybook.pickedGlow}`,
  },
  dot: { borderWidth: 2, borderColor: storybook.swatchEdge },
  dotOn: {
    borderWidth: 3,
    borderColor: storybook.picked,
    boxShadow: `0 0 0 3px ${storybook.swatchRing}, 0 0 10px ${storybook.pickedGlow}`,
  },
  arrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: storybook.tabEdge,
    backgroundColor: storybook.tab,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevron: {
    width: 13,
    height: 13,
    borderColor: storybook.accent,
    borderLeftWidth: 3.5,
    borderBottomWidth: 3.5,
    borderRadius: 2,
  },
  chevronBack: { transform: [{ rotate: '45deg' }], marginLeft: 6 },
  chevronNext: { transform: [{ rotate: '-135deg' }], marginRight: 6 },
});
