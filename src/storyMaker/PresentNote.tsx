import { a11yState, Popover, Text } from '@reactive/silk-native';
import { useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, type View } from 'react-native';

import { reward } from '@/theme/palette';

/**
 * A present whose words pop out like a message when it is tapped, and go away
 * with a tap anywhere else (Vanessa, 12-31). Pointing at it only makes it glow,
 * as everything clickable does.
 */
export function PresentNote({
  label,
  children,
}: {
  /** What it is about, for screen readers: "About: your stories". */
  readonly label: string;
  readonly children: string;
}) {
  const present = useRef<ComponentRef<typeof View>>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        ref={present}
        accessibilityRole="button"
        accessibilityLabel={label}
        {...a11yState({ expanded: open })}
        onPress={() => setOpen(!open)}
        style={styles.present}
      >
        <Text role="headingLg" accessible={false}>
          🎁
        </Text>
      </Pressable>
      <Popover.Root open={open} onOpenChange={setOpen} anchor={present}>
        <Popover.Content
          role="dialog"
          accessibilityLabel={label}
          sideOffset={10}
          style={styles.message}
        >
          <Text role="body">{children}</Text>
        </Popover.Content>
      </Popover.Root>
    </>
  );
}

const styles = StyleSheet.create({
  present: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    maxWidth: 300,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: reward.star,
  },
});
