import { useController, useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';

import { getFamilyProfile, saveConsent, withConsent } from '@/family/profile';
import { ParentOk, PromiseList } from '@/family/PromiseList';
import { saveFailedMessage, useSubmit } from '@/ui/useSubmit';

import { agreedToOlderPromise } from './promiseOk';
import { getAccount, giveConsent } from './session';

/**
 * For a grown-up who agreed to an earlier privacy promise: what is new, and a
 * fresh OK. Until they give it, nothing new is sent. Belongs behind the
 * grown-up question.
 */
export function PromiseUpdate() {
  const ctrl = useController();
  const family = useSuspense(getFamilyProfile);
  const account = useSuspense(getAccount);
  const [ticked, setTicked] = useState(false);
  const [agree, saving, failed] = useSubmit(async () => {
    // The account first: the card goes away once either place has the OK.
    if (account.signedIn) await ctrl.fetch(giveConsent);
    await ctrl.fetch(saveConsent, withConsent(family, new Date()));
  });
  if (!agreedToOlderPromise(family, account)) return null;

  return (
    <Card padding="4" radius="lg" testID="promise-update">
      <Stack gap="4">
        <Heading level="2" size="md">
          Our promise changed
        </Heading>
        <Text role="body">
          An AI picture service can now paint the stories your family makes, with your child’s own
          character in them. For that, we send it a short description of each page and of the
          character: hair, skin and clothes, and whether it is a girl or a boy, never your child’s
          name. Until you agree, we send nothing, and new stories keep our ready-made pictures.
        </Text>
        <PromiseList />
        <ParentOk checked={ticked} onChange={setTicked} />
        <Inline gap="3" align="center" wrap="wrap">
          <Button tone="accent" size="lg" disabled={!ticked || saving} onPress={agree}>
            I agree
          </Button>
          {failed ? (
            <Text role="bodySm" tone="secondary">
              {saveFailedMessage}
            </Text>
          ) : null}
        </Inline>
      </Stack>
    </Card>
  );
}

/** In the story maker: where a grown-up gives that fresh OK. */
export function PromiseUpdateLink() {
  const family = useSuspense(getFamilyProfile);
  const account = useSuspense(getAccount);
  if (!agreedToOlderPromise(family, account)) return null;
  return (
    <Inline>
      <Link href="/grown-ups" asChild>
        <Button variant="soft" tone="accent" size="sm">
          🎨 Grown-ups: turn on painted pictures
        </Button>
      </Link>
    </Inline>
  );
}
