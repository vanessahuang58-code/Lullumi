import { useSuspense } from '@data-client/react';
import {
  a11yState,
  Button,
  Card,
  Inline,
  Pressable,
  Stack,
  Text,
  useTheme,
} from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { MyHero } from '@/avatar/MyHero';
import { getReaderSettings } from '@/reader/settings';
import { GlowHeading } from '@/ui/GlowHeading';

const modes = [
  {
    id: 'fun',
    icon: '🎈',
    name: 'Just for fun',
    note: 'We read the stories. Your child just enjoys them.',
  },
  {
    id: 'little',
    icon: '🌱',
    name: 'A little learning',
    note: 'Tap words to learn them, and read a page out loud sometimes.',
    ours: true,
  },
  {
    id: 'learn',
    icon: '🎓',
    name: 'Learning',
    note: 'Your child reads every page out loud and practices new words.',
  },
] as const satisfies readonly {
  readonly id: string;
  readonly icon: string;
  readonly name: string;
  readonly note: string;
  readonly ours?: boolean;
}[];

/** The few choices a parent sees: a mode, Autopilot and bedtime. */
export function ParentControls() {
  const { name } = useSuspense(getReaderSettings);
  const [mode, setMode] = useState<string>('little');
  const [books, setBooks] = useState(3);
  const phone = useWindowDimensions().width < 640;
  const { accent, neutral } = useTheme().theme.semantic.color.tones;
  return (
    <Stack gap="5">
      <Inline gap="4" align="center" wrap="nowrap">
        <MyHero show="face" size={72} />
        <GlowHeading level="2" size="md">
          How should {name} read?
        </GlowHeading>
      </Inline>

      <Inline gap="3" wrap="wrap" align="stretch" accessibilityRole="radiogroup">
        {modes.map((each) => {
          const { id, icon, name: title, note } = each;
          const picked = id === mode;
          return (
            <Pressable
              key={id}
              accessibilityRole="radio"
              {...a11yState({ checked: picked })}
              onPress={() => setMode(id)}
              style={[
                styles.mode,
                phone && styles.row,
                { borderColor: picked ? accent.solid : neutral.border },
                picked && { backgroundColor: accent.subtle },
              ]}
            >
              <Text style={styles.icon}>{icon}</Text>
              <View style={phone ? styles.rowWords : styles.cardWords}>
                <Text role="headingSm" style={!phone && styles.center}>
                  {title}
                </Text>
                <Text role="body" tone="secondary" style={!phone && styles.center}>
                  {note}
                </Text>
                {'ours' in each ? (
                  <Text role="label" style={styles.ours}>
                    ⭐ Our pick
                  </Text>
                ) : null}
              </View>
              {picked ? <Text style={styles.check}>✅</Text> : null}
            </Pressable>
          );
        })}
      </Inline>

      <Card padding="4" radius="lg">
        <Stack gap="1">
          <Text role="headingSm">✨ Autopilot is on</Text>
          <Text role="body">
            {name} reads 1st grade words now. The words grow as {name} does.
          </Text>
        </Stack>
      </Card>

      <Card padding="4" radius="lg">
        <Stack gap="3">
          <Text role="headingSm">🌙 Bedtime</Text>
          <Inline justify="between" align="center" gap="3" wrap="nowrap">
            <Text role="body" style={styles.words}>
              Night starts at
            </Text>
            <Button tone="accent" variant="outline">
              7 pm
            </Button>
          </Inline>
          <Inline justify="between" align="center" gap="3" wrap="nowrap">
            <Text role="body" style={styles.words}>
              Day starts at
            </Text>
            <Button tone="accent" variant="outline">
              6 am
            </Button>
          </Inline>
          <Inline justify="between" align="center" gap="3" wrap="nowrap">
            <Text role="body" style={styles.words}>
              Books each night
            </Text>
            <Inline gap="2" align="center" wrap="nowrap">
              <Button tone="accent" variant="outline" onPress={() => setBooks(books - 1)}>
                −
              </Button>
              <Text role="headingLg" style={styles.count}>
                {String(books)}
              </Text>
              <Button tone="accent" variant="outline" onPress={() => setBooks(books + 1)}>
                +
              </Button>
            </Inline>
          </Inline>
        </Stack>
      </Card>

      <Inline justify="center">
        <Button variant="ghost" tone="neutral">
          Change the details
        </Button>
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  mode: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 180,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderRadius: 20,
  },
  row: { flexDirection: 'row', flexBasis: '100%', gap: 14, paddingHorizontal: 16 },
  rowWords: { flexShrink: 1, flexGrow: 1, gap: 2, paddingRight: 20 },
  cardWords: { flexGrow: 1, alignItems: 'center', gap: 6 },
  check: { position: 'absolute', top: 10, right: 12, fontSize: 18 },
  icon: { fontSize: 36, lineHeight: 46 },
  ours: { marginTop: 'auto', paddingTop: 6 },
  center: { textAlign: 'center' },
  words: { flexGrow: 1, flexShrink: 1 },
  count: { minWidth: 32, textAlign: 'center' },
});
