import { Heading, Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { ourStory } from './content';

/** Why Lullumi began, in the founder's words. */
export function FounderStory() {
  return (
    <View style={styles.story}>
      {ourStory.paragraphs.map((paragraph) => (
        <Text key={paragraph} role="body">
          {paragraph}
        </Text>
      ))}
      <Text role="body" style={styles.belief}>
        {ourStory.belief}
      </Text>
      <Heading level="3" size="md">
        {ourStory.tagline}
      </Heading>
    </View>
  );
}

const styles = StyleSheet.create({
  // Short enough lines to read easily on a wide screen.
  story: { maxWidth: 720, gap: 16 },
  belief: { fontWeight: '700' },
});
