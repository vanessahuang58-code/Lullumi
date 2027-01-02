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
import { StyleSheet } from 'react-native';

import { AccountForm, type AccountMode } from '@/account/AccountForm';
import { startWithoutAccount } from '@/account/RequireAccount';
import { accountsReady, getAccount } from '@/account/session';
import { PaintedFriend } from '@/avatar/PaintedFriend';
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
import { EnterPin, MakePin } from '@/grownUpPin/GrownUpGate';
import { hasPin, mayPickPin } from '@/grownUpPin/pin';
import { usePinVersion } from '@/grownUpPin/pinChanges';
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

type Step = 'who' | 'kid' | 'promise' | 'account' | 'pin' | 'child' | 'goals' | 'handover';

/** The grown-up's steps, for the "step 2 of 3" line. */
const allGrownUpSteps: readonly Step[] = ['promise', 'account', 'pin', 'child', 'goals'];

/**
 * First-time setup, about a minute: who is holding the device, the parent's
 * OK to our privacy promise, a free parent account (once accounts are open,
 * unless already signed in), the grown-up PIN, the child's first name,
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
  'use no memo';
  usePinVersion();
  const saved = useSuspense(getFamilyProfile);
  const ctrl = useController();
  const router = useRouter();
  const account = useSuspense(getAccount);
  // Every book, the story maker and the grown-ups area read the name and grade from here.
  const reader = useSuspense(getReaderSettings);
  // Back from signing in with Google, setup goes on where the grown-up left it.
  const { from } = useLocalSearchParams<{ from?: string }>();
  const backFromSignIn = from === 'account' && account.signedIn;
  // A PIN to pick: none on this device yet, or a signed-in parent who forgot theirs.
  const pickPin = mayPickPin(accountsReady, account.signedIn ? account.email : undefined);
  // A PIN needs a signed-in grown-up: one who skipped signing in picks it later.
  // A device that has a PIN asks for it first, before anything a grown-up says yes to. So does
  // one set up before with no PIN yet: setup again signs the grown-up in and picks one first.
  const [pinFirst] = useState(() => (hasPin() && !pickPin) || (!hasPin() && saved.done));
  const pinStep = pickPin || hasPin() || account.signedIn || pinFirst;
  const [asked, setStep] = useState<Step>(
    !backFromSignIn
      ? 'who'
      : pinFirst
        ? 'pin'
        : !agreedToPromise(saved)
          ? 'promise'
          : pinStep
            ? 'pin'
            : 'child',
  );
  const grownUp = () => setStep(pinFirst ? 'pin' : 'promise');
  // Asked once accounts are open; a parent who signs in here or elsewhere skips it.
  const canMakeCharacter = !accountsReady || account.signedIn;
  // Skipping sign-in skips the PIN too: it is picked later, once signed in.
  const step = asked === 'pin' && !pinStep ? 'child' : asked;
  // Counted from when setup opened, so the step numbers don't jump; a device set up before with
  // no PIN signs in at the PIN step instead.
  const [askedForAccount] = useState(
    () => accountsReady && !account.signedIn && !(pinFirst && !hasPin()),
  );
  // Signed in since setup opened (from the PIN step, say): no account step after all.
  const needsAccount = askedForAccount && !account.signedIn;
  const grownUpSteps = (
    pinFirst ? (['pin', 'promise', 'account', 'child', 'goals'] as const) : allGrownUpSteps
  ).filter(
    (s) =>
      (s !== 'account' || askedForAccount) &&
      // Counted until the grown-up signs in or skips it, so the step numbers don't jump.
      (s !== 'pin' || pinStep || ['who', 'kid', 'promise', 'account'].includes(asked)),
  );
  const [family, setFamily] = useState<FamilyValues>({
    birthMonth: saved.birthMonth,
    birthYear: saved.birthYear,
    goals: saved.goals,
    consentedAt: saved.consentedAt,
    consentVersion: saved.consentVersion,
  });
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

  // Past the PIN: the promise when the PIN came first, else the child.
  const afterPin = () => setStep(pinFirst ? 'promise' : 'child');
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
        {step === 'who' ? <Who onGrownUp={grownUp} onKid={() => setStep('kid')} /> : null}
        {step === 'kid' ? <GetAGrownUp onHere={grownUp} /> : null}
        {step === 'promise' ? (
          <OurPromise
            agreed={agreedToPromise(family)}
            onBack={() => setStep('who')}
            onAgree={() => {
              const agreed = withConsent(family, new Date());
              setFamily(agreed);
              void ctrl.fetch(saveConsent, agreed);
              setStep(needsAccount ? 'account' : pinFirst ? 'child' : 'pin');
            }}
          />
        ) : null}
        {step === 'account' ? (
          <GrownUpAccount
            consentedAt={family.consentedAt}
            onBack={() => setStep('promise')}
            onDone={() => setStep(pinFirst ? 'child' : 'pin')}
          />
        ) : null}
        {step === 'pin' ? (
          // Signed in from before, with no PIN: MakePin has them show it's them first.
          pickPin || !hasPin() ? (
            <MakePin onDone={afterPin} />
          ) : (
            // Setup again on a device that has a PIN: it opens with that PIN.
            <EnterPin title="Welcome back, grown-up" onPass={afterPin} />
          )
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
          // A grown-up who signed in and picked a PIN is here; one who skipped is asked at the mic.
          grownUpHere={!accountsReady || hasPin()}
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
  goal: { flexGrow: 1, flexBasis: 240, borderWidth: 2, borderColor: 'transparent' },
  goalOn: { borderColor: brand.honey },
  goalIcon: { fontSize: 28, lineHeight: 34 },
  shrink: { flexShrink: 1, flexGrow: 1 },
  tick: { color: brand.honey, fontWeight: '700' },
  tickOff: { opacity: 0 },
  pass: { fontSize: 22, lineHeight: 30 },
});
