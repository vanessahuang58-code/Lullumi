import { Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { mission, ourStory } from '@/info/content';
import { GlowHeading } from '@/ui/GlowHeading';
import { InfoPage } from '@/ui/InfoPage';

/** Why Lullumi exists and what it stands for. */
export function OurStory() {
  return (
    <InfoPage title="Our story">
      {ourStory.map((paragraph) => (
        <Text key={paragraph} role="body">
          {paragraph}
        </Text>
      ))}
      <GlowHeading level="2" size="md">
        {mission.promise}
      </GlowHeading>
      {mission.beliefs.map(({ icon, title, text }) => (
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
