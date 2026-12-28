import { useController, useSuspense } from '@data-client/react';
import { Heading, Stack } from '@reactive/silk-native';
import { useRef, useState } from 'react';

import { finishReading } from '@/goals/goals';
import type { Book } from '@/reader/books';
import { getReaderSettings, nameSoundOf, saveReaderSettings } from '@/reader/settings';
import { pickedLine, withStoryPicks } from '@/reader/steps';
import { echoWaits } from '@/reading/echo';
import { useStoryteller } from '@/reading/useStoryteller';
import { countBookRead, countWordsMet } from '@/reading/vocab';
import { storyPages, storyVersion, withName } from '@/stories/starter/reading';
import { earnedBy, getStickers, type Earned } from '@/stickers/stickers';
import { Choices } from '@/ui/Choices';
import { PageTitle } from '@/ui/PageTitle';

import { LearnDone } from './LearnDone';
import { LearnPage } from './LearnPage';
import { learnLevels, type LevelId } from './levels';
import { LevelCard } from './LevelCard';
import { finishLevel, getLearning, savePlace } from './progress';
import { useEars } from './useEars';
import { hardWords, newWords } from './words';
import { WordQuiz } from './WordQuiz';

/** What shows: the levels to pick from, a page of one, its quiz, or its ending. */
type Place =
  | { readonly at: 'levels' }
  | { readonly at: 'page'; readonly level: LevelId; readonly page: number }
  | { readonly at: 'quiz'; readonly level: LevelId }
  | { readonly at: 'done'; readonly level: LevelId; readonly earned: Earned };

const waitText = { normal: 'Normal', longer: 'Longer' } as const;

/** Learning with one book: pick a level, then go through its pages. */
export function LearnBook({ book, name }: { readonly book: Book; readonly name: string }) {
  const { story } = book;
  const ctrl = useController();
  const settings = useSuspense(getReaderSettings);
  const learning = useSuspense(getLearning);
  const { reads } = useSuspense(getStickers);
  const [place, setPlace] = useState<Place>({ at: 'levels' });
  /** Pages the child said out loud since the level opened. */
  const aloudPages = useRef(0);
  const ears = useEars();
  useStoryteller('day', name, nameSoundOf(settings));

  // Nobody stops for the story's questions here: it goes on with its own answers.
  const picks = withStoryPicks(story, 0, []);
  const pages = storyPages(story, storyVersion(settings.grade, settings.words), name).map(
    (text, page) => {
      const line = pickedLine(story, page, picks);
      return line === undefined ? text : `${withName(line, name)} ${text}`;
    },
  );
  const fresh = newWords(pages, name);

  const showLevels = () => setPlace({ at: 'levels' });
  function start(level: LevelId) {
    if (level === 'few' || level === 'hard') void ears.wake();
    aloudPages.current = 0;
    const page = learning.placeIn(story.id, level);
    setPlace({ at: 'page', level, page: page < pages.length ? page : 0 });
  }
  function finish(level: LevelId) {
    void ctrl.fetch(finishLevel, { book: story.id, level });
    const reading = {
      story: story.id,
      pages: pages.length,
      aloudPages: aloudPages.current,
      canHear: true,
    };
    void ctrl.fetch(finishReading, reading);
    void ctrl.fetch(countBookRead);
    setPlace({ at: 'done', level, earned: earnedBy(reading, reads) });
  }
  /** The page is done, and whether the child said all of it out loud. */
  function turn(level: LevelId, page: number, saidIt: boolean) {
    void ctrl.fetch(countWordsMet, pages[page]!);
    if (saidIt) aloudPages.current += 1;
    if (page + 1 < pages.length) {
      void ctrl.fetch(savePlace, { book: story.id, level, page: page + 1 });
      setPlace({ at: 'page', level, page: page + 1 });
    } else if (level === 'quiz') setPlace({ at: 'quiz', level });
    else finish(level);
  }

  switch (place.at) {
    case 'page':
      return (
        <LearnPage
          key={`${place.level}-${place.page}`}
          title={story.title}
          name={name}
          level={place.level}
          picture={book.pictures[place.page]!}
          details={book.moving?.get(place.page + 1)}
          page={place.page}
          pages={pages}
          hard={hardWords(pages, name)[place.page]!}
          fresh={fresh.find(({ page }) => page === place.page)}
          wait={settings.echoWait}
          explained={settings.echoExplained}
          onExplained={() => void ctrl.fetch(saveReaderSettings, { echoExplained: true })}
          ears={ears}
          onDone={(saidIt) => turn(place.level, place.page, saidIt)}
          onStop={showLevels}
        />
      );
    case 'quiz':
      return (
        <WordQuiz
          book={story.id}
          words={fresh.map(({ base }) => base!)}
          onDone={() => finish(place.level)}
        />
      );
    case 'done':
      return (
        <LearnDone
          earned={place.earned}
          name={name}
          level={place.level}
          onLevel={start}
          onLevels={showLevels}
        />
      );
    case 'levels':
      return (
        <Stack gap="5">
          <PageTitle back="/learn" backLabel="Pick another book">
            {story.title}
          </PageTitle>
          <Heading level="2" size="md">
            How do you want to learn?
          </Heading>
          <Stack gap="3">
            {learnLevels.map((level, at) => (
              <LevelCard
                key={level.id}
                level={level}
                number={at + 1}
                done={learning.isDone(story.id, level.id)}
                // A very short or easy book may have no new words to quiz.
                disabled={level.id === 'quiz' && fresh.length === 0}
                page={learning.placeIn(story.id, level.id)}
                pages={pages.length}
                onPress={() => start(level.id)}
              />
            ))}
          </Stack>
          <Choices
            label="Time to answer"
            options={echoWaits.map((value) => ({ value, text: waitText[value] }))}
            value={settings.echoWait}
            onChange={(echoWait) => void ctrl.fetch(saveReaderSettings, { echoWait })}
          />
        </Stack>
      );
  }
}
