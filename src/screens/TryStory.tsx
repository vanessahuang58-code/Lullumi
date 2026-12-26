import {
  a11yState,
  Checkbox,
  Heading,
  Input,
  Pressable,
  SilkProvider,
  Stack,
  Surface,
  Text,
} from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Stack as Screen } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AccountDialog } from '@/account/AccountDialog';
import { accounts, isTrying } from '@/account/accounts';
import moreHair from '@/assets/account/hairstyles.webp';
import { tellAGrownUp, TuckedAway } from '@/safety/KindNotes';
import { useKindWords } from '@/safety/useKindWords';
import { storyPages, storyVersion } from '@/stories/starter/reading';
import story from '@/stories/starter/sock-monster-who-wanted-a-pair';
import { brand } from '@/theme/palette';
import { themes } from '@/theme/themes';
import {
  firstHero,
  hairColors,
  hairStyles,
  heroName,
  skinTones,
  type TryHero,
} from '@/tryStory/tryHero';
import { TryCover, TryFace, TryPage } from '@/tryStory/TryPictures';
import { Band } from '@/ui/Band';
import { GlowHeading } from '@/ui/GlowHeading';
import { BandPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { SparkButton } from '@/ui/SparkLink';

/** Which part shows: making the hero, a page of the book, or its end. */
type Place = 'make' | 'end' | number;

const lastPage = story.scenes.length - 1;

/** How long the ending stands on its own before the grown-up is asked anything. */
const askAfterMs = 1500;

/**
 * A whole book to try with no account: pick a simple hero, read, and only then
 * hear what an account adds. Nothing here is saved.
 */
export function TryStory() {
  const [hero, setHero] = useState(firstHero);
  const [place, setPlace] = useState<Place>('make');
  /** The pop-up; it keeps its title while it fades away. */
  const [popUp, setPopUp] = useState({ title: '', open: false });
  /** Whether the grown-up was asked at the end once; reading again stays quiet. */
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    if (place !== 'end' || asked || !isTrying()) return;
    const timer = setTimeout(() => {
      setAsked(true);
      setPopUp({ title: 'Did you like this?', open: true });
    }, askAfterMs);
    return () => clearTimeout(timer);
  }, [place, asked]);

  function seeMore() {
    // Looked up at the end: no need to ask about it too.
    if (place === 'end') setAsked(true);
    setPopUp({ title: 'There’s much more to try', open: true });
  }

  return (
    <>
      <Screen.Screen options={{ title: 'Try your own story' }} />
      {/* A new page for each place, so it opens at its top. */}
      <BandPage key={place}>
        <Band ground="sky">
          {place === 'make' ? (
            <Maker hero={hero} onChange={setHero} onSeeMore={seeMore} onOpen={() => setPlace(0)} />
          ) : place === 'end' ? (
            <TheEnd hero={hero}>
              <SparkButton onPress={() => setPlace(0)}>Read it again</SparkButton>
              <SparkButton soft onPress={() => setPlace('make')}>
                Change my hero
              </SparkButton>
              {accounts.isSignedIn() ? null : (
                <SparkButton soft onPress={seeMore}>
                  See what an account adds
                </SparkButton>
              )}
            </TheEnd>
          ) : (
            <Reading
              hero={hero}
              page={place}
              onBack={() => setPlace(place === 0 ? 'make' : place - 1)}
              onNext={() => setPlace(place === lastPage ? 'end' : place + 1)}
            />
          )}
        </Band>
      </BandPage>
      <AccountDialog
        title={popUp.title}
        open={popUp.open}
        onClose={() => setPopUp({ ...popUp, open: false })}
      />
    </>
  );
}

/** The simple hero: a name, a few looks, and the cover changing to match. */
function Maker({
  hero,
  onChange,
  onSeeMore,
  onOpen,
}: {
  readonly hero: TryHero;
  readonly onChange: (hero: TryHero) => void;
  readonly onSeeMore: () => void;
  readonly onOpen: () => void;
}) {
  const kindWords = useKindWords({
    text: hero.name,
    onText: (name) => onChange({ ...hero, name }),
    place: 'name',
    listen: true,
  });
  return (
    <>
      <Stack gap="2">
        <PageTitle>Try your own story</PageTitle>
        <Text role="body">
          Make the hero look like your child, then read the book together. No account needed.
        </Text>
      </Stack>
      <View style={styles.maker}>
        <View style={styles.coverSide}>
          <View style={styles.cover}>
            <TryCover hero={hero} />
          </View>
        </View>
        <View style={styles.picks}>
          <Stack gap="2">
            <Text role="label" nativeID="try-name">
              Child’s first name
            </Text>
            <Input
              size="lg"
              value={hero.name}
              onChangeText={kindWords.change}
              placeholder="Mia"
              accessibilityLabelledBy="try-name"
              autoComplete="off"
              maxLength={16}
            />
            {kindWords.worry === undefined ? null : (
              <Text role="body" testID="worry">
                💛 {tellAGrownUp}
              </Text>
            )}
            {kindWords.tuckedAway ? <TuckedAway /> : null}
          </Stack>

          <Choice label="Hair">
            {hairStyles.map(({ name }, hairStyle) => (
              <Pick
                key={name}
                label={name}
                picked={hairStyle === hero.hairStyle}
                onPick={() => onChange({ ...hero, hairStyle })}
                style={styles.facePick}
              >
                <TryFace hero={{ ...hero, hairStyle }} size={faceSize} />
              </Pick>
            ))}
            {accounts.isSignedIn() ? null : (
              <Pressable
                style={[styles.facePick, styles.more]}
                onPress={onSeeMore}
                accessibilityRole="button"
                accessibilityLabel="More hairstyles come with a free account"
              >
                <Image
                  source={moreHair}
                  style={styles.moreArt}
                  contentFit="cover"
                  accessible={false}
                />
                <Text role="label" style={styles.moreWords}>
                  40+ more
                </Text>
              </Pressable>
            )}
          </Choice>

          <Choice label="Hair color">
            {hairColors.map(({ name, color }, hairColor) => (
              <Pick
                key={name}
                label={name}
                picked={hairColor === hero.hairColor}
                onPick={() => onChange({ ...hero, hairColor })}
                style={[styles.dot, { backgroundColor: color }]}
              />
            ))}
          </Choice>

          <Choice label="Skin">
            {skinTones.map(({ name, color }, skin) => (
              <Pick
                key={name}
                label={name}
                picked={skin === hero.skin}
                onPick={() => onChange({ ...hero, skin })}
                style={[styles.dot, { backgroundColor: color }]}
              />
            ))}
          </Choice>

          <Checkbox
            checked={hero.glasses}
            onCheckedChange={(checked) => onChange({ ...hero, glasses: checked === true })}
          >
            Wears glasses
          </Checkbox>

          <SparkButton
            onPress={() => {
              if (!kindWords.finish().worried) onOpen();
            }}
          >
            Open my book
          </SparkButton>
          <Text role="bodySm" tone="secondary">
            This quick version isn’t saved. The name and look disappear when you leave.
          </Text>
        </View>
      </View>
    </>
  );
}

function Choice({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <Stack gap="2">
      <Text role="label">{label}</Text>
      <View style={styles.choices} accessibilityRole="radiogroup" accessibilityLabel={label}>
        {children}
      </View>
    </Stack>
  );
}

function Pick({
  label,
  picked,
  onPick,
  style,
  children,
}: {
  readonly label: string;
  readonly picked: boolean;
  readonly onPick: () => void;
  readonly style: StyleProp<ViewStyle>;
  readonly children?: ReactNode;
}) {
  return (
    <Pressable
      style={[style, picked && styles.picked]}
      onPress={onPick}
      accessibilityRole="radio"
      accessibilityLabel={label}
      {...a11yState({ checked: picked })}
    >
      {children}
    </Pressable>
  );
}

function Reading({
  hero,
  page,
  onBack,
  onNext,
}: {
  readonly hero: TryHero;
  readonly page: number;
  readonly onBack: () => void;
  readonly onNext: () => void;
}) {
  const words = storyPages(story, storyVersion('1', 'right'), heroName(hero));
  return (
    <View style={styles.book}>
      <SilkProvider theme={themes.light}>
        <Surface elevation="flat" radius="none" style={styles.leaf}>
          <View style={styles.leafPicture}>
            <TryPage page={page} hero={hero} />
          </View>
          <View style={styles.leafWords}>
            <Text role="body" style={styles.words}>
              {words[page]}
            </Text>
          </View>
        </Surface>
      </SilkProvider>
      <View style={styles.turn}>
        <SparkButton soft onPress={onBack}>
          {page === 0 ? 'My hero' : 'Back'}
        </SparkButton>
        <Text role="body">
          {page + 1} of {words.length}
        </Text>
        <SparkButton onPress={onNext}>{page === lastPage ? 'The end' : 'Next page'}</SparkButton>
      </View>
    </View>
  );
}

function TheEnd({ hero, children }: { readonly hero: TryHero; readonly children: ReactNode }) {
  return (
    <View style={styles.end}>
      <GlowHeading level="1" size="xl">
        The end
      </GlowHeading>
      <View style={[styles.cover, styles.endCover]}>
        <TryCover hero={hero} />
      </View>
      <Heading level="2" size="sm" style={styles.center}>
        Good night, {heroName(hero)}. Good night, Fuzzwick.
      </Heading>
      <View style={styles.actions}>{children}</View>
    </View>
  );
}

const faceSize = 68;

const styles = StyleSheet.create({
  // Side by side where both fit, one under the other on a phone.
  maker: { flexDirection: 'row', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' },
  coverSide: { flexGrow: 1, flexShrink: 1, flexBasis: 280, alignItems: 'center' },
  picks: { flexGrow: 1, flexShrink: 1, flexBasis: 300, gap: 20 },
  cover: {
    width: '100%',
    maxWidth: 460,
    borderRadius: 16,
    overflow: 'hidden',
    boxShadow: `0 0 0 1px ${brand.silverEdge}, 0 0 44px ${brand.silverGlowDim}`,
  },
  // Room for four faces in a row, on a phone too.
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, maxWidth: 350 },
  facePick: {
    width: faceSize + 6,
    height: faceSize + 6,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  picked: {
    borderColor: brand.silverEdge,
    boxShadow: `0 0 0 3px ${brand.violet}, 0 0 18px ${brand.silverGlow}`,
  },
  more: { borderColor: brand.silverEdge, justifyContent: 'flex-end' },
  moreArt: { ...StyleSheet.absoluteFill, opacity: 0.8 },
  moreWords: { textAlign: 'center', fontSize: 13, lineHeight: 20, backgroundColor: brand.night },
  dot: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  book: { width: '100%', maxWidth: 980, alignSelf: 'center', gap: 20 },
  leaf: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 22,
    overflow: 'hidden',
    boxShadow: `0 0 50px ${brand.silverGlowDim}`,
  },
  leafPicture: { flexGrow: 3, flexShrink: 1, flexBasis: 300 },
  leafWords: { flexGrow: 2, flexShrink: 1, flexBasis: 260, justifyContent: 'center', padding: 26 },
  words: { fontSize: 22, lineHeight: 34 },
  turn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  end: { alignItems: 'center', gap: 20 },
  endCover: { maxWidth: 320 },
  center: { textAlign: 'center' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
});
