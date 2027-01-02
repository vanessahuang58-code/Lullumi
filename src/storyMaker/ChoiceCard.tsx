import { a11yState, Card, useTheme, type CardProps } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { brand, choiceCard } from '@/theme/palette';

const corner = 24;

/**
 * One answer to pick in the story maker: raised off the page with a faint
 * light round it, and brighter once picked.
 */
export function ChoiceCard({
  picked,
  padding,
  style,
  children,
  ...press
}: {
  readonly picked: boolean;
  /** How it shares its row with the other answers. */
  readonly style: StyleProp<ViewStyle>;
  readonly children: ReactNode;
} & Pick<CardProps, 'padding' | 'onPress' | 'disabled' | 'accessibilityLabel' | 'testID'>) {
  const look = choiceCard[useTheme().theme.colorScheme];
  return (
    <Card
      interactive="true"
      padding={padding}
      accessibilityRole="radio"
      {...a11yState({ checked: picked })}
      {...press}
      style={[
        styles.card,
        style,
        {
          borderColor: look.edge,
          backgroundImage: look.face,
          boxShadow: `${look.raised}, ${look.faint}`,
        },
        picked && {
          borderColor: brand.violet,
          backgroundImage: look.pickedFace,
          boxShadow: `${look.raised}, ${look.bright}`,
        },
      ]}
    >
      {children}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 2, borderRadius: corner },
});
