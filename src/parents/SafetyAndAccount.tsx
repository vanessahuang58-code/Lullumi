import { useController, useSuspense } from '@data-client/react';
import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet } from 'react-native';

import { isTrying } from '@/account/accounts';
import { getAccount } from '@/account/session';
import { sourcesOf } from '@/facts/sourcesOf';
import { useToday } from '@/family/days';
import { getDailyLimit, madeOn, perDayWithin, setPerDay } from '@/storyMaker/dailyLimit';
import { getTopics } from '@/storyMaker/endpoints';
import { planInWords, storyPlan } from '@/storyMaker/plan';
import { getStreak, starsInSky } from '@/streak/streak';
import { streakOn } from '@/streak/streakOn';
import { Waiting } from '@/ui/Waiting';

import { Count, Group, OpenRow, Row } from './controls';
import { SafetyNotes } from './SafetyNotes';
import { YourAccount } from './YourAccount';

/** What the story maker noticed, how many stories a day, and the parent's account. */
export function SafetyAndAccount() {
  return (
    <>
      <Group title="Safety">
        <SafetyNotes />
        <Row label="Grown-up PIN" help="Four numbers that open these controls.">
          <Link href={{ pathname: '/grown-up-pin', params: { next: '/grown-ups' } }} asChild>
            <Button variant="soft" tone="neutral">
              Change PIN
            </Button>
          </Link>
        </Row>
        <OpenRow
          label="Where true facts come from"
          help="We read every fact in a true book on one of these pages first."
          value="Sources"
        >
          <Suspense fallback={<Waiting text="Finding the sources…" />}>
            <SourceList />
          </Suspense>
        </OpenRow>
      </Group>
      <NewStories />
      <YourAccount />
    </>
  );
}

/** How many new stories the plan makes, how many were made today, and a grown-up's own limit. */
function NewStories() {
  const ctrl = useController();
  const limit = useSuspense(getDailyLimit);
  const on = useToday();
  const account = useSuspense(getAccount);
  const plan = storyPlan(account, on);
  const { extra } = useSuspense(getStreak);
  const highestPick = plan.most + (streakOn ? 1 : 0);
  const made = madeOn(limit, on);
  // Once the extra story is made, today still counts it.
  const mostToday = Math.max(made, perDayWithin(limit, plan.most + (extra ? 1 : 0)));
  if (isTrying(account.signedIn))
    return (
      <Group title="New stories">
        <Row label="The first story is free" help="A free account makes more." />
      </Group>
    );
  return (
    <Group title="New stories">
      <Row
        label={planInWords(plan)}
        help={`Made today: ${made} of ${mostToday}. Reading them again is always free.`}
      />
      {/* With one a day there is nothing lower to pick. */}
      {highestPick > 1 ? (
        <Row
          label="Most in one day"
          help={
            streakOn
              ? `Finishing a book ${starsInSky} days in a row brings 1 extra story.`
              : undefined
          }
        >
          <Count
            label="Most in one day"
            value={perDayWithin(limit, highestPick)}
            min={1}
            max={highestPick}
            // The highest is no pick, so it follows the plan when that changes.
            onChange={(picked) =>
              void ctrl.fetch(setPerDay, { perDay: picked === highestPick ? null : picked })
            }
          />
        </Row>
      ) : null}
    </Group>
  );
}

/** The pages behind the true books' facts, by topic. */
function SourceList() {
  const topics = useSuspense(getTopics);
  return (
    <Stack gap="3">
      {topics.map((topic) => (
        <Stack key={topic.id} gap="1">
          <Text role="label">
            {topic.icon} {topic.name}
          </Text>
          <Inline gap="3" wrap="wrap">
            {sourcesOf(topic).map((source) => (
              <Link key={source.url} href={source.url as Href} target="_blank">
                <Text role="bodySm" style={styles.source}>
                  {source.label}
                </Text>
              </Link>
            ))}
          </Inline>
        </Stack>
      ))}
    </Stack>
  );
}

const styles = StyleSheet.create({
  source: { textDecorationLine: 'underline' },
});
