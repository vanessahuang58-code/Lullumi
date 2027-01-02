import { a11yState, Popover, Stack, Text } from '@reactive/silk-native';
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
  notes,
}: {
  /** What it is about, for screen readers: "About: your stories". */
  readonly label: string;
  /** Each on a line of its own. */
  readonly notes: readonly string[];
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
          <Stack gap="3" style={styles.words}>
            {notes.map((note) => (
              <Text key={note} role="body">
                {note}
              </Text>
            ))}
          </Stack>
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
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: reward.star,
  },
  words: { paddingVertical: 6, paddingHorizontal: 8 },
});
