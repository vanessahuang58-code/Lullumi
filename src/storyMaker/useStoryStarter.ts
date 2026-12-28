import { useController, useSuspense } from '@data-client/react';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

import { isTrying } from '@/account/accounts';
import { getAccount } from '@/account/session';
import { daysVisited, getVisits } from '@/account/visits';
import { useToday } from '@/family/days';
import { getReaderSettings, saveReaderSettings } from '@/reader/settings';
import { useKindWords } from '@/safety/useKindWords';
import { stretchedGrade } from '@/words/grades';

import { getDailyLimit, perDayWithin, storiesLeft, whyNoStory } from './dailyLimit';
import { makeStory } from './endpoints';
import { planInWords, storyPlan } from './plan';
import { newSpark, sparkSwitches, type Spark } from './sparks';
import { extraStories, starsInWords, withExtra } from './stars';
import type { BookLength, StoryKind } from './types';

/** Why no story can be started right now. */
export type StoryStop = 'worry' | NonNullable<ReturnType<typeof whyNoStory>>;

export type StoryStarter = ReturnType<typeof useStoryStarter>;

/**
 * Starting a new story from a typed idea, for every screen that offers it:
 * checks the words, keeps to the day's limit, makes the story and opens it.
 */
export function useStoryStarter() {
  const ctrl = useController();
  const router = useRouter();
  const settings = useSuspense(getReaderSettings);
  const limit = useSuspense(getDailyLimit);
  const on = useToday();
  const account = useSuspense(getAccount);
  const trying = isTrying(account.signedIn);
  const plan = storyPlan(account, on);
  const days = daysVisited(useSuspense(getVisits), on);
  const most = withExtra(plan.most, days);
  const [idea, setIdea] = useState('');
  const [kind, setKind] = useState<StoryKind | undefined>(undefined);
  // The sparks seen since the last story, newest last; closing one keeps it for later.
  const [sparks, setSparks] = useState<readonly Spark[]>([]);
  const [sparkOpen, setSparkOpen] = useState(false);
  const spark = sparkOpen ? sparks.at(-1) : undefined;
  const switchesLeft = sparkSwitches - Math.max(0, sparks.length - 1);
  const kindWords = useKindWords({ text: idea, onText: setIdea, place: 'idea', listen: true });
  // "opened": the new story is showing; back here, the form is ready for another.
  const [status, setStatus] = useState<'ready' | 'making' | 'opened' | 'failed'>('ready');
  const making = status === 'making' || status === 'opened';
  // Whether this screen is showing: a story finished after the child left opens nowhere.
  const showing = useRef(true);
  // Back from the story it opened: ready to make another.
  useFocusEffect(
    useCallback(() => {
      showing.current = true;
      setStatus((now) => (now === 'opened' ? 'ready' : now));
      return () => {
        showing.current = false;
      };
    }, []),
  );

  async function makeFrom(storyIdea: string, storyKind: StoryKind | undefined, from?: Spark) {
    setStatus('making');
    try {
      const { made } = await ctrl.fetch(makeStory, {
        idea: storyIdea,
        ...(storyKind && { kind: storyKind }),
        ...(from && { spark: from }),
        mood: storyKind === 'bedtime' ? 'bedtime' : 'daytime',
        length: settings.bookLength,
        // Words the child is reading now: the parent's easier or harder setting counts.
        grade: stretchedGrade(settings.grade, settings.words),
      });
      if (from) {
        // It is told: the next story starts with an empty box and all its switches.
        setSparks([]);
        setSparkOpen(false);
        kindWords.startOver();
      }
      // The child went elsewhere while it was being made: it is saved, and they stay put.
      if (!showing.current) {
        setStatus('ready');
        return;
      }
      setStatus('opened');
      router.push({ pathname: '/make', params: { story: made.id } });
    } catch (error) {
      console.warn('Could not make a story', error);
      setStatus('failed');
      // It may be that another tab made the last story: ask how many are left.
      void ctrl.fetch(getDailyLimit);
    }
  }

  function switchSpark() {
    if (switchesLeft === 0) return;
    const seen = sparks.map((s) => s.premise);
    setSparks([...sparks, newSpark(kind, seen)]);
  }

  const left = storiesLeft(limit, { on, most });
  // Not when a grown-up's pick leaves no room for the extra story, or once it is made.
  const showStars =
    !trying &&
    perDayWithin(limit, plan.most + 1) > plan.most &&
    !(extraStories(days) && left === 0);

  let stop: StoryStop | undefined;
  if (making) stop = undefined;
  else if (kindWords.worry !== undefined) stop = 'worry';
  else stop = whyNoStory(limit, { on, most, trying });

  return {
    idea,
    changeIdea: kindWords.change,
    /** Whether Lumi has tucked away a word that isn't for stories. */
    tuckedAway: kindWords.tuckedAway,
    kind,
    pickKind: setKind,
    length: settings.bookLength,
    /** Kept for the next books too. */
    pickLength: (bookLength: BookLength) => void ctrl.fetch(saveReaderSettings, { bookLength }),
    /** The little idea the family is building on, if they asked for one. */
    spark,
    /** How many more times they may switch it. */
    switchesLeft,
    /** Shows a spark: the one they closed, or their first. */
    openSpark: () => {
      const last = sparks.at(-1);
      // A kind picked since then asks for a starter of that kind.
      if (!last || (kind && last.kind !== kind)) switchSpark();
      setSparkOpen(true);
    },
    switchSpark,
    closeSpark: () => setSparkOpen(false),
    making,
    failed: status === 'failed',
    /** New stories left today. */
    left,
    /** A new account's extra stories and when they end, unless a grown-up picked fewer. */
    welcome:
      plan.welcomeThrough && perDayWithin(limit, plan.most) === plan.most
        ? planInWords(plan)
        : undefined,
    stars: showStars ? starsInWords(days) : undefined,
    /** Whether the next story is the family's free one, before signing up. */
    free: trying,
    /** Set when a story can't be started now; `StoryStopCard` says why. */
    stop,
    /** Checks the idea and makes a story from it, unless it worried Lumi. */
    make: () => {
      const checked = kindWords.finish();
      if (!checked.worried) void makeFrom(checked.text, spark?.kind ?? kind, spark);
    },
    /** After a worry: a calm bedtime story from no idea, so nothing the child typed is in it. */
    makeCozy: () => {
      kindWords.startOver();
      void makeFrom('', 'bedtime');
    },
    /** After a worry: an empty box for a new idea. */
    startOver: kindWords.startOver,
  };
}
