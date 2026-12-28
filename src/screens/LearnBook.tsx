import { Button, Inline, Stack, Text, useTheme } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Stack as Screen } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import picture from '@/assets/books/fox-cub-who-followed-the-moon/page-03.webp';
import lumi from '@/assets/games/hosts/lumi.webp';
import { GlowFrame } from '@/games/GlowFrame';
import { Host } from '@/games/Host';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { useWide } from '@/ui/wide';

const said = 'Tansy walked across the meadow,';
const now = 'through the tall, wet grass.';
const later = 'She looked back. And the moon walked too.';

/** A picture of learning with a book: the storyteller says a bit, then the child does. */
export function LearnBook() {
  const phone = !useWide();
  const { accent } = useTheme().theme.semantic.color.tones;
  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Learn with a book' }} />
      <Glass>
        <Stack gap="4">
          <PageTitle back="/arcade" backLabel="Back to the arcade">
            Learn with a book
          </PageTitle>
          <Host
            host={{ name: 'Lumi', picture: lumi, ask: '' }}
            says="I say a little bit, then you say it!"
          />
          <GlowFrame>
            <View style={phone ? styles.stacked : styles.beside}>
              <Image
                source={picture}
                contentFit="cover"
                style={phone ? styles.wide : styles.side}
              />
              <View style={[styles.words, !phone && styles.half]}>
                <Text style={styles.story}>
                  <Text style={[styles.story, styles.said]}>{said} </Text>
                  <Text style={[styles.story, styles.now, { backgroundColor: accent.solid }]}>
                    {now}
                  </Text>
                  <Text style={[styles.story, styles.later]}> {later}</Text>
                </Text>
                <Stack gap="3" align="center">
                  <Text role="heading">🎤 Your turn!</Text>
                  <View style={styles.bar}>
                    <View style={[styles.filled, { backgroundColor: accent.solid }]} />
                  </View>
                  <Inline gap="3" justify="center" wrap="wrap">
                    <Button tone="accent" size="lg">
                      ✓ I said it!
                    </Button>
                    <Button tone="accent" variant="soft" size="lg">
                      🔊 Hear it again
                    </Button>
                    <Button tone="neutral" variant="ghost" size="lg">
                      Stop
                    </Button>
                  </Inline>
                  <Text role="bodySm" tone="secondary" style={styles.center}>
                    Your voice stays on this device, and the sound is thrown away right after.
                  </Text>
                </Stack>
              </View>
            </View>
          </GlowFrame>
        </Stack>
      </Glass>
    </SkyPage>
  );
}

const styles = StyleSheet.create({
  stacked: { gap: 16 },
  beside: { flexDirection: 'row', gap: 24, alignItems: 'center' },
  half: { flex: 1 },
  wide: { width: '100%', aspectRatio: 1.3, borderRadius: 16 },
  side: { width: '46%', aspectRatio: 1, borderRadius: 16 },
  words: { gap: 28 },
  story: { fontSize: 26, lineHeight: 42 },
  said: { color: '#ffe9a8' },
  now: { color: '#ffffff', borderRadius: 8, fontWeight: '800' },
  later: { color: '#a9a6cf' },
  bar: {
    width: '80%',
    maxWidth: 320,
    height: 14,
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: 'rgba(170, 190, 255, 0.25)',
  },
  filled: { width: '60%', height: '100%', borderRadius: 7 },
  center: { textAlign: 'center' },
});
