import { useController, useSuspense } from '@data-client/react';
import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Input,
  Stack,
  Text,
  Tooltip,
} from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { isTrying } from '@/account/accounts';
import { PromiseUpdate } from '@/account/PromiseUpdate';
import { accountsReady, deleteAccount, getAccount, logOut, type Account } from '@/account/session';
import { daysVisited, getVisits } from '@/account/visits';
import { useToday } from '@/family/days';
import { MyHero } from '@/avatar/MyHero';
import { getLanguage, languageNames, languages, setLanguage } from '@/language/language';
import { ModeSettingsPanel } from '@/modes/ModeSettingsPanel';
import {
  clearSafetyNotes,
  getSafetyLog,
  isUnseen,
  markSafetySeen,
  needsGrownUp,
  unseenNotes,
  type SafetyNote,
  type SafetyPlace,
} from '@/safety/safetyNotes';
import { useGrownUpQuestion } from '@/family/useGrownUpQuestion';
import {
  getReaderSettings,
  nameMaxLength,
  saveReaderSettings,
  type ChildSettings,
} from '@/reader/settings';
import { stretchAvailable, stretchFor } from '@/stories/starter/reading';
import { getDailyLimit, madeOn, perDayWithin, setPerDay } from '@/storyMaker/dailyLimit';
import { planInWords, storyPlan } from '@/storyMaker/plan';
import { mostExtra, starsToLight, withExtra } from '@/storyMaker/stars';
import { starsOn } from '@/storyMaker/starsOn';
import { Choices } from '@/ui/Choices';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { useHydrated } from '@/ui/useHydrated';
import { saveFailedMessage, useSubmit } from '@/ui/useSubmit';
import { Waiting } from '@/ui/Waiting';
import { schoolGradeLabels, schoolGrades, wordStretches, wordStretchLabels } from '@/words/grades';

const opening = 'Opening the grown-ups area…';
/** How long the second tap that clears the notes may wait. */
const confirmMs = 4000;

/**
 * The grown-ups area: the parent's account, the child's name, grade and
 * character, the books' language, Day and Night, how many new stories a day, and
 * safety notes from the story maker, behind a quick question a young child can't
 * answer.
 */
export function GrownUps() {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  return (
    <SkyPage>
      <Screen.Screen options={{ title: 'For grown-ups' }} />
      <Glass>
        <Stack gap="5">
          <PageTitle replace>🔒 For grown-ups</PageTitle>
          {/* The question is random, so it waits for the page to run. */}
          {!hydrated ? (
            <Waiting text={opening} />
          ) : open ? (
            <Suspense fallback={<Waiting text={opening} />}>
              <Stack gap="6">
                <PromiseUpdate />
                <YourAccount />
                <YourChild />
                <BookLanguage />
                <DayAndNight />
                <StoriesPerDay />
                <SafetyNotes />
              </Stack>
            </Suspense>
          ) : (
            <GrownUpQuestion onPass={() => setOpen(true)} />
          )}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

function GrownUpQuestion({ onPass }: { readonly onPass: () => void }) {
  const { question, answer, setAnswer, wrong, check } = useGrownUpQuestion(onPass);

  return (
    <Stack gap="3">
      <Text role="label" nativeID="grown-up-question">
        Grown-ups only: what is {question}?
      </Text>
      <Inline gap="3" align="center" wrap="wrap">
        <Input
          size="lg"
          value={answer}
          onChangeText={setAnswer}
          onSubmitEditing={check}
          inputMode="numeric"
          accessibilityLabelledBy="grown-up-question"
          autoComplete="off"
          maxLength={3}
        />
        <Button tone="accent" size="lg" disabled={!answer.trim()} onPress={check}>
          Open
        </Button>
      </Inline>
      {wrong ? (
        <Text role="bodySm" tone="secondary" testID="wrong-answer">
          Not quite. Here is a new one.
        </Text>
      ) : null}
    </Stack>
  );
}

/** The parent's account: who is signed in, and a way out; or ways in. Hidden until accounts open. */
function YourAccount() {
  const account = useSuspense(getAccount);
  if (!accountsReady) return null;
  return (
    <Card padding="4" radius="lg">
      <Stack gap="3">
        <Heading level="2" size="md">
          Your account
        </Heading>
        {account.signedIn ? <SignedIn account={account} /> : <WaysIn />}
      </Stack>
    </Card>
  );
}

function SignedIn({ account }: { readonly account: Account }) {
  const ctrl = useController();
  const [signOut, signingOut, signOutFailed] = useSubmit(async () => {
    await ctrl.fetch(logOut);
  });
  const [askingToDelete, setAskingToDelete] = useState(false);
  const [remove, removing, removeFailed] = useSubmit(async () => {
    await ctrl.fetch(deleteAccount);
  });
  const busy = signingOut || removing;
  return (
    <>
      <Inline gap="3" align="center" justify="between" wrap="wrap">
        <Text role="body" numberOfLines={1} style={styles.email}>
          Signed in as {account.email}
        </Text>
        <Button variant="soft" tone="neutral" size="sm" disabled={busy} onPress={signOut}>
          Log out
        </Button>
      </Inline>
      {account.consented ? null : (
        <Inline>
          <Link href={{ pathname: '/signup', params: { next: '/grown-ups' } }} asChild>
            <Button tone="accent" size="sm">
              Finish signing up
            </Button>
          </Link>
        </Inline>
      )}
      {askingToDelete ? (
        <Stack gap="2">
          <Text role="body">
            Delete your account for good? Your email and your OK go away and can’t be brought back.
            Stories and settings on this device stay.
          </Text>
          <Inline gap="3" wrap="wrap">
            <Button
              variant="soft"
              tone="neutral"
              size="sm"
              disabled={busy}
              onPress={() => setAskingToDelete(false)}
            >
              Keep my account
            </Button>
            <Button tone="accent" size="sm" disabled={busy} onPress={remove}>
              Yes, delete it
            </Button>
          </Inline>
        </Stack>
      ) : (
        <Inline>
          <Button
            variant="ghost"
            tone="neutral"
            size="sm"
            disabled={busy}
            onPress={() => setAskingToDelete(true)}
          >
            Delete my account
          </Button>
        </Inline>
      )}
      {signOutFailed || removeFailed ? (
        <Text role="bodySm" tone="secondary">
          That didn’t work. Please try again.
        </Text>
      ) : null}
    </>
  );
}

function WaysIn() {
  return (
    <Inline gap="3" align="center" wrap="wrap">
      <Link href={{ pathname: '/signup', params: { next: '/grown-ups' } }} asChild>
        <Button tone="accent" size="lg">
          Create a free account
        </Button>
      </Link>
      <Link href={{ pathname: '/login', params: { next: '/grown-ups' } }} asChild>
        <Button variant="soft" tone="neutral" size="lg">
          Log in
        </Button>
      </Link>
    </Inline>
  );
}

const aboutChild =
  'Every book and the story maker use this name and grade, so your child never types them again.';

/** The child's name and school grade from setup, and how hard the words read. */
function YourChild() {
  const ctrl = useController();
  const saved = useSuspense(getReaderSettings);
  const [child, setChild] = useState<ChildSettings>({
    name: saved.name,
    grade: saved.grade,
    words: saved.words,
  });
  const name = child.name.trim();
  const changed = name !== saved.name || child.grade !== saved.grade || child.words !== saved.words;
  const [saveChild, saving, failed] = useSubmit(async () => {
    await ctrl.fetch(saveReaderSettings, { ...child, name });
  });

  return (
    <Stack gap="3">
      <Tooltip.Root>
        <Tooltip.Trigger accessibilityHint={aboutChild} style={styles.trigger}>
          <Heading level="2" size="md">
            Your child ⓘ
          </Heading>
        </Tooltip.Trigger>
        <Tooltip.Content>{aboutChild}</Tooltip.Content>
      </Tooltip.Root>
      <Inline gap="3" align="center" wrap="wrap">
        <MyHero show="face" size={84} />
        <Link href="/avatar" asChild>
          <Button variant="soft" tone="accent" size="sm">
            🧒 Change their character
          </Button>
        </Link>
      </Inline>
      <Text role="label" nativeID="child-name">
        First name
      </Text>
      <Input
        size="lg"
        value={child.name}
        onChangeText={(text) => setChild({ ...child, name: text })}
        accessibilityLabelledBy="child-name"
        autoComplete="off"
        maxLength={nameMaxLength}
      />
      <Choices
        label="School grade"
        options={schoolGrades.map((grade) => ({ value: grade, text: schoolGradeLabels[grade] }))}
        value={child.grade}
        onChange={(grade) =>
          setChild({
            ...child,
            grade,
            words: stretchFor(grade, child.words),
          })
        }
      />
      <Choices
        label="Words in books"
        options={wordStretches.map((words) => ({
          value: words,
          text: wordStretchLabels[words],
          disabled: !stretchAvailable(child.grade, words),
        }))}
        value={child.words}
        onChange={(words) => setChild({ ...child, words })}
      />
      <Inline gap="3" align="center" wrap="wrap">
        <Button tone="accent" disabled={!changed || !name || saving} onPress={saveChild}>
          Save
        </Button>
        {failed ? (
          <Text role="bodySm" tone="secondary">
            {saveFailedMessage}
          </Text>
        ) : null}
      </Inline>
    </Stack>
  );
}

function DayAndNight() {
  return (
    <Stack gap="3">
      <GlowHeading level="2" size="md">
        Day and Night
      </GlowHeading>
      <ModeSettingsPanel />
    </Stack>
  );
}

const aboutPerDay = `How many new stories your child can make each day. Reading them again is always unlimited.${starsOn ? ` Every ${starsToLight} days you open Lullumi bring 1 extra story that day. Missed days take nothing away.` : ''}`;

function StoriesPerDay() {
  const ctrl = useController();
  const limit = useSuspense(getDailyLimit);
  const on = useToday();
  const account = useSuspense(getAccount);
  const plan = storyPlan(account, on);
  const days = daysVisited(useSuspense(getVisits), on);
  const mostToday = withExtra(plan.most, days);
  const highestPick = plan.most + mostExtra;
  const trying = isTrying(account.signedIn);
  return (
    <Stack gap="3">
      <Tooltip.Root>
        <Tooltip.Trigger accessibilityHint={aboutPerDay} style={styles.trigger}>
          <GlowHeading level="2" size="md">
            New stories each day ⓘ
          </GlowHeading>
        </Tooltip.Trigger>
        <Tooltip.Content>{aboutPerDay}</Tooltip.Content>
      </Tooltip.Root>
      <Text role="body">
        {trying ? 'The first story is free. A free account makes more.' : planInWords(plan)}
      </Text>
      {trying ? null : (
        <>
          <Text role="body" testID="made-today">
            Made today: {madeOn(limit, on)} of {perDayWithin(limit, mostToday)}
          </Text>
          {starsOn ? (
            <Text role="body" testID="days-visited">
              Days with Lullumi: {days}
            </Text>
          ) : null}
          {/* With one a day there is nothing lower to pick. */}
          {highestPick > 1 ? (
            <Choices
              label={starsOn ? 'At most in one day, with the extra story' : 'At most in one day'}
              options={Array.from({ length: highestPick }, (_, i) => ({
                value: `${i + 1}`,
                text: `${i + 1}`,
              }))}
              value={`${perDayWithin(limit, highestPick)}`}
              // The highest is no pick, so it follows the plan when that changes.
              onChange={(picked) =>
                void ctrl.fetch(setPerDay, {
                  perDay: Number(picked) === highestPick ? null : Number(picked),
                })
              }
            />
          ) : null}
        </>
      )}
    </Stack>
  );
}

// Said in all three languages, so a grown-up who reads any of them finds it.
const aboutLanguage =
  'The language your child’s books are read in. Books not translated yet stay in English. · El idioma de los libros. Los que aún no están traducidos siguen en inglés. · 故事书的语言。还没有翻译的书仍然是英文。';

function BookLanguage() {
  const ctrl = useController();
  const { language } = useSuspense(getLanguage);
  return (
    <Stack gap="3">
      <Tooltip.Root>
        <Tooltip.Trigger accessibilityHint={aboutLanguage} style={styles.trigger}>
          <Heading level="2" size="md">
            🌎 Language · Idioma · 语言 ⓘ
          </Heading>
        </Tooltip.Trigger>
        <Tooltip.Content>{aboutLanguage}</Tooltip.Content>
      </Tooltip.Root>
      <Inline gap="2" wrap="wrap" accessibilityRole="radiogroup" accessibilityLabel="Language">
        {languages.map((each) => {
          const selected = each === language;
          return (
            <Button
              key={each}
              tone="accent"
              variant={selected ? 'solid' : 'soft'}
              accessibilityRole="radio"
              {...a11yState({ checked: selected })}
              onPress={() => void ctrl.fetch(setLanguage, { language: each })}
            >
              {languageNames[each]}
            </Button>
          );
        })}
      </Inline>
    </Stack>
  );
}

const placeLabels: Readonly<Record<SafetyPlace, string>> = {
  idea: 'Story idea',
  name: 'Hero’s name',
};

const aboutNotes =
  'Lumi notes when your child types something worrying, or tries words that aren’t for stories. Notes stay on this device.';

const when = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });

/** What the story maker noticed, newest first, and what a grown-up can do about it. */
function SafetyNotes() {
  const ctrl = useController();
  const log = useSuspense(getSafetyLog);
  const unseen = unseenNotes(log).length;
  const anyWorry = log.notes.some((note) => note.kind === 'worry');
  // Clearing can't be undone, so it asks for a second tap within a few seconds.
  const [clearing, setClearing] = useState(false);
  useEffect(() => {
    if (!clearing) return;
    const timer = setTimeout(() => setClearing(false), confirmMs);
    return () => clearTimeout(timer);
  }, [clearing]);

  function clear() {
    if (clearing) {
      setClearing(false);
      void ctrl.fetch(clearSafetyNotes);
    } else {
      setClearing(true);
    }
  }

  return (
    <Stack gap="4">
      <Tooltip.Root>
        <Tooltip.Trigger accessibilityHint={aboutNotes} style={styles.trigger}>
          <GlowHeading level="2" size="md">
            Safety notes ⓘ
          </GlowHeading>
        </Tooltip.Trigger>
        <Tooltip.Content>{aboutNotes}</Tooltip.Content>
      </Tooltip.Root>

      {needsGrownUp(log) ? (
        <Card padding="4" radius="lg" testID="needs-look">
          <Text role="body">💛 Some new notes may need your attention.</Text>
        </Card>
      ) : null}

      {anyWorry ? (
        <Card padding="4" radius="lg" testID="help">
          <Text role="body">
            Worried about your child? In the US, Childhelp (call or text 1-800-422-4453) and the 988
            Lifeline (call or text 988) can help, any time. If someone is in danger right now, call
            911.
          </Text>
        </Card>
      ) : null}

      {log.notes.length === 0 ? (
        <Text role="body" tone="secondary" testID="no-notes">
          🌙 No notes. All quiet.
        </Text>
      ) : (
        <Stack gap="3">
          {log.notes.map((note, i) => (
            <NoteCard key={`${note.at}-${i}`} note={note} isNew={isUnseen(note, log)} />
          ))}
        </Stack>
      )}

      <Inline gap="3" wrap="wrap">
        <Button
          tone="accent"
          size="lg"
          disabled={unseen === 0}
          onPress={() => void ctrl.fetch(markSafetySeen)}
        >
          ✓ Mark as seen
        </Button>
        <Button
          tone={clearing ? 'danger' : 'neutral'}
          variant="soft"
          size="lg"
          disabled={log.notes.length === 0}
          onPress={clear}
        >
          {clearing ? '🗑 Tap again to clear all' : '🗑 Clear notes'}
        </Button>
      </Inline>
    </Stack>
  );
}

function NoteCard({ note, isNew }: { readonly note: SafetyNote; readonly isNew: boolean }) {
  const title =
    note.kind === 'worry'
      ? '💛 Something that may need a grown-up'
      : `🚫 Tried: ${note.words.join(', ')}`;
  return (
    <Card padding="4" radius="lg">
      <Stack gap="1">
        <Heading level="3" size="sm">
          {isNew ? `${title} · new` : title}
        </Heading>
        <Text role="body">“{note.said}”</Text>
        <Text role="bodySm" tone="secondary">
          {placeLabels[note.place]} · {when.format(note.at)}
        </Text>
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  email: { flexShrink: 1, minWidth: 0 },
  trigger: { alignSelf: 'flex-start' },
});
