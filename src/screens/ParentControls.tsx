import { useSuspense } from '@data-client/react';
import {
  Card,
  Inline,
  Pressable,
  Slider,
  Stack,
  Switch,
  Text,
  useTheme,
} from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import picture from '@/assets/books/super-sneeze/page-01.webp';
import { getReaderSettings } from '@/reader/settings';
import { storyPages, storyVersion } from '@/stories/starter/reading';
import sample from '@/stories/starter/super-sneeze';
import { schoolGrades } from '@/words/grades';

/** The sample page's harder words, dotted as in a book. */
const hardWords = /(sparkly|cinnamon|comet)/;

const bookCounts = ['1', '2', '3', '4', '5', '6'];
const gradeMarks = ['Pre', 'K', '1st', '2nd', '3rd', '4th', '5th'];

/** One question with a slider: the answers sit under it, the picked one in color. */
function Gauge({
  question,
  marks,
  value,
  onChange,
  aside,
}: {
  readonly question: string;
  readonly marks: readonly string[];
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly aside?: string;
}) {
  const { accent } = useTheme().theme.semantic.color.tones;
  return (
    <Card padding="4" radius="lg">
      <Stack gap="2">
        <Text role="headingSm">{question}</Text>
        <View style={{ paddingHorizontal: `${50 / marks.length}%` }}>
          <Slider
            accessibilityLabel={question}
            min={0}
            max={marks.length - 1}
            step={1}
            value={[value]}
            onValueChange={([next]) => onChange(next ?? 0)}
          />
        </View>
        <View style={styles.marks}>
          {marks.map((mark, i) => (
            <Pressable key={mark} onPress={() => onChange(i)} style={styles.mark}>
              <Text
                role="body"
                tone={i === value ? undefined : 'secondary'}
                style={[styles.center, i === value && { color: accent.text, fontWeight: '800' }]}
              >
                {mark}
              </Text>
            </Pressable>
          ))}
        </View>
        {aside ? <Text role="body">{aside}</Text> : null}
      </Stack>
    </Card>
  );
}

/** One thing a book can ask the child to do, on or off. */
function OnOff({
  icon,
  title,
  note,
  on,
  onChange,
}: {
  readonly icon: string;
  readonly title: string;
  readonly note: string;
  readonly on: boolean;
  readonly onChange: (on: boolean) => void;
}) {
  return (
    <Card padding="4" radius="lg">
      <Inline gap="3" align="center" wrap="nowrap">
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.words}>
          <Text role="headingSm">{title}</Text>
          <Text role="body">{note}</Text>
        </View>
        <Text role="headingSm">{on ? 'On' : 'Off'}</Text>
        <Switch accessibilityLabel={title} checked={on} onCheckedChange={onChange} />
      </Inline>
    </Card>
  );
}

const folders = [
  {
    icon: '🧒',
    title: 'My child',
    note: 'Name, character, language',
    rows: [
      ['Name', 'Mia'],
      ['How to say it', 'MEE-uh'],
      ['Character', 'Change'],
      ['Language', 'English'],
    ],
  },
  {
    icon: '📖',
    title: 'Reading',
    note: 'How books look and how your child reads',
    rows: [
      ['How books look', 'Picture book'],
      ['Wait before a page turns', 'Normal'],
      ['Read out loud: how often', 'Sometimes'],
      ['Read out loud: how much', 'The whole page'],
      ['Read out loud: what counts', 'A good try'],
      ['Read out loud at bedtime', 'Off'],
      ['Repeat after me: how much', 'A few words'],
      ['Repeat after me: time to answer', 'Normal'],
    ],
  },
  {
    icon: '🌙',
    title: 'Day and night',
    note: 'Music, night light, what happens at bedtime',
    rows: [
      ['Day or night', 'Follows the clock'],
      ['What your child does at night', 'One choice'],
      ['Music', 'On'],
      ['Screen goes dark on the last page', 'On'],
      ['Extra-warm night light', 'Off'],
      ['Night Shift reminder', 'On'],
    ],
  },
  {
    icon: '🛡️',
    title: 'Safety and account',
    note: 'Safety notes, new stories a day, your login',
    rows: [
      ['Safety notes', 'All quiet'],
      ['New stories each day', '3'],
      ['Where true facts come from', 'See'],
      ['Your account', 'See'],
    ],
  },
] as const;

/** Every other choice, in four folders that open one at a time. */
function Folders({ phone, name }: { readonly phone: boolean; readonly name: string }) {
  const [open, setOpen] = useState<string>();
  const { accent, neutral } = useTheme().theme.semantic.color.tones;
  const shown = folders.find((f) => f.title === open);
  const list = shown ? (
    <Card padding="4" radius="lg">
      <View style={phone ? undefined : styles.columns}>
        {shown.rows.map(([label, value]) => (
          <View
            key={label}
            style={[styles.line, !phone && styles.column, { borderColor: neutral.border }]}
          >
            <Text role="body" style={styles.words}>
              {label}
            </Text>
            <Text role="body" style={{ color: accent.text, fontWeight: '700' }}>
              {label === 'Name' ? name : value} ›
            </Text>
          </View>
        ))}
      </View>
    </Card>
  ) : null;
  return (
    <Stack gap="3">
      <Text role="headingSm">Everything else</Text>
      <View style={phone ? styles.stacked : styles.tiles}>
        {folders.map(({ icon, title, note }) => {
          const picked = title === open;
          return (
            <View key={title} style={phone ? styles.stacked : styles.half}>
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
              {phone && picked ? list : null}
            </View>
          );
        })}
      </View>
      {phone ? null : list}
    </Stack>
  );
}

/** What a parent sets, beside a book page that changes with it. */
export function ParentControls() {
  const { name } = useSuspense(getReaderSettings);
  const [aloud, setAloud] = useState(false);
  const [repeat, setRepeat] = useState(true);
  const [grade, setGrade] = useState(2);
  const [books, setBooks] = useState(2);
  const phone = useWindowDimensions().width < 640;
  const { accent } = useTheme().theme.semantic.color.tones;
  const words = storyPages(sample, storyVersion(schoolGrades[grade]!, 'right'), name)[0]!;
  return (
    <Stack gap="4">
      <View style={phone ? styles.stacked : styles.beside}>
        <View style={[styles.page, !phone && styles.half]}>
          <Text role="label" style={styles.sampleTitle}>
            What {name} will see
          </Text>
          <View>
            <Image
              source={picture}
              contentFit="cover"
              contentPosition="bottom"
              style={phone ? styles.wide : styles.tall}
            />
            <Text style={styles.sound}>🔊</Text>
          </View>
          <Text role="body" style={styles.story}>
            {words.split(hardWords).map((part, i) =>
              i % 2 ? (
                <Text key={i} style={[styles.story, styles.hard]}>
                  {part}
                </Text>
              ) : (
                part
              ),
            )}
          </Text>
          {repeat ? (
            <View style={[styles.badge, { backgroundColor: accent.solid }]}>
              <Text role="label" style={styles.onBadge}>
                🔁 Repeat after me
              </Text>
            </View>
          ) : null}
          {aloud ? (
            <View style={[styles.badge, { backgroundColor: accent.solid }]}>
              <Text role="label" style={styles.onBadge}>
                🗣️ Your turn to read!
              </Text>
            </View>
          ) : null}
        </View>
        <View style={[styles.gauges, !phone && styles.half]}>
          <OnOff
            icon="🔁"
            title="Repeat after me"
            note={`We say a few words, and ${name} says them back.`}
            on={repeat}
            onChange={setRepeat}
          />
          <OnOff
            icon="🗣️"
            title="Read out loud"
            note={`${name} reads some pages out loud.`}
            on={aloud}
            onChange={setAloud}
          />
          <Gauge
            question="How hard are the words?"
            marks={gradeMarks}
            value={grade}
            onChange={setGrade}
            aside={`✨ Autopilot is on. It moves this for you as ${name} grows.`}
          />
          <Gauge
            question="How many books at bedtime?"
            marks={bookCounts}
            value={books}
            onChange={setBooks}
            aside="🌙 Bedtime is 7 pm to 6 am."
          />
        </View>
      </View>
      <Folders phone={phone} name={name} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  stacked: { gap: 16 },
  beside: { flexDirection: 'row', gap: 20, alignItems: 'stretch' },
  half: { flex: 1 },
  tiles: { flexDirection: 'row', gap: 12 },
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
  gauges: { gap: 14 },
  page: { borderRadius: 20, padding: 14, gap: 12, backgroundColor: '#fff8e7' },
  sampleTitle: { color: '#6b4f2a', textAlign: 'center' },
  wide: { width: '100%', aspectRatio: 1.9, borderRadius: 12 },
  tall: { width: '100%', aspectRatio: 1.15, borderRadius: 12 },
  sound: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    fontSize: 24,
    lineHeight: 48,
    width: 48,
    borderRadius: 24,
    textAlign: 'center',
    backgroundColor: '#fff8e7',
  },
  icon: { fontSize: 28, lineHeight: 38 },
  words: { flex: 1, gap: 2 },
  onBadge: { color: '#ffffff' },
  badge: { alignSelf: 'center', borderRadius: 999, paddingVertical: 6, paddingHorizontal: 14 },
  story: { color: '#2b2140', fontSize: 19, lineHeight: 29 },
  hard: { textDecorationLine: 'underline', textDecorationStyle: 'dotted', fontWeight: '700' },
  marks: { flexDirection: 'row' },
  mark: { flex: 1, alignItems: 'center', paddingVertical: 4 },
  center: { textAlign: 'center' },
});
