import { Button, Heading, Stack, Surface, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function NotFound() {
  return (
    <Surface elevation="flat" radius="none" style={styles.screen}>
      <Screen.Screen options={{ title: 'Page not found' }} />
      <Stack gap="4" align="center">
        <Heading level="1" size="lg">
          This page drifted off to sleep
        </Heading>
        <Text role="body" tone="secondary" style={styles.center}>
          Let&apos;s head back to the start of the story.
        </Text>
        <Link href="/" asChild>
          <Button tone="accent">Back home</Button>
        </Link>
      </Stack>
    </Surface>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  center: { textAlign: 'center' },
});
