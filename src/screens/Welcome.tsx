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
import { Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AccountForm, type AccountMode } from '@/account/AccountForm';
import { startWithoutAccount } from '@/account/RequireAccount';
import { accountsReady, getAccount } from '@/account/session';
import { PaintedFriend } from '@/avatar/PaintedFriend';
import { useGrownUpQuestion } from '@/family/useGrownUpQuestion';
import { ParentOk, PromiseList } from '@/family/PromiseList';
import {
  agreedToPromise,
  birthYears,
  likelyGrade,
  getFamilyProfile,
  goalList,
  goals,
  months,
  saveConsent,
  saveFamilyProfile,
  withConsent,
  type FamilyValues,
  type Goal,
} from '@/family/profile';
import { getModeSettings } from '@/modes/settings';
import { NameSoundBox } from '@/nameSound/NameSoundBox';
import { PrivacyLink } from '@/privacy/PrivacyLink';
import {
  getReaderSettings,
  nameMaxLength,
  saveReaderSettings,
  type ChildSettings,
} from '@/reader/settings';
import { stretchFor } from '@/stories/starter/reading';
import { brand } from '@/theme/palette';
import { Page } from '@/ui/Page';
import { ChoiceChips } from '@/ui/ChoiceChips';
import { Loaded } from '@/ui/Loaded';
import { saveFailedMessage, useSubmit } from '@/ui/useSubmit';
import { schoolGradeLabels, schoolGrades, type SchoolGrade } from '@/words/grades';

type Step = 'who' | 'kid' | 'check' | 'promise' | 'account' | 'child' | 'goals' | 'handover';

/** The grown-up's steps, for the "step 2 of 3" line. */
const allGrownUpSteps: readonly Step[] = ['check', 'promise', 'account', 'child', 'goals'];

/**
 * First-time setup, about a minute: who is holding the device, a quick
 * grown-up check, the parent's OK to our privacy promise, a free parent
 * account (once accounts are open, unless already signed in), the child's first name,
 * birth month and school grade, what the family
 * wants from Lullumi, then the device goes to the child to make their
 * character.
 */
export function Welcome() {
  return (
    <>
      <Screen.Screen options={{ title: 'Welcome to Lullumi' }} />
      <Loaded>
        <Setup />
      </Loaded>
    </>
  );
}

function Setup() {
  const saved = useSuspense(getFamilyProfile);
  const ctrl = useController();
  const router = useRouter();
  const account = useSuspense(getAccount);
  // Back from signing in with Google, setup goes on where the grown-up left it.
  const { from } = useLocalSearchParams<{ from?: string }>();
  const backFromSignIn = from === 'account' && account.signedIn;
  const [step, setStep] = useState<Step>(
    !backFromSignIn ? 'who' : agreedToPromise(saved) ? 'child' : 'promise',
  );
  // Asked once accounts are open; a parent who signs in here or elsewhere skips it.
  const canMakeCharacter = !accountsReady || account.signedIn;
  const [needsAccount] = useState(accountsReady && !account.signedIn);
  const grownUpSteps = needsAccount
    ? allGrownUpSteps
    : allGrownUpSteps.filter((s) => s !== 'account');
  const [family, setFamily] = useState<FamilyValues>({
    birthMonth: saved.birthMonth,
    birthYear: saved.birthYear,
    goals: saved.goals,
    consentedAt: saved.consentedAt,
    consentVersion: saved.consentVersion,
  });
  // Every book, the story maker and the grown-ups area read the name and grade from here.
  const reader = useSuspense(getReaderSettings);
  const [child, setChild] = useState<ChildSettings>({
    name: reader.name,
    nameSound: reader.nameSound,
    grade: reader.grade,
    words: reader.words,
  });
  const name = child.name.trim();

  const [finish, saving, failed] = useSubmit(async () => {
    await Promise.all([
      ctrl.fetch(saveFamilyProfile, family),
      ctrl.fetch(saveReaderSettings, { ...child, name }),
    ]);
    // Night starts by the child's age until the grown-up picks an hour.
    await ctrl.fetch(getModeSettings);
    setStep('handover');
  });

  const at = grownUpSteps.indexOf(step);
  return (
    // Each step opens at its top, however far down the last one was read.
    <Page key={step}>
      <Stack gap="5">
        {at >= 0 ? (
          <Text role="caption" tone="secondary" style={styles.center}>
            Grown-up setup · step {at + 1} of {grownUpSteps.length}
          </Text>
        ) : null}
        {step === 'who' ? (
          <Who onGrownUp={() => setStep('check')} onKid={() => setStep('kid')} />
        ) : null}
        {step === 'kid' ? <GetAGrownUp onHere={() => setStep('check')} /> : null}
        {step === 'check' ? (
          <GrownUpCheck onPassed={() => setStep('promise')} onBack={() => setStep('who')} />
        ) : null}
        {step === 'promise' ? (
          <OurPromise
            agreed={agreedToPromise(family)}
            onBack={() => setStep('check')}
            onAgree={() => {
              const agreed = withConsent(family, new Date());
              setFamily(agreed);
              void ctrl.fetch(saveConsent, agreed);
              setStep(needsAccount ? 'account' : 'child');
            }}
          />
        ) : null}
        {step === 'account' ? (
          <GrownUpAccount
            consentedAt={family.consentedAt}
            onBack={() => setStep('promise')}
            onDone={() => setStep('child')}
          />
        ) : null}
        {step === 'child' ? (
          <AboutChild
            family={family}
            child={child}
            onFamily={setFamily}
            onChild={setChild}
            onNext={() => setStep('goals')}
          />
        ) : null}
        {step === 'goals' ? (
          <Goals
            picked={family.goals}
            name={name}
            onChange={(g) => setFamily({ ...family, goals: g })}
            onBack={() => setStep('child')}
            onNext={finish}
            saving={saving}
            failed={failed}
          />
        ) : null}
        {step === 'handover' ? (
          <Handover
            name={name}
            canMakeCharacter={canMakeCharacter}
            onGo={() =>
              canMakeCharacter
                ? router.replace('/avatar')
                : router.replace(startWithoutAccount as never)
            }
          />
        ) : null}
      </Stack>
    </Page>
  );
}

/** Lumi the fox, painted, waving everyone in. */
function Lumi({ size = 180 }: { readonly size?: number }) {
  return <PaintedFriend pet="fox" label="Lumi the fox" size={size} style={styles.middle} />;
}

function Who({ onGrownUp, onKid }: { readonly onGrownUp: () => void; readonly onKid: () => void }) {
  return (
    <Stack gap="5" align="center">
      <Lumi />
      <Heading level="1" size="xl" style={styles.center}>
        Welcome to Lullumi!
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        Who’s holding the tablet right now?
      </Text>
      <Inline gap="3" justify="center" wrap="wrap">
        <BigChoice icon="🧑" label="I’m a grown-up" onPress={onGrownUp} />
        <BigChoice icon="🧒" label="I’m a kid" onPress={onKid} />
      </Inline>
    </Stack>
  );
}

function BigChoice({
  icon,
  label,
  onPress,
}: {
  readonly icon: string;
  readonly label: string;
  readonly onPress: () => void;
}) {
  return (
    <Card
      interactive="true"
      padding="5"
      radius="lg"
      accessibilityRole="button"
      onPress={onPress}
      style={styles.big}
    >
      <Stack gap="2" align="center">
        <Text role="body" style={styles.bigIcon} accessible={false}>
          {icon}
        </Text>
        <Heading level="2" size="md">
          {label}
        </Heading>
      </Stack>
    </Card>
  );
}

function GetAGrownUp({ onHere }: { readonly onHere: () => void }) {
  return (
    <Stack gap="5" align="center">
      <Lumi />
      <Heading level="1" size="lg" style={styles.center}>
        Hi there, friend! Let’s get a grown-up.
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        A grown-up helps set things up. It only takes a minute, then it’s your turn to make your
        very own character!
      </Text>
      <Button tone="accent" size="lg" style={styles.middle} onPress={onHere}>
        🧑 My grown-up is here
      </Button>
    </Stack>
  );
}

function GrownUpCheck({
  onPassed,
  onBack,
}: {
  readonly onPassed: () => void;
  readonly onBack: () => void;
}) {
  const { question, answer, setAnswer, wrong, check } = useGrownUpQuestion(onPassed);
  return (
    <Stack gap="4" align="center">
      <Heading level="1" size="lg" style={styles.center}>
        Quick grown-up check
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        So little hands don’t change the settings.
      </Text>
      <Text role="label" nativeID="sum" style={styles.sum}>
        What is {question}?
      </Text>
      <View style={styles.narrowField}>
        <Input
          size="lg"
          value={answer}
          onChangeText={(text) => setAnswer(text.replace(/[^0-9]/g, ''))}
          onSubmitEditing={check}
          inputMode="numeric"
          keyboardType="number-pad"
          maxLength={3}
          accessibilityLabelledBy="sum"
          placeholder="Answer"
        />
      </View>
      {wrong ? (
        <Text role="bodySm" tone="secondary" style={styles.center}>
          Not quite. Here’s a new one to try.
        </Text>
      ) : null}
      <Inline gap="3" justify="center" wrap="wrap">
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          Back
        </Button>
        <Button tone="accent" size="lg" disabled={answer === ''} onPress={check}>
          Check
        </Button>
      </Inline>
    </Stack>
  );
}

/**
 * The parent's notice and OK, which kids'-privacy law (COPPA) asks for
 * before a child's details are kept. Draft wording: a lawyer reviews it
 * before launch.
 */
function OurPromise({
  agreed,
  onBack,
  onAgree,
}: {
  readonly agreed: boolean;
  readonly onBack: () => void;
  readonly onAgree: () => void;
}) {
  const [ticked, setTicked] = useState(agreed);
  return (
    <Stack gap="5">
      <Lumi size={120} />
      <Stack gap="2">
        <Heading level="1" size="lg" style={styles.center}>
          Our promise to your family
        </Heading>
        <Text role="body" tone="secondary" style={styles.center}>
          Before we ask about your child, here’s what we keep and why. Tap any line for more.
        </Text>
      </Stack>
      <PromiseList />
      <ParentOk checked={ticked} onChange={setTicked} />
      <Inline gap="3" justify="between" wrap="wrap">
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          Back
        </Button>
        <Button tone="accent" size="lg" disabled={!ticked} onPress={onAgree}>
          I agree
        </Button>
      </Inline>
    </Stack>
  );
}

/** A free parent account, so the family can make more stories and get updates later. */
function GrownUpAccount({
  consentedAt,
  onBack,
  onDone,
}: {
  readonly consentedAt: string;
  readonly onBack: () => void;
  readonly onDone: () => void;
}) {
  const [mode, setMode] = useState<AccountMode>('signup');
  return (
    <Stack gap="5">
      <Stack gap="2">
        <Heading level="1" size="lg">
          {mode === 'signup' ? 'Create your free grown-up account' : 'Log in to your account'}
        </Heading>
        <Text role="body" tone="secondary">
          {mode === 'signup'
            ? 'It’s free, and it opens the full character builder and more stories. You can skip it and try a story first.'
            : 'Use the email and password you signed up with.'}
        </Text>
      </Stack>
      <AccountForm
        key={mode}
        mode={mode}
        consentedAt={consentedAt}
        next="/welcome?from=account"
        onDone={onDone}
      />
      <Inline gap="3" justify="between" align="center" wrap="wrap">
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          Back
        </Button>
        <Button
          variant="ghost"
          tone="accent"
          size="sm"
          onPress={() => setMode(mode === 'signup' ? 'login' : 'signup')}
        >
          {mode === 'signup' ? 'I already have an account' : 'Create a new account'}
        </Button>
        <Button variant="ghost" tone="neutral" size="sm" onPress={onDone}>
          Skip for now
        </Button>
      </Inline>
    </Stack>
  );
}

function AboutChild({
  family,
  child,
  onFamily,
  onChild,
  onNext,
}: {
  readonly family: FamilyValues;
  readonly child: ChildSettings;
  readonly onFamily: (family: FamilyValues) => void;
  readonly onChild: (child: ChildSettings) => void;
  readonly onNext: () => void;
}) {
  const years = birthYears(new Date());
  const born = family.birthMonth > 0 && years.includes(family.birthYear);
  const ready = child.name.trim() !== '' && born;

  /** A new birthday also moves the grade to where a child that age likely is. */
  function setBirthday(birthday: Pick<FamilyValues, 'birthMonth' | 'birthYear'>) {
    const next = { ...family, ...birthday };
    onFamily(next);
    if (next.birthMonth > 0 && years.includes(next.birthYear)) {
      setGrade(likelyGrade(new Date(), next));
    }
  }

  function setGrade(grade: SchoolGrade) {
    onChild({
      ...child,
      grade,
      words: stretchFor(grade, child.words),
    });
  }

  return (
    <Stack gap="5">
      <Heading level="1" size="lg">
        Who’s our little star?
      </Heading>
      <Stack gap="2">
        <Text role="label" nativeID="child-name">
          Child’s first name
        </Text>
        <Input
          size="lg"
          value={child.name}
          onChangeText={(name) => onChild({ ...child, name })}
          placeholder="First name"
          accessibilityLabelledBy="child-name"
          autoComplete="off"
          maxLength={nameMaxLength}
        />
        <NameSoundBox
          name={child.name}
          value={child.nameSound}
          onChange={(nameSound) => onChild({ ...child, nameSound })}
          grownUpHere
        />
      </Stack>
      <Stack gap="2">
        <Tooltip.Root>
          <Tooltip.Trigger>
            <Text role="label">Birthday ⓘ</Text>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Text role="bodySm">
              Just the month and year, so stories and bedtime fit their age. We never ask for the
              day.
            </Text>
          </Tooltip.Content>
        </Tooltip.Root>
        <ChoiceChips
          label="Birth month"
          options={months.map((m, i) => ({ value: i + 1, text: m }))}
          value={family.birthMonth}
          onChange={(birthMonth) => setBirthday({ birthMonth, birthYear: family.birthYear })}
        />
        <ChoiceChips
          label="Birth year"
          options={years.map((y) => ({ value: y, text: String(y) }))}
          value={family.birthYear}
          onChange={(birthYear) => setBirthday({ birthMonth: family.birthMonth, birthYear })}
        />
      </Stack>
      {born ? (
        <Stack gap="2">
          <Tooltip.Root>
            <Tooltip.Trigger>
              <Text role="label">School grade ⓘ</Text>
            </Tooltip.Trigger>
            <Tooltip.Content>
              <Text role="bodySm">
                Picked from the birthday; change it if that’s not right. Books use it to choose
                words your child can read.
              </Text>
            </Tooltip.Content>
          </Tooltip.Root>
          <ChoiceChips
            label="School grade"
            options={schoolGrades.map((grade) => ({
              value: grade,
              text: schoolGradeLabels[grade],
            }))}
            value={child.grade}
            onChange={setGrade}
          />
        </Stack>
      ) : null}
      <PrivacyLink />
      <Inline justify="end">
        <Button tone="accent" size="lg" disabled={!ready} onPress={onNext}>
          Next
        </Button>
      </Inline>
    </Stack>
  );
}

function SaveFailed() {
  return (
    <Text role="bodySm" tone="secondary" style={styles.center}>
      {saveFailedMessage}
    </Text>
  );
}

function Goals({
  picked,
  name,
  onChange,
  onBack,
  onNext,
  saving,
  failed,
}: {
  readonly picked: readonly Goal[];
  readonly name: string;
  readonly onChange: (goals: readonly Goal[]) => void;
  readonly onBack: () => void;
  readonly onNext: () => void;
  readonly saving: boolean;
  readonly failed: boolean;
}) {
  const toggle = (goal: Goal) =>
    onChange(picked.includes(goal) ? picked.filter((g) => g !== goal) : [...picked, goal]);
  return (
    <Stack gap="5">
      <Stack gap="2">
        <Heading level="1" size="lg">
          What would you love Lullumi to help {name || 'your child'} with?
        </Heading>
        <Text role="body" tone="secondary">
          Pick as many as you like. You can change them any time.
        </Text>
      </Stack>
      <Inline gap="3" wrap="wrap" accessibilityLabel="Family goals">
        {goalList.map((goal) => {
          const on = picked.includes(goal);
          return (
            <Card
              key={goal}
              interactive="true"
              padding="4"
              radius="lg"
              accessibilityRole="checkbox"
              {...a11yState({ checked: on })}
              onPress={() => toggle(goal)}
              style={[styles.goal, on && styles.goalOn]}
            >
              <Inline gap="3" align="center" wrap="nowrap">
                <Text role="body" style={styles.goalIcon} accessible={false}>
                  {goals[goal].icon}
                </Text>
                <Text role="body" style={styles.shrink}>
                  {goals[goal].label}
                </Text>
                <Text role="body" style={[styles.tick, !on && styles.tickOff]} accessible={false}>
                  ✓
                </Text>
              </Inline>
            </Card>
          );
        })}
      </Inline>
      <Inline gap="3" justify="between" wrap="wrap">
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          Back
        </Button>
        <Button tone="accent" size="lg" disabled={picked.length === 0 || saving} onPress={onNext}>
          Next
        </Button>
      </Inline>
      {failed ? <SaveFailed /> : null}
    </Stack>
  );
}

function Handover({
  name,
  canMakeCharacter,
  onGo,
}: {
  readonly name: string;
  /** The character builder is part of an account; without one, the child tries a story. */
  readonly canMakeCharacter: boolean;
  readonly onGo: () => void;
}) {
  return (
    <Stack gap="5" align="center">
      <Lumi size={200} />
      <Heading level="1" size="xl" style={styles.center}>
        Thanks, grown‑ups!
      </Heading>
      <Text role="body" style={[styles.center, styles.pass]}>
        Now pass it to {name}. ✨
      </Text>
      <Button tone="accent" size="lg" style={styles.middle} onPress={onGo}>
        🌟 I’m {name}! {canMakeCharacter ? 'Let’s make my character' : 'Let’s try a story'}
      </Button>
    </Stack>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  middle: { alignSelf: 'center' },
  big: { flexBasis: 220, flexGrow: 1, maxWidth: 300 },
  bigIcon: { fontSize: 48, lineHeight: 58 },
  sum: { fontSize: 28, lineHeight: 36 },
  narrowField: { width: 200 },
  goal: { flexGrow: 1, flexBasis: 240, borderWidth: 2, borderColor: 'transparent' },
  goalOn: { borderColor: brand.honey },
  goalIcon: { fontSize: 28, lineHeight: 34 },
  shrink: { flexShrink: 1, flexGrow: 1 },
  tick: { color: brand.honey, fontWeight: '700' },
  tickOff: { opacity: 0 },
  pass: { fontSize: 22, lineHeight: 30 },
});
