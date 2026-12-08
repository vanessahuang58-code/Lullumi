import { Heading, Stack, Surface, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { Logo } from '@/brand/Logo';

export function Home() {
  return (
    <Surface elevation="flat" radius="none" style={styles.screen}>
      <Stack gap="5" align="center">
        <Logo size={168} />
        <Stack gap="3" align="center">
          <Heading level="1" size="xl">
            Lullumi
          </Heading>
          <Text role="body" tone="secondary" measure="prose" style={styles.purpose}>
            Personalized, animated storybook adventures where your child is the hero.
          </Text>
        </Stack>
      </Stack>
    </Surface>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  purpose: { textAlign: 'center' },
});
