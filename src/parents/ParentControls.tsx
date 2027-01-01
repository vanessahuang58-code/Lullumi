import { useSuspense } from '@data-client/react';
import { a11yState, Pressable, SilkProvider, Text } from '@reactive/silk-native';
import type { ImageSource } from 'expo-image';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import childIcon from '@/assets/dashboard/child-night.svg';
import games from '@/assets/dashboard/galaxies/games.webp';
import make from '@/assets/dashboard/galaxies/make.webp';
import night from '@/assets/dashboard/galaxies/library.webp';
import moonIcon from '@/assets/dashboard/moon-night.svg';
import shieldIcon from '@/assets/dashboard/shield-night.svg';
import { PromiseUpdate } from '@/account/PromiseUpdate';
import { getModeSettings } from '@/modes/settings';
import { bookLookOf, getReaderSettings } from '@/reader/settings';
import { getSafetyLog } from '@/safety/safetyNotes';
import { brand, playful } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { Image } from '@/ui/Image';
import { BackButton } from '@/ui/BackButton';
import { Waiting } from '@/ui/Waiting';
import { useWide } from '@/ui/wide';

import { ChildPreferences } from './ChildPreferences';
import { titleInset } from './controls';
import { LookPreview } from './LookPreview';
import { NightSettings } from './NightSettings';
import { SafetyAndAccount } from './SafetyAndAccount';
import { sky } from './sky';
import { gradeInWords, hoursInWords, quietOrNew, wordsFor } from './words';

interface Section {
  readonly id: 'child' | 'night' | 'safety';
  readonly title: string;
  readonly galaxy: ImageSource | number;
  readonly icon: ImageSource | number;
}

const sections: readonly Section[] = [
  { id: 'child', title: 'Child preferences', galaxy: make, icon: childIcon },
  { id: 'night', title: 'Night settings', galaxy: night, icon: moonIcon },
  { id: 'safety', title: 'Safety and account', galaxy: games, icon: shieldIcon },
];

/** What is set in each section now, at a glance. */
function useAtAGlance(): Readonly<Record<Section['id'], string>> {
  const reader = useSuspense(getReaderSettings);
  const modes = useSuspense(getModeSettings);
  const safety = useSuspense(getSafetyLog);
  const when = { auto: hoursInWords(modes), day: 'Always day', night: 'Always night' };
  const { storiesPerNight } = modes;
  return {
    child: `${gradeInWords(reader.grade)}, Autopilot ${reader.autopilot ? 'on' : 'off'}`,
    night: `${when[modes.choice]}, ${storiesPerNight} ${storiesPerNight === 1 ? 'book' : 'books'}`,
    safety: quietOrNew(safety),
  };
}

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
  return (
    <SilkProvider theme={themes.dark}>
      <Sections />
    </SilkProvider>
  );
}

function Sections() {
  const reader = useSuspense(getReaderSettings);
  const { child } = wordsFor(reader.name);
  const now = useAtAGlance();
  const [open, setOpen] = useState<Section['id']>();
  const wide = useWide();
  const section = sections.find(({ id }) => id === open);

  if (!section) {
    return (
      <View style={styles.home}>
        <View style={styles.leave}>
          <BackButton />
        </View>
        <Text accessibilityRole="header" style={[styles.title, !wide && styles.titleSmall]}>
          Parent controls
        </Text>
        <Text style={styles.lead}>Everything is already set for {child}.</Text>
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
                <Text style={[styles.help, wide && styles.center]}>{now[each.id]}</Text>
              </View>
            </Pressable>
          ))}
        </View>
        <PromiseUpdate />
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
            {...a11yState({ selected: picked })}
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
          {wide && section.id === 'child' ? (
            <LookPreview look={bookLookOf(reader)} name={child} />
          ) : null}
        </View>
        <View style={[styles.sheet, wide && styles.words]}>
          <Text
            accessibilityRole="header"
            style={[styles.title, !wide && styles.titleSmall, styles.sheetTitle]}
          >
            {section.title}
          </Text>
          <Suspense fallback={<Waiting text="Opening…" />}>
            {section.id === 'child' ? (
              <ChildPreferences />
            ) : section.id === 'night' ? (
              <NightSettings />
            ) : (
              <SafetyAndAccount />
            )}
          </Suspense>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  home: { alignItems: 'center', paddingTop: 24, gap: 10 },
  leave: { position: 'absolute', top: 24, left: 0 },
  title: {
    fontFamily: playful,
    fontSize: 44,
    lineHeight: 54,
    fontWeight: 600,
    color: brand.moonlight,
  },
  titleSmall: { fontSize: 32, lineHeight: 40 },
  lead: { fontSize: 18, lineHeight: 26, color: sky.words, marginBottom: 26 },
  doors: { flexDirection: 'row', gap: 24, alignSelf: 'stretch' },
  door: {
    flex: 1,
    alignItems: 'center',
    gap: 18,
    paddingVertical: 38,
    paddingHorizontal: 20,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: sky.line,
    backgroundColor: sky.glass,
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
    borderColor: sky.line,
    backgroundColor: sky.glass,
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
  backWords: { fontSize: 17, lineHeight: 24, fontWeight: 600, color: sky.words },
  beside: { flexDirection: 'row', gap: 40, alignItems: 'flex-start' },
  aside: { width: 296, gap: 20 },
  rail: {
    gap: 6,
    padding: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: sky.line,
    backgroundColor: sky.glass,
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
    borderColor: sky.line,
    backgroundColor: sky.glass,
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
  quiet: { color: sky.quiet, fontWeight: 600 },
  tabPicked: {
    borderColor: 'rgba(190, 185, 255, 0.5)',
    backgroundColor: 'rgba(96, 84, 200, 0.42)',
    boxShadow: '0 0 28px rgba(120, 108, 240, 0.35)',
  },
  sheet: { gap: 22 },
  sheetTitle: { marginLeft: titleInset },
  words: { flex: 1 },
  help: { fontSize: 16, lineHeight: 23, color: sky.quiet },
});
