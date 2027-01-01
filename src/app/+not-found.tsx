import { Button } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';

import { Notice } from '@/ui/Notice';

export default function NotFound() {
  return (
    <>
      <Screen.Screen options={{ title: 'Page not found' }} />
      <Notice
        heading="This page drifted off to sleep"
        text="Let’s head back to the start of the story."
      >
        <Link href="/" asChild>
          <Button tone="accent">Back home</Button>
        </Link>
      </Notice>
    </>
  );
}
