import { useSuspense } from '@data-client/react';
import { Pressable, Switch, Text } from '@reactive/silk-native';
import type { ImageSource } from 'expo-image';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import childIcon from '@/assets/dashboard/child-night.svg';
import games from '@/assets/dashboard/galaxies/games.webp';
import make from '@/assets/dashboard/galaxies/make.webp';
import night from '@/assets/dashboard/galaxies/night.webp';
import lookOne from '@/assets/dashboard/look-1.webp';
import lookTwo from '@/assets/dashboard/look-2.webp';
import moonIcon from '@/assets/dashboard/moon-night.svg';
import shieldIcon from '@/assets/dashboard/shield-night.svg';
import { getReaderSettings } from '@/reader/settings';
import { brand, playful } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { useWide } from '@/ui/wide';

/** Some answers to pick one from, side by side in one pill. */
function Pick({
  label,
  options,
  value,
  onChange,
}: {
  readonly label: string;
  readonly options: readonly string[];
  readonly value: number;
  readonly onChange: (value: number) => void;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.pick}>
      {options.map((option, i) => (
        <Pressable
          key={option}
          accessibilityRole="radio"
          aria-checked={i === value}
          onPress={() => onChange(i)}
          style={[styles.option, i === value && styles.picked]}
        >
          <Text style={[styles.optionWords, i === value && styles.pickedWords]}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/** A small number to turn up or down. */
function Count({
  label,
  value,
  most,
  onChange,
}: {
  readonly label: string;
  readonly value: number;
  readonly most: number;
  readonly onChange: (value: number) => void;
}) {
  const button = (sign: string, name: string, next: number) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}: ${label}`}
      onPress={() => onChange(Math.min(most, Math.max(1, next)))}
      style={styles.step}
    >
      <Text style={styles.stepWords}>{sign}</Text>
    </Pressable>
  );
  return (
    <View style={styles.count}>
      {button('−', 'Fewer', value - 1)}
      <Text style={styles.number}>{value}</Text>
      {button('+', 'More', value + 1)}
    </View>
  );
}

/** One setting: its name and what it does, with its control beside it, or under it when it's wide. */
function Row({
  label,
  help,
  value,
  under = false,
  children,
}: {
  readonly label: string;
  readonly help?: string;
  /** What it is now, for a setting that opens to change. */
  readonly value?: string;
  readonly under?: boolean;
  readonly children?: ReactNode;
}) {
  const wide = useWide();
  return (
    <View style={[styles.setting, under && !wide && styles.under]}>
      <View style={[styles.words, under && !wide && styles.whole]}>
        <Text style={styles.label}>{label}</Text>
        {help ? <Text style={styles.help}>{help}</Text> : null}
      </View>
      {value ? <Text style={styles.value}>{value} ›</Text> : null}
      {children}
    </View>
  );
}

/** Settings that belong together, on one pane of glass. */
function Group({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.pane}>{children}</View>
    </View>
  );
}

const looks = [
  { name: '1 page', about: 'One picture, with its words under it.', phone: '' },
  {
    name: '2 pages',
    about: 'Two pages side by side, each with its own picture.',
    phone: ' On a phone, one sits under the other.',
  },
  {
    name: 'More words',
    about: 'The words of two pages, with one picture.',
    phone: ' On a phone, the words sit under it.',
  },
] as const;

/** A small open book showing the look that is picked, with a real page of ours in it. */
function LookPreview({ look, name }: { readonly look: number; readonly name: string }) {
  const wide = useWide();
  const first =
    'I am a bagel. I have a hole in my middle. I keep all my plans in there. I have a lot of plans!';
  const second = `Every Sunday, ${name} sits down for breakfast. And I tell everyone what to do. We do it my way!`;
  const words = (text: string) => <Text style={styles.tinyWords}>{text}</Text>;
  const page = (picture: ImageSource | number, text: string) => (
    <View style={styles.leaf}>
      <Image source={picture} style={styles.painting} />
      {words(text)}
    </View>
  );
  return (
    <View style={styles.preview} accessibilityLiveRegion="polite">
      <View aria-hidden style={styles.stage}>
        <View style={[styles.book, look === 0 && styles.bookOfOne]}>
          {look === 2 ? (
            <>
              <View style={[styles.leaf, styles.allWords]}>
                {words(first)}
                {words(second)}
              </View>
              <View style={styles.leaf}>
                <Image source={lookOne} style={styles.painting} />
              </View>
            </>
          ) : (
            <>
              {page(lookOne, first)}
              {look === 1 ? page(lookTwo, second) : null}
            </>
          )}
          {look === 0 ? null : <View style={styles.spine} />}
        </View>
      </View>
      <View style={styles.caption}>
        <Text style={styles.label}>{looks[look]!.name}</Text>
        <Text style={styles.help}>
          {looks[look]!.about}
          {wide ? null : looks[look]!.phone}
        </Text>
      </View>
    </View>
  );
}

function ChildPreferences({
  name,
  look,
  onLook,
}: {
  readonly name: string;
  readonly look: number;
  readonly onLook: (look: number) => void;
}) {
  const wide = useWide();
  const [autopilot, setAutopilot] = useState(true);
  const [wait, setWait] = useState(true);
  const [grade, setGrade] = useState(2);
  return (
    <>
      <Group title={`About ${name}`}>
        <Row label="School grade" value="1st grade" />
        <Row label="Language" value="English" />
      </Group>
      <Group title="Reading">
        <Row
          label="Autopilot"
          help={`After each book ${name} says too easy, just right or too hard. The words adjust.`}
        >
          <Switch
            accessibilityLabel="Autopilot"
            checked={autopilot}
            onCheckedChange={setAutopilot}
          />
        </Row>
        {autopilot ? null : (
          <Row label="How hard the words are" under>
            <Pick
              label="How hard the words are"
              options={['Pre', 'K', '1', '2', '3', '4', '5']}
              value={grade}
              onChange={setGrade}
            />
          </Row>
        )}
        <Row label="How books look" under>
          <Pick
            label="How books look"
            options={looks.map((each) => each.name)}
            value={look}
            onChange={onLook}
          />
          {wide ? null : <LookPreview look={look} name={name} />}
        </Row>
        <Row label="Page wait" help="5 seconds before a page can turn.">
          <Switch accessibilityLabel="Page wait" checked={wait} onCheckedChange={setWait} />
        </Row>
      </Group>
    </>
  );
}

function NightSettings({ name }: { readonly name: string }) {
  const [mode, setMode] = useState(0);
  const [books, setBooks] = useState(3);
  const [does, setDoes] = useState(0);
  const [on, setOn] = useState({ nudge: true, music: true, dark: true, warm: false, shift: true });
  const flip = (key: keyof typeof on, label: string, help?: string) => (
    <Row label={label} help={help}>
      <Switch
        accessibilityLabel={label}
        checked={on[key]}
        onCheckedChange={(value) => setOn({ ...on, [key]: value })}
      />
    </Row>
  );
  return (
    <>
      <Group title="When">
        <Row label="Day or night" under>
          <Pick
            label="Day or night"
            options={['Automatic', 'Day', 'Night']}
            value={mode}
            onChange={setMode}
          />
        </Row>
        <Row label="Bedtime hours" value="6 pm to 6 am" />
        <Row label="Different on weekends" value="Off" />
      </Group>
      <Group title="Bedtime books">
        <Row label="Books each night">
          <Count label="Books each night" value={books} most={6} onChange={setBooks} />
        </Row>
        <Row label={`What ${name} does`} under>
          <Pick
            label={`What ${name} does`}
            options={['Just listen', 'One choice', 'Every choice']}
            value={does}
            onChange={setDoes}
          />
        </Row>
      </Group>
      <Group title="Falling asleep">
        {flip('nudge', 'Gentle goodnight', `Asks “Are you tired yet?” ${name} can say no twice.`)}
        {flip('music', 'Calm music')}
        {flip('dark', 'Pages get dimmer at the end')}
        {flip('warm', 'Extra-warm night light')}
        {flip('shift', 'Night Shift reminder')}
      </Group>
    </>
  );
}

function SafetyAndAccount() {
  return (
    <>
      <Group title="Safety">
        <Row
          label="Safety notes"
          help="We tell you if a story idea worries us."
          value="All quiet"
        />
      </Group>
      <Group title="New stories">
        <Row label="2 a day through January 1" help="Then 1 a day. Made today: 1 of 2." />
      </Group>
      <Group title="Account">
        <Row label="Plan" value="Free" />
        <Row label="Email and password" value="Change" />
        <Row label="Log out or delete account" value="Open" />
      </Group>
    </>
  );
}

interface Section {
  readonly id: 'child' | 'night' | 'safety';
  readonly title: string;
  /** What is set now, at a glance. */
  readonly now: string;
  readonly galaxy: ImageSource | number;
  readonly icon: ImageSource | number;
}

const sections: readonly Section[] = [
  {
    id: 'child',
    title: 'Child preferences',
    now: '1st grade, Autopilot on',
    galaxy: make,
    icon: childIcon,
  },
  {
    id: 'night',
    title: 'Night settings',
    now: '6 pm to 6 am, 3 books',
    galaxy: night,
    icon: moonIcon,
  },
  {
    id: 'safety',
    title: 'Safety and account',
    now: 'All quiet, free plan',
    galaxy: games,
    icon: shieldIcon,
  },
];

/** A section's own small galaxy, with its sign in the middle. */
function Galaxy({ section, size }: { readonly section: Section; readonly size: number }) {
  return (
    <View
      style={{ width: size * 1.4, height: size, alignItems: 'center', justifyContent: 'center' }}
    >
      <Image source={section.galaxy} contentFit="contain" style={StyleSheet.absoluteFill} />
      <Image source={section.icon} style={{ width: size * 0.42, height: size * 0.42 }} />
    </View>
  );
}

/** Three sections to choose from; the one picked opens in full, with all three still in reach. */
export function ParentControls() {
  const { name } = useSuspense(getReaderSettings);
  const [open, setOpen] = useState<Section['id']>();
  const [look, setLook] = useState(0);
  const wide = useWide();
  const section = sections.find(({ id }) => id === open);

  if (!section) {
    return (
      <View style={styles.home}>
        <Text accessibilityRole="header" style={[styles.title, !wide && styles.titleSmall]}>
          Parent controls
        </Text>
        <Text style={styles.lead}>Everything is already set for {name}.</Text>
        <View style={wide ? styles.doors : styles.stacked}>
          {sections.map((each) => (
            <Pressable
              key={each.id}
              accessibilityRole="button"
              onPress={() => setOpen(each.id)}
              style={wide ? styles.door : styles.doorAcross}
            >
              <Galaxy section={each} size={wide ? 190 : 84} />
              <View style={!wide && styles.words}>
                <Text style={[styles.doorTitle, wide && styles.center]}>{each.title}</Text>
                <Text style={[styles.help, wide && styles.center]}>{each.now}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    );
  }

  const tabs = (
    <View accessibilityRole="tablist" style={wide ? styles.rail : styles.tabs}>
      {sections.map((each) => {
        const picked = each === section;
        return (
          <Pressable
            key={each.id}
            accessibilityRole="tab"
            aria-selected={picked}
            onPress={() => setOpen(each.id)}
            style={[wide ? styles.railTab : styles.tab, picked && styles.tabPicked]}
          >
            <Galaxy section={each} size={wide ? 52 : 44} />
            <Text style={[wide ? styles.railWords : styles.tabWords, !picked && styles.quiet]}>
              {each.title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
  return (
    <View style={styles.opened}>
      <Pressable accessibilityRole="button" onPress={() => setOpen(undefined)} style={styles.back}>
        <Text style={styles.backWords}>‹ Parent controls</Text>
      </Pressable>
      <View style={wide ? styles.beside : styles.stacked}>
        <View style={wide && styles.aside}>
          {tabs}
          {wide && section.id === 'child' ? <LookPreview look={look} name={name} /> : null}
        </View>
        <View style={[styles.sheet, wide && styles.words]}>
          <Text accessibilityRole="header" style={[styles.title, !wide && styles.titleSmall]}>
            {section.title}
          </Text>
          {section.id === 'child' ? (
            <ChildPreferences name={name} look={look} onLook={setLook} />
          ) : section.id === 'night' ? (
            <NightSettings name={name} />
          ) : (
            <SafetyAndAccount />
          )}
        </View>
      </View>
    </View>
  );
}

const line = 'rgba(190, 185, 255, 0.16)';
const glass = 'rgba(17, 14, 52, 0.72)';
const soft = '#c6c1ec';
/** Quiet words straight on the sky, where it can be light. */
const onSky = '#e6e2ff';

const styles = StyleSheet.create({
  home: { alignItems: 'center', paddingTop: 24, gap: 10 },
  title: {
    fontFamily: playful,
    fontSize: 44,
    lineHeight: 54,
    fontWeight: 600,
    color: brand.moonlight,
  },
  titleSmall: { fontSize: 32, lineHeight: 40 },
  lead: { fontSize: 18, lineHeight: 26, color: onSky, marginBottom: 26 },
  doors: { flexDirection: 'row', gap: 24, alignSelf: 'stretch' },
  door: {
    flex: 1,
    alignItems: 'center',
    gap: 18,
    paddingVertical: 38,
    paddingHorizontal: 20,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: line,
    backgroundColor: glass,
    boxShadow: '0 20px 60px rgba(8, 6, 32, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
  },
  doorAcross: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 18,
    paddingHorizontal: 14,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: line,
    backgroundColor: glass,
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
  },
  doorTitle: {
    fontFamily: playful,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 600,
    color: brand.moonlight,
  },
  center: { textAlign: 'center' },
  stacked: { gap: 16, alignSelf: 'stretch' },
  opened: { gap: 14, paddingTop: 8 },
  back: { alignSelf: 'flex-start', paddingVertical: 10 },
  backWords: { fontSize: 17, lineHeight: 24, fontWeight: 600, color: onSky },
  beside: { flexDirection: 'row', gap: 40, alignItems: 'flex-start' },
  aside: { width: 296, gap: 20 },
  preview: {
    width: '100%',
    gap: 14,
    padding: 16,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: line,
    backgroundColor: glass,
  },
  // The same height for all three, so nothing below moves when the choice changes.
  stage: { height: 196, alignItems: 'center', justifyContent: 'center' },
  caption: { minHeight: 71 },
  book: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 262,
    borderRadius: 10,
    backgroundColor: '#f7ecd6',
    boxShadow: '0 10px 28px rgba(8, 6, 32, 0.55), 0 0 26px rgba(150, 138, 255, 0.28)',
  },
  bookOfOne: { width: 142 },
  leaf: { flex: 1, gap: 6, padding: 9 },
  allWords: { gap: 8, justifyContent: 'center' },
  painting: { width: '100%', aspectRatio: 1, borderRadius: 6 },
  tinyWords: { fontSize: 8, lineHeight: 11, color: '#3b2f55' },
  spine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    width: 1,
    backgroundColor: 'rgba(80, 60, 110, 0.28)',
  },
  rail: {
    gap: 6,
    padding: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: line,
    backgroundColor: glass,
  },
  railTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  railWords: { flex: 1, fontSize: 18, lineHeight: 24, fontWeight: 700, color: brand.moonlight },
  tabs: {
    flexDirection: 'row',
    gap: 4,
    padding: 6,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: line,
    backgroundColor: glass,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabWords: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: 700,
    textAlign: 'center',
    color: brand.moonlight,
  },
  quiet: { color: soft, fontWeight: 600 },
  tabPicked: {
    borderColor: 'rgba(190, 185, 255, 0.5)',
    backgroundColor: 'rgba(96, 84, 200, 0.42)',
    boxShadow: '0 0 28px rgba(120, 108, 240, 0.35)',
  },
  sheet: { gap: 22 },
  group: { gap: 10 },
  groupTitle: { fontSize: 15, lineHeight: 20, fontWeight: 700, color: onSky, marginLeft: 6 },
  pane: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: line,
    backgroundColor: glass,
    paddingHorizontal: 22,
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
  },
  setting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    minHeight: 64,
    paddingVertical: 12,
    // Hides the last one's line under the pane's edge.
    marginBottom: -1,
    borderBottomWidth: 1,
    borderBottomColor: line,
  },
  under: { flexWrap: 'wrap', gap: 10 },
  whole: { flexBasis: '100%' },
  words: { flex: 1 },
  label: { fontSize: 18, lineHeight: 25, fontWeight: 600, color: brand.moonlight },
  help: { fontSize: 16, lineHeight: 23, color: soft },
  value: { fontSize: 18, lineHeight: 25, fontWeight: 600, color: '#b9b0ff' },
  pick: {
    flexDirection: 'row',
    maxWidth: '100%',
    padding: 4,
    borderRadius: 24,
    backgroundColor: 'rgba(8, 6, 32, 0.6)',
  },
  option: { flexShrink: 1, paddingVertical: 9, paddingHorizontal: 12, borderRadius: 20 },
  picked: { backgroundColor: '#6f63cf' },
  optionWords: { fontSize: 15, lineHeight: 22, color: soft },
  pickedWords: { color: '#ffffff', fontWeight: 700 },
  count: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  step: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(120, 108, 220, 0.35)',
  },
  stepWords: { fontSize: 24, lineHeight: 28, color: brand.moonlight },
  number: {
    minWidth: 24,
    textAlign: 'center',
    fontFamily: playful,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: 600,
    color: brand.moonlight,
  },
});
