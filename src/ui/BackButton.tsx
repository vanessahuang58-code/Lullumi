import { Button, type ButtonProps } from '@reactive/silk-native';
import type { Href } from 'expo-router';

import { useGoBack } from './useGoBack';

/** The arrow that goes to the page the family was just on. */
export function BackButton({
  fallback = '/',
  onBack,
  label = 'Back',
  style,
}: {
  /** Where it goes when this page was opened directly. */
  readonly fallback?: Href;
  /** Goes to the screen before this one, when both are on the same page. */
  readonly onBack?: (() => void) | undefined;
  /** What screen readers say. */
  readonly label?: string;
  readonly style?: ButtonProps['style'];
}) {
  const goBack = useGoBack(fallback, onBack);
  return (
    <Button
      variant="ghost"
      tone="neutral"
      size="lg"
      accessibilityLabel={label}
      style={style}
      onPress={goBack}
    >
      ←
    </Button>
  );
}
