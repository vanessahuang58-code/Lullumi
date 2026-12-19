import { Card, Heading, Inline, Stack, Switch, Text, Tooltip } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import type { PassLevel } from '@/reading/match';

import { Choices } from './Choices';
import {
  passLevels,
  readAloudOften,
  readAloudWhat,
  type ReadAloudOften,
  type ReadAloudWhat,
  type ReaderSettingsValues,
} from './settings';

const oftenText: Readonly<Record<ReadAloudOften, string>> = {
  off: 'Off',
  some: 'Sometimes',
  every: 'Every page',
};

const whatText: Readonly<Record<ReadAloudWhat, string>> = {
  word: 'One tricky word',
  page: 'The whole page',
};

const passText: Readonly<Record<PassLevel, string>> = {
  try: 'A good try',
  close: 'Close',
  every: 'Every word',
};

/**
 * The grown-up's reading help: word help on a tap, dotted new words, and how
 * often a page waits for the child to read it aloud before the next one opens.
 */
export function ReadingHelpSettings({
  settings,
  onChange,
}: {
  readonly settings: ReaderSettingsValues;
  readonly onChange: (settings: ReaderSettingsValues) => void;
}) {
  const readAloudOn = settings.readAloud !== 'off';
  return (
    <Card padding="4" radius="lg">
      <Stack gap="4">
        <Inline gap="2" align="center" wrap="nowrap">
          <Heading level="2" size="sm" style={styles.shrink}>
            Reading help for grown-ups
          </Heading>
          <Tooltip.Root>
            <Tooltip.Trigger
              accessible
              accessibilityRole="button"
              accessibilityLabel="About listening"
            >
              <Text role="body" tone="secondary">
                ⓘ
              </Text>
            </Tooltip.Trigger>
            <Tooltip.Content>
              <Text role="bodySm" style={styles.tip}>
                Lullumi listens only where this device can hear on its own, so your child’s voice
                never leaves it. Elsewhere, tap “We read it!” once your child has read. “Skip for
                now” is always there.
              </Text>
            </Tooltip.Content>
          </Tooltip.Root>
        </Inline>
        <Toggle
          label="👆 Tap a word to hear it and learn it"
          checked={settings.wordHelp}
          onChange={(wordHelp) => onChange({ ...settings, wordHelp })}
        />
        <Toggle
          label="┈ Dotted line under new words"
          checked={settings.markNewWords}
          disabled={!settings.wordHelp}
          onChange={(markNewWords) => onChange({ ...settings, markNewWords })}
        />
        <Choices
          label="🎤 Read the page aloud before turning it"
          options={readAloudOften.map((value) => ({ value, text: oftenText[value] }))}
          value={settings.readAloud}
          onChange={(readAloud) => onChange({ ...settings, readAloud })}
        />
        {/* These only matter once read-aloud turns are on. */}
        <Choices
          label="What they read"
          options={readAloudWhat.map((value) => ({ value, text: whatText[value] }))}
          value={settings.readAloudWhat}
          disabled={!readAloudOn}
          onChange={(value) => onChange({ ...settings, readAloudWhat: value })}
        />
        <Choices
          label="What counts as a pass"
          options={passLevels.map((value) => ({ value, text: passText[value] }))}
          value={settings.passLevel}
          disabled={!readAloudOn}
          onChange={(passLevel) => onChange({ ...settings, passLevel })}
        />
        <Toggle
          label="🌙 Also at bedtime"
          checked={settings.readAloudAtBedtime}
          disabled={!readAloudOn}
          onChange={(readAloudAtBedtime) => onChange({ ...settings, readAloudAtBedtime })}
        />
      </Stack>
    </Card>
  );
}

function Toggle({
  label,
  checked,
  disabled = false,
  onChange,
}: {
  readonly label: string;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  return (
    <Inline justify="between" align="center" gap="3" wrap="nowrap">
      <Text role="label" style={styles.shrink}>
        {label}
      </Text>
      <Switch
        checked={checked}
        disabled={disabled}
        accessibilityLabel={label}
        onCheckedChange={onChange}
      />
    </Inline>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  tip: { maxWidth: 280 },
});
