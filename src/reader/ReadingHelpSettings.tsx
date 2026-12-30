import { Card, Heading, Inline, Stack } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { InfoTip, SettingSwitch } from '@/ui/InfoTip';

import { Choices } from '@/ui/Choices';
import { pageRests, ReaderSettings, type PageRest, type ReadingHelpValues } from './settings';

const restText: Readonly<Record<PageRest, string>> = {
  short: 'Short',
  normal: 'Normal',
  off: 'Off',
};

const aboutSuggested = 'Each choice starts on ⭐ our pick. Change any of them whenever you like.';

/** An option's words, marked when it is the one we suggest (the starting choice). */
const marked = (text: string, suggested: boolean) => (suggested ? `${text} ⭐ our pick` : text);

/** What each choice starts on: the app's own starting settings. */
const suggested = new ReaderSettings();

/**
 * The grown-up's reading help: word help on a tap, dotted new words, and how
 * long a page rests before the next one opens.
 */
export function ReadingHelpSettings({
  settings,
  onChange,
}: {
  readonly settings: ReadingHelpValues;
  readonly onChange: (changes: Partial<ReadingHelpValues>) => void;
}) {
  return (
    <Card padding="4" radius="lg">
      <Stack gap="4">
        <Inline gap="2" align="center" wrap="nowrap">
          <Heading level="2" size="sm" style={styles.shrink}>
            Reading help for grown-ups
          </Heading>
          <InfoTip label="About reading help">{aboutSuggested}</InfoTip>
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
