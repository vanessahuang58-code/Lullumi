import { useSuspense } from '@data-client/react';
import { Card, Pressable, Slider, Stack, Text, useTheme } from '@reactive/silk-native';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { getReaderSettings } from '@/reader/settings';
import { SettingSwitch } from '@/ui/InfoTip';
import { Choices } from '@/ui/Choices';
import { useWide } from '@/ui/wide';

const bookCounts = ['1', '2', '3', '4', '5', '6'];
const gradeMarks = ['Pre', 'K', '1st', '2nd', '3rd', '4th', '5th'];

/** A slider with its answers under it, the picked one in color. */
function Gauge({
  label,
  marks,
  value,
  onChange,
}: {
  readonly label: string;
  readonly marks: readonly string[];
  readonly value: number;
  readonly onChange: (value: number) => void;
}) {
  const { accent } = useTheme().theme.semantic.color.tones;
  return (
    <Stack gap="1">
      <View style={{ paddingHorizontal: `${50 / marks.length}%` }}>
        <Slider
          accessibilityLabel={label}
          min={0}
          max={marks.length - 1}
          step={1}
          value={[value]}
          onValueChange={([next]) => onChange(next ?? 0)}
        />
      </View>
      <View style={styles.row}>
        {marks.map((mark, i) => (
          <Pressable key={mark} onPress={() => onChange(i)} style={styles.mark}>
            <Text
              role="body"
              tone={i === value ? undefined : 'secondary'}
              style={i === value && { color: accent.text, fontWeight: '800' }}
            >
              {mark}
            </Text>
          </Pressable>
        ))}
      </View>
    </Stack>
  );
}

/** One thing that is already set: its picture, name and what it does, then its control. */
function Setting({
  icon,
  title,
  note,
  children,
}: {
  readonly icon: string;
  readonly title: string;
  readonly note?: string;
  readonly children?: ReactNode;
}) {
  return (
    <Card padding="4" radius="lg">
      <Stack gap="3">
        <View style={styles.head}>
          <Text style={styles.icon}>{icon}</Text>
          <View style={styles.words}>
            <Text role="headingSm">{title}</Text>
            {note ? <Text role="body">{note}</Text> : null}
          </View>
        </View>
        {children}
      </Stack>
    </Card>
  );
}

const folders = [
  {
    icon: '🧒',
    title: 'My child',
    note: 'Grade, language, how books look',
    rows: [
      ['School grade', '1st'],
      ['Language', 'English'],
      ['How books look', 'Picture book'],
    ],
  },
  {
    icon: '🛡️',
    title: 'Safety and account',
    note: 'Safety notes, new stories, your login',
    rows: [
      ['Safety notes', 'All quiet'],
      ['New stories each day', '1'],
      ['Your account', 'See'],
    ],
  },
] as const;

const moreNight = [
  ['Different on weekends', 'Off'],
  ['In bedtime books', 'Just listen'],
  ['Extra-warm night light', 'Off'],
  ['Night Shift reminder', 'On'],
] as const;

/** A setting that opens to change: its name, and what it is now. */
function Line({ label, value }: { readonly label: string; readonly value: string }) {
  const { accent, neutral } = useTheme().theme.semantic.color.tones;
  return (
    <View style={[styles.line, { borderColor: neutral.border }]}>
      <Text role="body" style={styles.words}>
        {label}
      </Text>
      <Text role="body" style={{ color: accent.text, fontWeight: '700' }}>
        {value} ›
      </Text>
    </View>
  );
}

const modes = [
  { value: 'auto', text: '✨ Automatic' },
  { value: 'day', text: '☀️ Day' },
  { value: 'night', text: '🌙 Night' },
] as const;

/** Everything about bedtime in one place. Day needs no rules. */
function NightMode() {
  const [mode, setMode] = useState<(typeof modes)[number]['value']>('auto');
  const [books, setBooks] = useState(2);
  const [music, setMusic] = useState(true);
  const [dark, setDark] = useState(true);
  const [more, setMore] = useState(false);
  return (
    <Setting icon="🌙" title="Night mode" note="Calm books at bedtime. The day is free to explore.">
      <Choices label="Day or night now" options={modes} value={mode} onChange={setMode} />
      <Line label="Bedtime hours" value="6 pm to 6 am" />
      <Stack gap="1">
        <Text role="body">Books at bedtime</Text>
        <Gauge label="Books at bedtime" marks={bookCounts} value={books} onChange={setBooks} />
      </Stack>
      <SettingSwitch label="Bedtime music" checked={music} onChange={setMusic} />
      <SettingSwitch label="Screen goes dark on the last page" checked={dark} onChange={setDark} />
      <Pressable
        accessibilityRole="button"
        aria-expanded={more}
        onPress={() => setMore(!more)}
        style={styles.more}
      >
        <Text role="label">{more ? 'Fewer night choices ▴' : 'More night choices ▾'}</Text>
      </Pressable>
      {more
        ? moreNight.map(([label, value]) => <Line key={label} label={label} value={value} />)
        : null}
    </Setting>
  );
}

/** Every other choice, in two folders that open one at a time. */
function Folders() {
  const [open, setOpen] = useState<string>();
  const { accent, neutral } = useTheme().theme.semantic.color.tones;
  return (
    <Stack gap="3">
      <Text role="headingSm">Everything else</Text>
      {folders.map(({ icon, title, note, rows }) => {
        const picked = title === open;
        return (
          <Stack key={title} gap="3">
            <Pressable
              accessibilityRole="button"
              aria-expanded={picked}
              onPress={() => setOpen(picked ? undefined : title)}
              style={[
                styles.tile,
                { borderColor: picked ? accent.solid : neutral.border },
                picked && { backgroundColor: accent.subtle },
              ]}
            >
              <Text style={styles.icon}>{icon}</Text>
              <View style={styles.words}>
                <Text role="headingSm">{title}</Text>
                <Text role="bodySm" tone="secondary">
                  {note}
                </Text>
              </View>
              <Text role="headingSm">{picked ? '▴' : '▾'}</Text>
            </Pressable>
            {picked ? (
              <Card padding="4" radius="lg">
                {rows.map(([label, value]) => (
                  <Line key={label} label={label} value={value} />
                ))}
              </Card>
            ) : null}
          </Stack>
        );
      })}
    </Stack>
  );
}

/** What is already set for the child, with the few things a parent may want to change up front. */
export function ParentControls() {
  const { name } = useSuspense(getReaderSettings);
  const [autopilot, setAutopilot] = useState(true);
  const [grade, setGrade] = useState(2);
  const [wait, setWait] = useState(true);
  const wide = useWide();

  return (
    <Stack gap="5">
      <Text role="body">✓ Everything is already set for {name}. Change only what you want.</Text>
      <View style={wide ? styles.beside : styles.stacked}>
        <View style={wide ? [styles.stacked, styles.half] : styles.stacked}>
          <Setting
            icon="✨"
            title="How hard the words are"
            note={
              autopilot
                ? `After each book ${name} says if it was too easy, just right or too hard. The next books fit better.`
                : 'You pick the level.'
            }
          >
            <SettingSwitch label="Autopilot" checked={autopilot} onChange={setAutopilot} />
            {autopilot ? null : (
              <Gauge
                label="How hard the words are"
                marks={gradeMarks}
                value={grade}
                onChange={setGrade}
              />
            )}
          </Setting>
          <Setting
            icon="⏳"
            title="Wait before a page turns"
            note="5 seconds, so kids look and read before they flip."
          >
            <SettingSwitch label="Page wait" checked={wait} onChange={setWait} />
          </Setting>
          {wide ? <Folders /> : null}
        </View>
        <View style={wide && styles.half}>
          <NightMode />
        </View>
      </View>
      {wide ? null : <Folders />}
    </Stack>
  );
}

const styles = StyleSheet.create({
  stacked: { gap: 16 },
  beside: { flexDirection: 'row', gap: 16, alignItems: 'stretch' },
  half: { flex: 1 },
  row: { flexDirection: 'row' },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderWidth: 2,
    borderRadius: 18,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  icon: { fontSize: 28, lineHeight: 38 },
  words: { flex: 1, gap: 2 },
  more: { paddingVertical: 10 },
  mark: { flex: 1, alignItems: 'center', paddingVertical: 4 },
});
