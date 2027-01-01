import { Button } from '@reactive/silk-native';
import type { ComponentProps } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { pickLight } from '@/theme/palette';

import { Livens } from './Livens';

/** A big button that is one of a few to pick from: calm, until it is pointed at. */
export function PickButton({
  wide = false,
  style,
  ...button
}: Omit<ComponentProps<typeof Button>, 'tone' | 'size' | 'style'> & {
  /** Fills its row. A wide button grows less. */
  readonly wide?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}) {
  return (
    <Livens
      light={pickLight}
      disabled={button.disabled}
      round={999}
      grow={wide ? 1.012 : undefined}
      style={wide && styles.wide}
    >
      <Button tone="accent" size="lg" {...button} style={[wide && styles.full, style]} />
    </Livens>
  );
}

const styles = StyleSheet.create({ wide: { flex: 1 }, full: { width: '100%' } });
