import { useSuspense } from '@data-client/react';
import { Card, Pressable, Slider, Stack, Text, useTheme } from '@reactive/silk-native';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { getReaderSettings } from '@/reader/settings';
import { SettingSwitch } from '@/ui/InfoTip';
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
    <Card padding="4" radius="lg" style={useWide() ? styles.half : undefined}>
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
      ['Wait before a page turns', 'Normal'],
    ],
  },
  {
    icon: '🌙',
    title: 'Day and night',
    note: 'When night starts, music, night light',
    rows: [
      ['Night starts', '6 pm'],
      ['Day starts', '6 am'],
      ['Different on weekends', 'Off'],
      ['In bedtime books', 'Just listen'],
      ['Music', 'On'],
      ['Screen goes dark on the last page', 'On'],
      ['Extra-warm night light', 'Off'],
      ['Night Shift reminder', 'On'],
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

/** Every other choice, in three folders that open one at a time. */
function Folders({ wide }: { readonly wide: boolean }) {
  const [open, setOpen] = useState<string>();
  const { accent, neutral } = useTheme().theme.semantic.color.tones;
  const shown = folders.find((f) => f.title === open);
  const list = shown ? (
    <Card padding="4" radius="lg">
      <View style={wide && styles.columns}>
        {shown.rows.map(([label, value]) => (
          <View
            key={label}
            style={[styles.line, wide && styles.column, { borderColor: neutral.border }]}
          >
            <Text role="body" style={styles.words}>
              {label}
            </Text>
            <Text role="body" style={{ color: accent.text, fontWeight: '700' }}>
              {value} ›
            </Text>
          </View>
        ))}
      </View>
    </Card>
  ) : null;
  return (
    <Stack gap="3">
      <Text role="headingSm">Want to change more?</Text>
      <View style={wide ? styles.beside : styles.stacked}>
        {folders.map(({ icon, title, note }) => {
          const picked = title === open;
          return (
            <View key={title} style={wide ? styles.half : styles.stacked}>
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
              {!wide && picked ? list : null}
            </View>
          );
        })}
      </View>
      {wide ? list : null}
    </Stack>
  );
}

/** What is already set for the child, with the few things a parent may want to change up front. */
export function ParentControls() {
  const { name } = useSuspense(getReaderSettings);
  const [autopilot, setAutopilot] = useState(true);
  const [grade, setGrade] = useState(2);
  const [books, setBooks] = useState(2);
  const wide = useWide();

  return (
    <Stack gap="5">
      <Text role="body">✓ Everything is already set for {name}. Change only what you want.</Text>
      <View style={wide ? styles.beside : styles.stacked}>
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
          icon="🌙"
          title="Night starts at 6 pm"
          note={`It switches by itself, by the clock on this device. We picked 6 pm for ${name}’s age.`}
        />
        <Setting icon="📚" title="Books each night">
          <Gauge label="Books each night" marks={bookCounts} value={books} onChange={setBooks} />
        </Setting>
      </View>
      <Folders wide={wide} />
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
    flexGrow: 1,
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderWidth: 2,
    borderRadius: 18,
  },
  columns: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 32 },
  column: { flexBasis: '45%', flexGrow: 1 },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  icon: { fontSize: 28, lineHeight: 38 },
  words: { flex: 1, gap: 2 },
  mark: { flex: 1, alignItems: 'center', paddingVertical: 4 },
});
