import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';

import { questions } from '@/info/content';
import { InfoPage } from '@/ui/InfoPage';

/** Questions parents ask, and how to reach us. */
export function Faq() {
  return (
    <InfoPage title="FAQ & contact">
      {questions.map(({ question, answer }) => (
        <Stack key={question} gap="1">
          <Heading level="2" size="sm">
            {question}
          </Heading>
          <Text role="body" tone="secondary">
            {answer}
          </Text>
        </Stack>
      ))}
      <Stack gap="3">
        <Heading level="2" size="md">
          Contact us
        </Heading>
        <Inline>
          {/* Off until Lullumi has an address for parents to write to. */}
          <Button tone="accent" size="lg" disabled>
            ✉️ Email us (coming soon)
          </Button>
        </Inline>
      </Stack>
    </InfoPage>
  );
}
