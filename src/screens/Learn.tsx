import { useController, useSuspense } from '@data-client/react';
import { Button, Stack } from '@reactive/silk-native';
import { Stack as Screen, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import lumi from '@/assets/games/hosts/lumi.webp';
import { Host } from '@/games/Host';
import { LearnBook } from '@/learn/LearnBook';
import { getBook } from '@/reader/books';
import { LockedBook } from '@/reader/LockedBook';
import { getReaderSettings, nameMaxLength, saveReaderSettings } from '@/reader/settings';
import { NameBox } from '@/safety/NameBox';
import { useKindWords } from '@/safety/useKindWords';
import { shelfList, shelfNames, shelfOf, stories } from '@/stories/catalog';
import { ShelfRow } from '@/stories/ShelfRow';
import { useLocked } from '@/stories/useLocked';
import { Glass } from '@/ui/Glass';
import { Loaded } from '@/ui/Loaded';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';

/**
 * Learn with a book: the library's own books, as a game with levels. The book
 * is named in the address (`?book=`); without one, the child picks it here.
 */
export function Learn() {
  const { book } = useLocalSearchParams<{ book?: string }>();
  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Learn with a book' }} />
      <Loaded text="Opening the books…">
        {typeof book === 'string' ? <OpenBook key={book} id={book} /> : <PickBook />}
      </Loaded>
    </SkyPage>
  );
}

function PickBook() {
  return (
    <Glass>
      <Stack gap="5">
        <PageTitle back="/arcade" backLabel="Back to the arcade">
          Learn with a book
        </PageTitle>
        <Host
          host={{ name: 'Lumi', picture: lumi, ask: '' }}
          says="Pick a book you love. We will learn its words together!"
        />
        {shelfList.map((name) => (
          <ShelfRow
            key={name}
            name={shelfNames[name]}
            books={stories
              .filter((story) => shelfOf(story) === name)
              .map((story) => ({
                story,
                href: { pathname: '/learn', params: { book: story.id } },
              }))}
          />
        ))}
      </Stack>
    </Glass>
  );
}

function OpenBook({ id }: { readonly id: string }) {
  // Listening, word meanings and the storyteller know English words only.
  const book = useSuspense(getBook, { book: id, language: 'en' });
  const { name } = useSuspense(getReaderSettings);
  const locked = useLocked();
  if (!book) return <PickBook />;
  if (locked(id)) return <LockedBook id={id} title={book.story.title} />;
  return <Glass>{name === '' ? <WhoLearns /> : <LearnBook book={book} name={name} />}</Glass>;
}

/** Asks for the child's name, which the stories use, if setup hasn't yet. */
function WhoLearns() {
  const ctrl = useController();
  const [name, setName] = useState('');
  const kindWords = useKindWords({ text: name, onText: setName, place: 'name', listen: true });
  return (
    <Stack gap="4">
      <PageTitle back="/learn" backLabel="Pick another book">
        Learn with a book
      </PageTitle>
      <NameBox
        label="Who is learning today?"
        name={name}
        kindWords={kindWords}
        placeholder="Child's name"
        maxLength={nameMaxLength}
      />
      <Button
        tone="accent"
        size="lg"
        disabled={name.trim() === ''}
        onPress={() => {
          const { worried, text } = kindWords.finish();
          if (!worried && text.trim()) void ctrl.fetch(saveReaderSettings, { name: text.trim() });
        }}
      >
        Start
      </Button>
    </Stack>
  );
}
