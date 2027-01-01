import { a11yState, Pressable, Switch, Text } from '@reactive/silk-native';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { brand, playful } from '@/theme/palette';
import { useWide } from '@/ui/wide';

import { sky } from './sky';

interface Option<V> {
  readonly value: V;
  readonly text: string;
  /** What a screen reader says, when the text is short for something. */
  readonly label?: string;
}

/** Some answers to pick one from, side by side in one pill. */
export function Pick<V extends string>({
  label,
  options,
  value,
  onChange,
}: {
  readonly label: string;
  readonly options: readonly Option<V>[];
  readonly value: V;
  readonly onChange: (value: V) => void;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.pick}>
      {options.map((option) => {
        const picked = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            {...a11yState({ checked: picked })}
            onPress={() => onChange(option.value)}
            style={[styles.option, options.length > 5 && styles.narrow, picked && styles.picked]}
          >
            <Text style={[styles.optionWords, picked && styles.pickedWords]}>{option.text}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** A small number, or a time, to turn up or down. */
export function Count({
  label,
  value,
  min,
  max,
  step = 1,
  say = String,
  disabled = false,
  onChange,
}: {
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly step?: number;
  /** The value as people say it, such as "7:30 pm". */
  readonly say?: (value: number) => string;
  readonly disabled?: boolean;
  readonly onChange: (value: number) => void;
}) {
  const button = (sign: string, name: string, next: number) => {
    const off = disabled || next < min || next > max;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name}: ${label}`}
        disabled={off}
        onPress={() => onChange(next)}
        style={[styles.step, off && styles.off]}
      >
        <Text style={styles.stepWords}>{sign}</Text>
      </Pressable>
    );
  };
  return (
    <View style={styles.count}>
      {button('−', 'Less', value - step)}
      <Text accessibilityLiveRegion="polite" style={[styles.number, disabled && styles.off]}>
        {say(value)}
      </Text>
      {button('+', 'More', value + step)}
    </View>
  );
}

/** A setting's name, and what it does. */
export function Label({ label, help }: { readonly label: string; readonly help?: string }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      {help ? <Text style={styles.help}>{help}</Text> : null}
    </>
  );
}

/** One setting: its name and what it does, with its control beside it, or under it on a phone when wide. */
export function Row({
  label,
  help,
  under = false,
  children,
}: {
  readonly label: string;
  readonly help?: string;
  /** The control needs a phone's whole width. */
  readonly under?: boolean;
  readonly children?: ReactNode;
}) {
  const below = !useWide() && under;
  return (
    <View style={[styles.divided, styles.setting, below && styles.under]}>
      <View style={[styles.words, below && styles.whole]}>
        <Label label={label} help={help} />
      </View>
      {children}
    </View>
  );
}

/** A setting that is on or off. */
export function SwitchRow({
  label,
  help,
  checked,
  disabled = false,
  onChange,
}: {
  readonly label: string;
  readonly help?: string;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  return (
    <Row label={label} help={help}>
      <Switch
        accessibilityLabel={label}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onChange}
      />
    </Row>
  );
}

/** A setting that says what it is now, and opens to change. */
export function OpenRow({
  label,
  help,
  value,
  startOpen = false,
  children,
}: {
  readonly label: string;
  readonly help?: string;
  /** What it is now. */
  readonly value: string;
  readonly startOpen?: boolean;
  readonly children: ReactNode;
}) {
  const [open, setOpen] = useState(startOpen);
  return (
    <View style={styles.divided}>
      <Pressable
        accessibilityRole="button"
        {...a11yState({ expanded: open })}
        onPress={() => setOpen(!open)}
        style={styles.opener}
      >
        <View style={styles.nameAndValue}>
          <View style={styles.name}>
            <Label label={label} help={help} />
          </View>
          <Text style={styles.value}>{value}</Text>
        </View>
        <Text aria-hidden style={[styles.value, open && styles.turned]}>
          ›
        </Text>
      </Pressable>
      {open ? <View style={styles.inside}>{children}</View> : null}
    </View>
  );
}

/** Settings that belong together, on one pane of glass. */
export function Group({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <View style={styles.group}>
      <Text accessibilityRole="header" aria-level={2} style={styles.groupTitle}>
        {title}
      </Text>
      <View style={styles.pane}>{children}</View>
    </View>
  );
}

/** How far titles sit in from the page's edge, clear of the side menu's tab on a phone. */
export const titleInset = 16;

const styles = StyleSheet.create({
  group: { gap: 10 },
  groupTitle: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 700,
    color: sky.words,
    marginLeft: titleInset,
  },
  pane: {
    overflow: 'hidden',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: sky.line,
    backgroundColor: sky.glass,
    paddingHorizontal: 22,
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
  },
  divided: {
    // Hides the last one's line under the pane's edge.
    marginBottom: -1,
    borderBottomWidth: 1,
    borderBottomColor: sky.line,
  },
  setting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    minHeight: 64,
    paddingVertical: 12,
  },
  under: { flexWrap: 'wrap', gap: 10 },
  whole: { flexBasis: '100%' },
  words: { flex: 1 },
  opener: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 64,
    paddingVertical: 12,
  },
  // A long value goes under the name instead of squeezing it.
  nameAndValue: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 10,
  },
  name: { flexGrow: 1, flexShrink: 1, flexBasis: 130 },
  inside: { gap: 14, paddingBottom: 18 },
  turned: { transform: [{ rotate: '90deg' }] },
  label: { fontSize: 18, lineHeight: 25, fontWeight: 600, color: brand.moonlight },
  help: { fontSize: 16, lineHeight: 23, color: sky.quiet },
  value: { flexShrink: 1, fontSize: 18, lineHeight: 25, fontWeight: 600, color: sky.now },
  pick: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    flexWrap: 'wrap',
    maxWidth: '100%',
    padding: 4,
    borderRadius: 26,
    backgroundColor: 'rgba(8, 6, 32, 0.6)',
  },
  option: {
    flexShrink: 1,
    minWidth: 40,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 22,
  },
  // All the school grades fit in one row on most phones.
  narrow: { minWidth: 38, paddingHorizontal: 6 },
  picked: { backgroundColor: '#6f63cf' },
  optionWords: { fontSize: 15, lineHeight: 22, textAlign: 'center', color: sky.quiet },
  pickedWords: { color: '#ffffff', fontWeight: 700 },
  count: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  step: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(120, 108, 220, 0.35)',
  },
  off: { opacity: 0.4 },
  stepWords: { fontSize: 24, lineHeight: 28, color: brand.moonlight },
  number: {
    minWidth: 24,
    textAlign: 'center',
    fontFamily: playful,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 600,
    color: brand.moonlight,
  },
});
