import { useController, useSuspense } from '@data-client/react';
import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Input,
  Spinner,
  Stack,
  Text,
} from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Stack as Screen, useRouter } from 'expo-router';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { paintedPets } from '@/avatar/art';
import {
  ageGroupFor,
  ageOn,
  birthYears,
  getFamilyProfile,
  goalList,
  goals,
  months,
  saveFamilyProfile,
  type FamilyValues,
  type Goal,
} from '@/family/profile';
import { getReaderSettings, saveReaderSettings } from '@/reader/settings';
import { brand } from '@/theme/palette';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

type Step = 'who' | 'kid' | 'check' | 'child' | 'goals' | 'handover';

/** The grown-up's steps, for the "step 2 of 4" line. */
const grownUpSteps: readonly Step[] = ['check', 'child', 'goals', 'handover'];

/**
 * First-time setup, about a minute: who is holding the device, a quick
 * grown-up check, the child's first name and birth month, what the family
 * wants from Lullumi, then the device goes to the child to make their
 * character.
 */
export function Welcome() {
  const hydrated = useHydrated();
  return (
    <>
      <Screen.Screen options={{ title: 'Welcome to Lullumi' }} />
      {hydrated ? (
        <Suspense fallback={<Waiting />}>
          <Setup />
        </Suspense>
      ) : (
        <Waiting />
      )}
    </>
  );
}

function Waiting() {
  return (
    <View style={styles.waiting} testID="waiting">
      <Spinner size="lg" />
    </View>
  );
}

function Setup() {
  const saved = useSuspense(getFamilyProfile);
  const ctrl = useController();
  const router = useRouter();
  const [step, setStep] = useState<Step>('who');
  const [family, setFamily] = useState<FamilyValues>({
    name: saved.name,
    birthMonth: saved.birthMonth,
    birthYear: saved.birthYear,
    goals: saved.goals,
  });

  async function finish() {
    await ctrl.fetch(saveFamilyProfile, family);
    // The books call the child by name and pitch the words to their age.
    const reader = await ctrl.fetch(getReaderSettings);
    await ctrl.fetch(saveReaderSettings, {
      name: family.name.trim(),
      age: ageGroupFor(ageOn(new Date(), family.birthMonth, family.birthYear)),
      level: reader.level,
    });
    setStep('handover');
  }

  const at = grownUpSteps.indexOf(step);
  return (
    <Page>
      <Stack gap="5">
        {at >= 0 && step !== 'handover' ? (
          <Text role="caption" tone="secondary" style={styles.center}>
            Grown-up setup · step {at + 1} of 3
          </Text>
        ) : null}
        {step === 'who' ? (
          <Who onGrownUp={() => setStep('check')} onKid={() => setStep('kid')} />
        ) : null}
        {step === 'kid' ? <GetAGrownUp onHere={() => setStep('check')} /> : null}
        {step === 'check' ? (
          <GrownUpCheck onPassed={() => setStep('child')} onBack={() => setStep('who')} />
        ) : null}
        {step === 'child' ? (
          <AboutChild family={family} onChange={setFamily} onNext={() => setStep('goals')} />
        ) : null}
        {step === 'goals' ? (
          <Goals
            picked={family.goals}
            name={family.name.trim()}
            onChange={(g) => setFamily({ ...family, goals: g })}
            onBack={() => setStep('child')}
            onNext={finish}
          />
        ) : null}
        {step === 'handover' ? (
          <Handover name={family.name.trim()} onGo={() => router.replace('/avatar')} />
        ) : null}
      </Stack>
    </Page>
  );
}

/** Lumi the fox, painted, waving everyone in. */
function Lumi({ size = 180 }: { readonly size?: number }) {
  const fox = paintedPets.fox!;
  const w = (fox.w * size) / fox.h;
  return (
    <View
      style={[styles.middle, { width: w, height: size }]}
      accessibilityRole="image"
      accessibilityLabel="Lumi the fox"
    >
      <Image source={fox.body} style={StyleSheet.absoluteFill} accessible={false} />
      {fox.head ? (
        <Image source={fox.head} style={StyleSheet.absoluteFill} accessible={false} />
      ) : null}
    </View>
  );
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

/** Two numbers that add up to something a 2-to-8-year-old can't easily work out. */
function newSum(): readonly [number, number] {
  return [11 + Math.floor(Math.random() * 9), 6 + Math.floor(Math.random() * 4)];
}

function GrownUpCheck({
  onPassed,
  onBack,
}: {
  readonly onPassed: () => void;
  readonly onBack: () => void;
}) {
  const [sum, setSum] = useState(newSum);
  const [answer, setAnswer] = useState('');
  const [wrong, setWrong] = useState(false);
  function check() {
    if (Number(answer.trim()) === sum[0] + sum[1]) return onPassed();
    setWrong(true);
    setAnswer('');
    setSum(newSum());
  }
  return (
    <Stack gap="4" align="center">
      <Heading level="1" size="lg" style={styles.center}>
        Quick grown-up check
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        So little hands don’t change the settings.
      </Text>
      <Text role="label" nativeID="sum" style={styles.sum}>
        What is {sum[0]} + {sum[1]}?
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

function AboutChild({
  family,
  onChange,
  onNext,
}: {
  readonly family: FamilyValues;
  readonly onChange: (family: FamilyValues) => void;
  readonly onNext: () => void;
}) {
  const years = birthYears(new Date());
  const ready =
    family.name.trim() !== '' && family.birthMonth > 0 && years.includes(family.birthYear);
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
          value={family.name}
          onChangeText={(name) => onChange({ ...family, name })}
          placeholder="First name"
          accessibilityLabelledBy="child-name"
          autoComplete="off"
          maxLength={24}
        />
      </Stack>
      <Stack gap="2">
        <Text role="label">Birthday</Text>
        <Text role="bodySm" tone="secondary">
          Just the month and year, so stories fit their age. We never ask for the day.
        </Text>
        <Chips
          label="Birth month"
          options={months.map((m, i) => ({ value: i + 1, text: m }))}
          value={family.birthMonth}
          onChange={(birthMonth) => onChange({ ...family, birthMonth })}
        />
        <Chips
          label="Birth year"
          options={years.map((y) => ({ value: y, text: String(y) }))}
          value={family.birthYear}
          onChange={(birthYear) => onChange({ ...family, birthYear })}
        />
      </Stack>
      <Inline justify="end">
        <Button tone="accent" size="lg" disabled={!ready} onPress={onNext}>
          Next
        </Button>
      </Inline>
    </Stack>
  );
}

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  readonly label: string;
  readonly options: readonly { readonly value: number; readonly text: string }[];
  readonly value: number;
  readonly onChange: (value: number) => void;
}) {
  return (
    <Inline gap="2" wrap="wrap" accessibilityRole="radiogroup" accessibilityLabel={label}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Button
            key={option.value}
            tone="accent"
            variant={selected ? 'solid' : 'soft'}
            size="sm"
            accessibilityRole="radio"
            {...a11yState({ checked: selected })}
            onPress={() => onChange(option.value)}
          >
            {option.text}
          </Button>
        );
      })}
    </Inline>
  );
}

function Goals({
  picked,
  name,
  onChange,
  onBack,
  onNext,
}: {
  readonly picked: readonly Goal[];
  readonly name: string;
  readonly onChange: (goals: readonly Goal[]) => void;
  readonly onBack: () => void;
  readonly onNext: () => void;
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
        <Button tone="accent" size="lg" disabled={picked.length === 0} onPress={onNext}>
          Next
        </Button>
      </Inline>
    </Stack>
  );
}

function Handover({ name, onGo }: { readonly name: string; readonly onGo: () => void }) {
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
        🌟 I’m {name}! Let’s make my character
      </Button>
    </Stack>
  );
}

const styles = StyleSheet.create({
  waiting: { flex: 1, alignItems: 'center', justifyContent: 'center' },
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
