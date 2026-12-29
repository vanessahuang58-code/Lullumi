import { useController, useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';

import { getAvatarLook } from '@/avatar/look';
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
          Your child’s own character can now star in the pictures of stories your family makes. For
          that, we send our picture maker the character’s hair, skin and clothes, and whether it is
          a girl or a boy, never a name. Until you agree, those pictures show a child we made up.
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

/** In the story maker, for a family with a character: where a grown-up gives that fresh OK. */
export function PromiseUpdateLink() {
  const family = useSuspense(getFamilyProfile);
  const account = useSuspense(getAccount);
  const look = useSuspense(getAvatarLook);
  if (!look.made || !agreedToOlderPromise(family, account)) return null;
  return (
    <Inline>
      <Link href="/grown-ups" asChild>
        <Button variant="soft" tone="accent" size="sm">
          🎨 Grown-ups: put their character in the pictures
        </Button>
      </Link>
    </Inline>
  );
}
