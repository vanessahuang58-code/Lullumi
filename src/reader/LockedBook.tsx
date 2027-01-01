import { useController } from '@data-client/react';
import { Button, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { useState } from 'react';

import { GrownUpQuestion } from '@/family/GrownUpQuestion';
import { openSpookyBook } from '@/stories/spooky';
import { NoticeCard } from '@/ui/Notice';

/**
 * What a child under 3rd grade finds in place of a spooky book, however they
 * got here: when it opens, the way to other books, and a way in for a grown-up.
 * It is one part of a page, which the screen brings.
 */
export function LockedBook({ id, title }: { readonly id: string; readonly title: string }) {
  const ctrl = useController();
  const [asking, setAsking] = useState(false);
  return (
    <>
      <Screen.Screen options={{ title }} />
      <NoticeCard
        level="1"
        heading="🔒 This one’s a bit spooky"
        text={`${title} opens when you’re in 3rd grade. Lots of other adventures are waiting for you right now!`}
        spoken={!asking}
      >
        {asking ? (
          <Stack gap="3">
            <GrownUpQuestion onPass={() => void ctrl.fetch(openSpookyBook, { book: id })} />
            <Text role="bodySm" tone="secondary">
              This opens only this book, and it stays open.
            </Text>
          </Stack>
        ) : (
          <>
            <Link href="/library" dismissTo asChild>
              <Button tone="accent" size="lg">
                📚 Find another book
              </Button>
            </Link>
            <Button variant="ghost" tone="neutral" size="sm" onPress={() => setAsking(true)}>
              Grown-ups: open this book
            </Button>
          </>
        )}
      </NoticeCard>
    </>
  );
}
