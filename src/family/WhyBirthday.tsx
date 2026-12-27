import { Button, Card, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';

/** What Lullumi does with a child's birth month and year, in words for a parent. */
export const whyBirthday = [
  'We use it to guess your child’s school grade, so stories use words they can read. You can change the grade if it’s not right.',
  'It stays on this device. It isn’t sent to us or kept with your account.',
  'We ask only for the month and year, never the day, so we know as little as we need.',
] as const;

/** A "Why we ask" link under the birthday that opens a short explanation. */
export function WhyBirthday() {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="2" align="start">
      <Button
        variant="ghost"
        tone="accent"
        size="sm"
        onPress={() => setOpen(!open)}
        accessibilityState={{ expanded: open }}
      >
        ⓘ Why we ask for birth month and year
      </Button>
      {open ? (
        <Card padding="4" radius="lg" testID="why-birthday">
          <Stack gap="2">
            {whyBirthday.map((line) => (
              <Text key={line} role="bodySm">
                {line}
              </Text>
            ))}
          </Stack>
        </Card>
      ) : null}
    </Stack>
  );
}
