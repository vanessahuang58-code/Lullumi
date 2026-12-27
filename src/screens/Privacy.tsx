import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { Fragment } from 'react';
import { Text as PlainText } from 'react-native';

import { policy, policyUpdated, privacyEmail } from '@/privacy/policy';
import { Page } from '@/ui/Page';

/** Lullumi's privacy policy, public for parents and for Google's sign-in page. */
export function Privacy() {
  return (
    <Page>
      <Screen.Screen options={{ title: 'Privacy policy' }} />
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/" replace asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg">
            Lullumi privacy policy
          </Heading>
        </Inline>
        <Text role="bodySm" tone="secondary">
          Last updated {policyUpdated} · Questions: {withEmail(privacyEmail)}
        </Text>
        {policy.map((section) => (
          <Stack gap="2" key={section.title}>
            <Heading level="2" size="md">
              {section.title}
            </Heading>
            {section.text?.map((paragraph) => (
              <Text role="body" key={paragraph}>
                {withEmail(paragraph)}
              </Text>
            ))}
            {section.points?.map((point) => (
              <Text role="body" key={point}>
                {'•  '}
                {withEmail(point)}
              </Text>
            ))}
          </Stack>
        ))}
      </Stack>
    </Page>
  );
}

/**
 * Splits text at each "@" into its own piece, so our host doesn't rewrite the
 * email address in the served page (it hides addresses it finds behind a
 * script, which breaks reading the page without one). Readers see it whole.
 */
function withEmail(text: string) {
  const [first, ...rest] = text.split('@');
  return (
    <>
      {first}
      {rest.map((after, i) => (
        <Fragment key={i}>
          <PlainText>@</PlainText>
          {after}
        </Fragment>
      ))}
    </>
  );
}
