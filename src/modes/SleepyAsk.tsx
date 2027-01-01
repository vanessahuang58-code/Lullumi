import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import type { Language } from '@/language/language';
import { readerWords } from '@/reader/readerWords';
import { hush, say } from '@/reading/speech';

/**
 * "Are you tired yet? Let's continue tomorrow." Said aloud at the end of a
 * night story near the night's last one. Yes puts tonight's stories to sleep;
 * no just goes on, with no fuss.
 */
export function SleepyAsk({
  name,
  language,
  onSleepy,
  onNotYet,
}: {
  readonly name: string;
  readonly language: Language;
  readonly onSleepy: () => void;
  readonly onNotYet: () => void;
}) {
  const copy = readerWords[language];
  const [answer, setAnswer] = useState<'sleepy' | 'not yet' | undefined>(undefined);
  const ask = copy.tiredYet(name);

  useEffect(() => {
    say(ask, { language });
    return () => hush();
  }, [ask, language]);

  if (answer === 'not yet') return null;
  if (answer === 'sleepy') {
    return (
      <Stack gap="2" align="center">
        <Heading level="3" size="sm" style={styles.ask}>
          {copy.sweetDreams(name)}
        </Heading>
        <Text role="bodySm" tone="secondary" style={styles.center}>
          {copy.storiesTomorrow}
        </Text>
      </Stack>
    );
  }
  return (
    <Stack gap="3" align="center" style={styles.answers}>
      <Heading level="3" size="sm" style={styles.ask}>
        {ask}
      </Heading>
      <Inline gap="3" justify="center" wrap="wrap">
        <Button
          tone="accent"
          size="lg"
          onPress={() => {
            setAnswer('sleepy');
            onSleepy();
            say(`${copy.sweetDreams(name)} ${copy.storiesTomorrow}`, { language });
          }}
        >
          {copy.yesSleepy}
        </Button>
        <Button
          tone="accent"
          variant="soft"
          size="lg"
          onPress={() => {
            hush();
            setAnswer('not yet');
            onNotYet();
          }}
        >
          {copy.notYet}
        </Button>
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  // Plain lettering, not the display face: a child just learning to read reads this.
  ask: { fontSize: 22, lineHeight: 30, textAlign: 'center' },
  center: { textAlign: 'center' },
  answers: { width: '100%', maxWidth: 360 },
});
