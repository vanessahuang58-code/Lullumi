import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';

import { questions } from '@/info/content';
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
          {/* Off until Lullumi has an address for parents to write to. */}
          <Button tone="accent" size="lg" disabled>
            ✉️ Email us (coming soon)
          </Button>
        </Inline>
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
