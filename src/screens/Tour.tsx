import { useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Stack as Screen, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { MyHero } from '@/avatar/MyHero';
import { crewPictures } from '@/crew/friends';
import { getReaderSettings, nameSoundOf } from '@/reader/settings';
import { shelfNames } from '@/stories/catalog';
import { storybook } from '@/theme/palette';
import { coversFor, guideAt, guideLine, guides, tourSteps, type Guide } from '@/tour/steps';
import { Loaded } from '@/ui/Loaded';
import { Page } from '@/ui/Page';
import { useRecordings, useStoryteller } from '@/reading/useStoryteller';
import { ReadToMe } from '@/ui/ReadToMe';
import { tapSize } from '@/ui/tapSize';

/**
 * The library tour. Nothing leads here since the character builder opens the
 * dashboard instead (Vanessa, 12-29). Lumi by day or
 * Luna at night shows the child, and the grown-up beside them, each part of
 * the library, then opens it.
 */
export function Tour() {
  return (
    <>
      <Screen.Screen options={{ title: 'Your library tour' }} />
      <Loaded>
        <Walk />
      </Loaded>
    </>
  );
}

function Walk() {
  const settings = useSuspense(getReaderSettings);
  const { name } = settings;
  const router = useRouter();
  const [guide] = useState<Guide>(() => guideAt(new Date()));
  const [stepIndex, setStepIndex] = useState(0);
  const step = tourSteps[stepIndex]!;
  const last = stepIndex === tourSteps.length - 1;
  const night = guide === 'luna';
  useStoryteller(night ? 'night' : 'day', name, nameSoundOf(settings));
  const open = () => router.replace('/library');
  const covers = coversFor(step);
  const line = guideLine(step, name, guide);
  // The guide can have the child's name.
  useRecordings(`${step.title}. ${guideLine(step, '{name}', guide)}`, true);

  return (
    <Page>
      <Stack gap="5">
        <Inline gap="3" justify="between" align="center">
          <Text role="caption" tone="secondary">
            Tour · {stepIndex + 1} of {tourSteps.length}
          </Text>
          <Button variant="ghost" tone="neutral" size="sm" style={tapSize.least} onPress={open}>
            Skip tour
          </Button>
        </Inline>

        <View style={[styles.scene, night && styles.night]}>
          <Image
            source={crewPictures[guide]}
            accessibilityLabel={`${guides[guide]}, your guide`}
            contentFit="contain"
            style={styles.guide}
          />
          <MyHero show="whole" size={190} />
          <View style={styles.bubble}>
            <Heading level="1" size="sm" style={styles.bubbleTitle}>
              {step.title}
            </Heading>
            <Inline gap="3" align="center" wrap="nowrap">
              <ReadToMe size="small" text={`${step.title}. ${line}`} />
              <Text role="body" style={styles.bubbleText}>
                {line}
              </Text>
            </Inline>
          </View>
        </View>

        {covers.length > 0 ? (
          <Stack gap="2">
            <Inline gap="3" justify="center" wrap="wrap">
              {covers.map((story) => (
                <Image
                  key={story.id}
                  source={story.cover}
                  style={styles.cover}
                  contentFit="cover"
                  accessibilityLabel={story.title}
                />
              ))}
            </Inline>
            <Text role="caption" tone="secondary" style={styles.center}>
              {step.shelves.map((s) => shelfNames[s]).join(' · ')}
            </Text>
          </Stack>
        ) : null}

        <Card padding="4" radius="lg">
          <Text role="bodySm" tone="secondary">
            <Text role="bodySm" style={styles.bold}>
              For grown-ups:{' '}
            </Text>
            {step.grownUps}
          </Text>
        </Card>

        <Inline gap="3" justify="center">
          <Button
            variant="soft"
            tone="neutral"
            size="lg"
            disabled={stepIndex === 0}
            onPress={() => setStepIndex(stepIndex - 1)}
          >
            Back
          </Button>
          <Button tone="accent" size="lg" onPress={last ? open : () => setStepIndex(stepIndex + 1)}>
            {last ? '📚 Let’s read!' : 'Next'}
          </Button>
        </Inline>
      </Stack>
    </Page>
  );
}

const styles = StyleSheet.create({
  scene: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 24,
    backgroundColor: storybook.tab,
  },
  night: { backgroundColor: storybook.sky },
  guide: { width: 150, height: 150, flexShrink: 0 },
  bubble: {
    flexBasis: 220,
    flexGrow: 1,
    maxWidth: 420,
    gap: 6,
    padding: 16,
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    backgroundColor: storybook.paper,
    borderWidth: 2,
    borderColor: storybook.edge,
  },
  bubbleTitle: { color: storybook.accent, fontSize: 18 },
  bubbleText: { flexShrink: 1, color: storybook.ink, fontSize: 20, lineHeight: 28 },
  cover: { width: 96, height: 128, borderRadius: 12 },
  center: { textAlign: 'center' },
  bold: { fontWeight: '700' },
});
