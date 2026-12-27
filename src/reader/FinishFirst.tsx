import { useController } from '@data-client/react';
import { Button, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { PaintedFriend } from '@/avatar/PaintedFriend';
import { GrownUpQuestion } from '@/family/GrownUpQuestion';
import type { Language } from '@/language/language';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { Image } from '@/ui/Image';
import { SkyPage } from '@/ui/Page';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkLink } from '@/ui/SparkLink';

import type { LeftBook } from './openBook';
import { readerWords } from './readerWords';
import { letGoOfOpenBook } from './settings';

/**
 * In place of a new book's cover while another book is partway read: its
 * cover, and the way back to its page. A grown-up can open the new one instead.
 */
export function FinishFirst({
  book,
  language,
}: {
  readonly book: LeftBook;
  readonly language: Language;
}) {
  const copy = readerWords[language];
  const ctrl = useController();
  const [asking, setAsking] = useState(false);
  const waits = copy.waitsAt(book.title, book.page);
  return (
    <SkyPage>
      <Glass>
        <Stack gap="4" align="center">
          <PaintedFriend pet="fox" label="Lumi the fox" size={90} />
          <GlowHeading level="1" size="lg" style={styles.center}>
            {copy.finishFirst}
          </GlowHeading>
          <Link href={book.href} replace asChild>
            <Pressable accessibilityRole="link" accessibilityLabel={copy.keepReading}>
              <Image source={book.cover} style={styles.cover} accessible={false} alt="" />
            </Pressable>
          </Link>
          <Inline gap="3" align="center" justify="center" wrap="nowrap">
            <Text role="body" style={[styles.center, styles.shrink]}>
              {waits}
            </Text>
            <ReadToMe
              size="small"
              language={language}
              text={`${copy.finishFirst} ${waits}`}
              label={copy.readItToMe}
            />
          </Inline>
          <Inline justify="center">
            <SparkLink href={book.href}>{copy.keepReading}</SparkLink>
          </Inline>
          {asking ? (
            <GrownUpQuestion onPass={() => void ctrl.fetch(letGoOfOpenBook)} />
          ) : (
            <Inline justify="center">
              <Button variant="ghost" tone="neutral" size="md" onPress={() => setAsking(true)}>
                {copy.letThemSwap}
              </Button>
            </Inline>
          )}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
  cover: { width: 150, aspectRatio: 3 / 4, borderRadius: 18 },
});
