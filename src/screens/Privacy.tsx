import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';

import { policy, policyUpdated, privacyEmail } from '@/privacy/policy';
import { Page } from '@/ui/Page';
import { withEmail } from '@/ui/withEmail';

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
