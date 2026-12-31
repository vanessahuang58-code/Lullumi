import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';

import { questions, supportEmail } from '@/info/content';
import { GlowHeading } from '@/ui/GlowHeading';
import { InfoPage } from '@/ui/InfoPage';

/** How to reach us, then the questions parents ask most. */
export function Contact() {
  return (
    <InfoPage title="Contact">
      <Stack gap="3">
        <Text role="body">
          A question, an idea or a story to tell us? We would love to hear it.
        </Text>
        <Inline>
          <Link href={`mailto:${supportEmail}`} asChild>
            <Button tone="accent" size="lg">
              ✉️ Email us
            </Button>
          </Link>
        </Inline>
        {/* Written out too, for a computer with no mail app to open. */}
        <Text role="body" selectable>
          {supportEmail}
        </Text>
      </Stack>
      <GlowHeading level="2" size="md">
        Questions parents ask
      </GlowHeading>
      {questions.map(({ question, answer }) => (
        <Stack key={question} gap="1">
          <Heading level="3" size="sm">
            {question}
          </Heading>
          <Text role="body" tone="secondary">
            {answer}
          </Text>
        </Stack>
      ))}
    </InfoPage>
  );
}
