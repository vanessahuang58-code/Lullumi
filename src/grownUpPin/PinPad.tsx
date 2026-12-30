import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';

import { pinLength } from './pin';

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', 'none'] as const;

/**
 * Four dots and a number pad for a PIN. The digits are never shown: each one
 * lights a dot. On a computer the number keys work too. `onComplete` gets the
 * fourth digit's PIN, and the dots empty for the next try.
 */
export function PinPad({
  label,
  disabled = false,
  onComplete,
}: {
  /** What to type, read out with the dots. */
  readonly label: string;
  readonly disabled?: boolean;
  readonly onComplete: (pin: string) => void;
}) {
  const [typed, setTyped] = useState('');

  function press(key: string) {
    if (disabled) return;
    if (key === 'back') return setTyped((t) => t.slice(0, -1));
    if (!/^[0-9]$/.test(key)) return;
    const next = typed + key;
    if (next.length < pinLength) return setTyped(next);
    setTyped('');
    onComplete(next);
  }

  // Number keys and Backspace on a computer's keyboard.
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    // Typing in a box elsewhere on the page isn't for the PIN.
    const target = event.target as { tagName?: string; isContentEditable?: boolean } | null;
    if (target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? ''))
      return;
    if (event.key === 'Backspace') press('back');
    else if (/^[0-9]$/.test(event.key)) press(event.key);
    else return;
    event.preventDefault();
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event);
    globalThis.addEventListener?.('keydown', listen);
    return () => globalThis.removeEventListener?.('keydown', listen);
  }, []);

  return (
    <Stack gap="4" align="center">
      <Text role="label" style={styles.label}>
        {label}
      </Text>
      <View
        accessible
        accessibilityRole="text"
        accessibilityLabel={`${typed.length} of ${pinLength} digits typed`}
        style={styles.dots}
        testID="pin-dots"
      >
        {Array.from({ length: pinLength }, (_, i) => (
          <View key={i} style={[styles.dot, i < typed.length && styles.dotOn]} />
        ))}
      </View>
      <View style={styles.pad}>
        {keys.map((key) =>
          key === 'none' ? (
            <View key={key} style={styles.key} />
          ) : (
            <View key={key} style={styles.key}>
              <Button
                variant={key === 'back' ? 'ghost' : 'soft'}
                tone={key === 'back' ? 'neutral' : 'accent'}
                size="lg"
                disabled={disabled || (key === 'back' && typed === '')}
                accessibilityLabel={key === 'back' ? 'Delete the last digit' : key}
                onPress={() => press(key)}
                style={styles.keyButton}
              >
                {key === 'back' ? '⌫' : key}
              </Button>
            </View>
          ),
        )}
      </View>
    </Stack>
  );
}

/** A short line under the pad, such as "Not quite" or how long to wait. */
export function PinNote({ children }: { readonly children: string }) {
  return (
    <Inline justify="center">
      <Text role="bodySm" tone="secondary" style={styles.center} accessibilityLiveRegion="polite">
        {children}
      </Text>
    </Inline>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  label: { fontSize: 20, lineHeight: 28, textAlign: 'center' },
  dots: { flexDirection: 'row', gap: 18, paddingVertical: 4 },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: brand.violet,
  },
  dotOn: { backgroundColor: brand.violet },
  pad: { flexDirection: 'row', flexWrap: 'wrap', width: 252, gap: 12 },
  key: { width: 76, height: 60 },
  keyButton: { width: 76, height: 60, justifyContent: 'center', alignItems: 'center' },
});
