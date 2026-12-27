import { Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { beliefs } from '@/info/content';
import { FounderStory } from '@/info/FounderStory';
import { InfoPage } from '@/ui/InfoPage';

/** Why Lullumi exists and what it stands for. */
export function OurStory() {
  return (
    <InfoPage title="Our story">
      <FounderStory />
      {beliefs.map(({ icon, title, text }) => (
        <Inline key={title} gap="3" align="start" wrap="nowrap">
          <Text role="body" style={styles.icon} accessible={false}>
            {icon}
          </Text>
          <Stack gap="1" style={styles.shrink}>
            <Heading level="3" size="sm">
              {title}
            </Heading>
            <Text role="body" tone="secondary">
              {text}
            </Text>
          </Stack>
        </Inline>
      ))}
    </InfoPage>
  );
}

const styles = StyleSheet.create({
  icon: { fontSize: 32, lineHeight: 40 },
  shrink: { flexShrink: 1 },
});
