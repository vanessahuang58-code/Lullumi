import { useController, useSuspense } from '@data-client/react';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

import { isTrying } from '@/account/accounts';
import { agreedToOlderPromise, agreedToToday } from '@/account/promiseOk';
import { getAccount } from '@/account/session';
import { useToday } from '@/family/days';
import { getFamilyProfile } from '@/family/profile';
import { useTimeOfDay } from '@/modes/useMode';
import { bookLengthOf, getReaderSettings, saveReaderSettings } from '@/reader/settings';
import { useKindWords } from '@/safety/useKindWords';
import { getStreak } from '@/streak/streak';
import { stretchedGrade } from '@/words/grades';

import { getDailyLimit, perDayWithin, storiesLeft, whyNoStory } from './dailyLimit';
import { makeStory, makeTrueBook, type TrueBookInput } from './endpoints';
import { surpriseKind } from './kindHints';
import { planInWords, storyPlan } from './plan';
import { newSpark, moreSparks, type Spark } from './sparks';
import type { BookLength, KindChoice, StoryKind } from './types';
import { useSpokenIdea } from './useSpokenIdea';

/** Why no story can be started right now. */
export type StoryStop = 'worry' | NonNullable<ReturnType<typeof whyNoStory>>;

export type StoryStarter = ReturnType<typeof useStoryStarter>;

/**
 * Starting a new story from a typed idea, or a true book, for every screen that
 * offers it: checks the words, keeps to the day's limit, makes the book and opens it.
 */
export function useStoryStarter() {
  const ctrl = useController();
  const router = useRouter();
  const settings = useSuspense(getReaderSettings);
  const limit = useSuspense(getDailyLimit);
  const on = useToday();
  const account = useSuspense(getAccount);
  const family = useSuspense(getFamilyProfile);
  const trying = isTrying(account.signedIn);
  const plan = storyPlan(account, on);
  const { extra } = useSuspense(getStreak);
  const most = plan.most + (extra ? 1 : 0);
  const [idea, setIdea] = useState('');
  const [kindChoice, setKindChoice] = useState<KindChoice | undefined>(undefined);
  const kind = kindChoice === 'surprise' ? undefined : kindChoice;
  // The sparks seen since the last story, newest last, to compare; closing them keeps them.
  const [sparks, setSparks] = useState<readonly Spark[]>([]);
  const [pickedSpark, setPickedSpark] = useState<Spark | undefined>(undefined);
  const [sparkOpen, setSparkOpen] = useState(false);
  const spark = sparkOpen ? pickedSpark : undefined;
  const sparksLeft = moreSparks - Math.max(0, sparks.length - 1);
  const kindWords = useKindWords({ text: idea, onText: setIdea, place: 'idea', listen: true });
  const { mode: time } = useTimeOfDay();
  // Set while the family is asked whether an empty box should bring a surprise story.
  const [surprise, setSurprise] = useState<
    { readonly pictureStyle?: number; readonly kind?: StoryKind } | undefined
  >();
  const spoken = useSpokenIdea({ idea, onSaid: kindWords.said });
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

  /** Makes a book with `make`, whatever kind it is, then opens it. */
  async function open(make: () => Promise<{ readonly made: { readonly id: string } }>) {
    setStatus('making');
    try {
      const { made } = await make();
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

  const makeFrom = (
    storyIdea: string,
    storyKind: StoryKind | undefined,
    { pictureStyle, from }: { readonly pictureStyle?: number; readonly from?: Spark } = {},
  ) =>
    open(async () => {
      const result = await ctrl.fetch(makeStory, {
        idea: storyIdea,
        ...(storyKind && { kind: storyKind }),
        ...(from && { spark: from }),
        ...(pictureStyle !== undefined && { pictureStyle }),
        time,
        mood: storyKind === 'bedtime' ? 'bedtime' : 'daytime',
        length: bookLengthOf(settings),
        // Words the child is reading now: the parent's easier or harder setting counts.
        grade: stretchedGrade(settings.grade, settings.words),
      });
      if (from) {
        // It is told: the next story starts with an empty box and all its tries.
        setSparks([]);
        setPickedSpark(undefined);
        setSparkOpen(false);
        kindWords.startOver();
      }
      return result;
    });

  function anotherSpark() {
    if (sparksLeft === 0) return;
    const next = newSpark(kind, sparks);
    setSparks([...sparks, next]);
    setPickedSpark(next);
  }

  const left = storiesLeft(limit, { on, most });

  let stop: StoryStop | undefined;
  if (making) stop = undefined;
  else if (kindWords.worry !== undefined) stop = 'worry';
  else stop = whyNoStory(limit, { on, most, trying });

  return {
    idea,
    changeIdea: kindWords.change,
    /** Saying the idea out loud instead of typing it. */
    spoken,
    /** Whether Lumi has tucked away a word that isn't for stories. */
    tuckedAway: kindWords.tuckedAway,
    /** The kind of story, once it is known: a surprise isn't until the story is made. */
    kind,
    kindChoice,
    pickKind: setKindChoice,
    length: bookLengthOf(settings),
    /** Kept for the next books too. */
    pickLength: (bookLength: BookLength) => void ctrl.fetch(saveReaderSettings, { bookLength }),
    /** The little idea the family is building on, if they asked for one. */
    spark,
    /** Every one they have seen for this story, newest last, to compare. */
    sparks,
    pickSpark: setPickedSpark,
    /** How many more they may ask for. */
    sparksLeft,
    /** Shows the sparks: the ones they closed, or their first. */
    openSpark: () => {
      // A kind picked since then asks for a starter of that kind: one they had, or a new one.
      if (!pickedSpark || (kind && pickedSpark.kind !== kind)) {
        const had = sparks.filter((s) => s.kind === kind).at(-1);
        if (had) setPickedSpark(had);
        else anotherSpark();
      }
      setSparkOpen(true);
    },
    anotherSpark,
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
    /** Whether one of them is the extra a full sky of stars brought. */
    extra: extra && !trying && perDayWithin(limit, most) > plan.most && left > 0,
    /** Whether the next story is the family's free one, before signing up. */
    free: trying,
    /**
     * Whether a grown-up has agreed to a privacy promise. After an earlier one, nothing is painted
     * until they read and agree to today's.
     */
    asked: agreedToToday(family, account) || agreedToOlderPromise(family, account),
    /** Set when a story can't be started now; `StoryStopCard` says why. */
    stop,
    /** Checks the idea and makes a story from it, unless it worried Lumi; asks first when there is none. */
    make: (pictureStyle?: number) => {
      const checked = kindWords.finish();
      if (checked.worried) return;
      const asked = kindChoice === 'surprise' ? surpriseKind(checked.text) : kind;
      const wanted = { pictureStyle, kind: spark?.kind ?? asked };
      if (!spark && checked.text.trim() === '') setSurprise(wanted);
      else void makeFrom(checked.text, wanted.kind, { pictureStyle, from: spark });
    },
    /** Set while asking whether a story from no idea is fine. */
    surprise: surprise && {
      yes: () => {
        setSurprise(undefined);
        void makeFrom('', surprise.kind, surprise);
      },
      no: () => setSurprise(undefined),
    },
    /** Checks what the child typed and makes a true book, unless it worried Lumi. */
    makeTrue: (book: Omit<TrueBookInput, 'time'>) => {
      if (!kindWords.finish().worried) void open(() => ctrl.fetch(makeTrueBook, { ...book, time }));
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
