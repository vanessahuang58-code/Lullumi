import { Card, Heading, Inline, Stack } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { passLevels, type PassLevel } from '@/reading/match';
import { InfoTip, SettingSwitch } from '@/ui/InfoTip';

import { Choices } from '@/ui/Choices';
import {
  pageRests,
  ReaderSettings,
  readAloudOften,
  readAloudWhat,
  type PageRest,
  type ReadAloudOften,
  type ReadAloudWhat,
  type ReadingHelpValues,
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

const restText: Readonly<Record<PageRest, string>> = {
  short: 'Short',
  normal: 'Normal',
  off: 'Off',
};

const aboutListening =
  'Lullumi listens only where this device can hear on its own, so your child’s voice never leaves it. Elsewhere, tap “We read it!” once your child has read. “Skip for now” is always there.';

const aboutSuggested = 'Each choice starts on ⭐ our pick. Change any of them whenever you like.';

/** An option's words, marked when it is the one we suggest (the starting choice). */
const marked = (text: string, suggested: boolean) => (suggested ? `${text} ⭐ our pick` : text);

/** What each choice starts on: the app's own starting settings. */
const suggested = new ReaderSettings();

/**
 * The grown-up's reading help: word help on a tap, dotted new words, and how
 * often a page waits for the child to read it aloud before the next one opens.
 */
export function ReadingHelpSettings({
  settings,
  onChange,
}: {
  readonly settings: ReadingHelpValues;
  readonly onChange: (changes: Partial<ReadingHelpValues>) => void;
}) {
  const readAloudOn = settings.readAloud !== 'off';
  return (
    <Card padding="4" radius="lg">
      <Stack gap="4">
        <Inline gap="2" align="center" wrap="nowrap">
          <Heading level="2" size="sm" style={styles.shrink}>
            Reading help for grown-ups
          </Heading>
          <InfoTip label="About reading help">{`${aboutSuggested} ${aboutListening}`}</InfoTip>
        </Inline>
        <SettingSwitch
          label="👆 Tap a word to hear it and learn it"
          checked={settings.wordHelp}
          onChange={(wordHelp) => onChange({ wordHelp })}
        />
        <SettingSwitch
          label="┈ Dotted line under new words"
          checked={settings.markNewWords}
          disabled={!settings.wordHelp}
          onChange={(markNewWords) => onChange({ markNewWords })}
        />
        <Choices
          label="🎤 Read the page aloud before turning it"
          options={readAloudOften.map((value) => ({
            value,
            text: marked(oftenText[value], value === suggested.readAloud),
          }))}
          value={settings.readAloud}
          onChange={(readAloud) => onChange({ readAloud })}
        />
        {/* These only matter once read-aloud turns are on. */}
        <Choices
          label="What they read"
          options={readAloudWhat.map((value) => ({
            value,
            text: marked(whatText[value], value === suggested.readAloudWhat),
          }))}
          value={settings.readAloudWhat}
          disabled={!readAloudOn}
          onChange={(value) => onChange({ readAloudWhat: value })}
        />
        <Choices
          label="What counts as a pass"
          options={passLevels.map((value) => ({
            value,
            text: marked(passText[value], value === suggested.passLevel),
          }))}
          value={settings.passLevel}
          disabled={!readAloudOn}
          onChange={(passLevel) => onChange({ passLevel })}
        />
        <SettingSwitch
          label="🌙 Also at bedtime"
          checked={settings.readAloudAtBedtime}
          disabled={!readAloudOn}
          onChange={(readAloudAtBedtime) => onChange({ readAloudAtBedtime })}
        />
        {/* By day a page rests from when it opens; at bedtime, once the narrator finishes it. */}
        <Choices
          label="🌙 Short pause before the next page"
          options={pageRests.map((value) => ({
            value,
            text: marked(restText[value], value === suggested.pageRest),
          }))}
          value={settings.pageRest}
          onChange={(pageRest) => onChange({ pageRest })}
        />
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
});
