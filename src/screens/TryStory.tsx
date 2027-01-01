import { useCache, useController, useFetch } from '@data-client/react';
import {
  Checkbox,
  Heading,
  Pressable,
  SilkProvider,
  Stack,
  Surface,
  Text,
} from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Stack as Screen } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AccountDialog } from '@/account/AccountDialog';
import { hairstylesWithAccount } from '@/account/AccountPerks';
import { isTrying } from '@/account/accounts';
import { useSignedIn } from '@/account/useSignedIn';
import moreHair from '@/assets/account/hairstyles.webp';
import { TwoSides } from '@/heroes/TwoSides';
import { getReaderSettings, saveReaderSettings } from '@/reader/settings';
import { NameBox } from '@/safety/NameBox';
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
import { Choice, faceSize, Pick, pickStyles } from '@/tryStory/Picks';
import { TryCover, TryFace, TryPage } from '@/tryStory/TryPictures';
import { Band } from '@/ui/Band';
import { GlowHeading } from '@/ui/GlowHeading';
import { BandPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { SparkButton } from '@/ui/SparkLink';
import { tapSounds } from '@/ui/tapSounds';
import { useHydrated } from '@/ui/useHydrated';

/** Which part shows: making the hero, a page of the book, or its end. */
type Place = 'make' | 'end' | number;

const lastPage = story.scenes.length - 1;

/** How long the ending stands on its own before the grown-up is asked anything. */
const askAfterMs = 1500;

/**
 * A whole book to try with no account: pick a simple hero, read, and only then
 * hear what an account adds. Only the child's name is saved, for every other book.
 */
export function TryStory() {
  const ctrl = useController();
  const signedIn = useSignedIn();
  // Not known yet counts as signed in: better no offer than one to a family that has an account.
  const trying = isTrying(signedIn ?? true);
  const [changes, setChanges] = useState<Partial<TryHero>>({});
  const hero = { ...firstHero, name: useSavedName(), ...changes };
  const [place, setPlace] = useState<Place>('make');
  /** The pop-up; it keeps its title while it fades away. */
  const [popUp, setPopUp] = useState({ title: '', open: false });
  /** Whether the grown-up was asked at the end once; reading again stays quiet. */
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    if (place !== 'end' || asked || !trying) return;
    const timer = setTimeout(() => {
      setAsked(true);
      setPopUp({ title: 'Did you like this?', open: true });
    }, askAfterMs);
    return () => clearTimeout(timer);
  }, [place, asked, trying]);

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
        <Band ground="sky" underBar>
          {place === 'make' ? (
            <Maker
              hero={hero}
              onChange={setChanges}
              onSeeMore={signedIn ? undefined : seeMore}
              onOpen={(name) => {
                // Every other book says this name too, so nobody types it twice.
                if (name) void ctrl.fetch(saveReaderSettings, { name });
                setPlace(0);
              }}
            />
          ) : place === 'end' ? (
            <TheEnd hero={hero}>
              <SparkButton onPress={() => setPlace(0)}>Read it again</SparkButton>
              <SparkButton soft onPress={() => setPlace('make')}>
                Change my hero
              </SparkButton>
              {signedIn ? null : (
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

/** The name a grown-up already gave in setup, so nobody types it twice. */
function useSavedName() {
  const hydrated = useHydrated();
  const args = hydrated ? ([] as const) : ([null] as const);
  useFetch(getReaderSettings, ...args);
  return useCache(getReaderSettings, ...args)?.name ?? '';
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
  /** Shows what an account adds; left out for a family that has one. */
  readonly onSeeMore?: () => void;
  /** With the name, checked for blocked words; empty when none was typed. */
  readonly onOpen: (name: string) => void;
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
      <TwoSides
        {...tapSounds.pop}
        picture={
          <View style={styles.cover}>
            <TryCover hero={hero} />
          </View>
        }
      >
        <NameBox
          label="Child’s first name"
          name={hero.name}
          kindWords={kindWords}
          placeholder="Mia"
          maxLength={16}
        />

        <Choice label="Hair">
          {hairStyles.map(({ name }, hairStyle) => (
            <Pick
              key={name}
              label={name}
              picked={hairStyle === hero.hairStyle}
              onPick={() => onChange({ ...hero, hairStyle })}
              style={pickStyles.face}
            >
              <TryFace hero={{ ...hero, hairStyle }} size={faceSize} />
            </Pick>
          ))}
          {onSeeMore && (
            <Pressable
              style={[pickStyles.face, styles.more]}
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
                {hairstylesWithAccount}+ styles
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
              style={[pickStyles.dot, { backgroundColor: color }]}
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
              style={[pickStyles.dot, { backgroundColor: color }]}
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
            const { worried, text } = kindWords.finish();
            if (!worried) onOpen(text.trim());
          }}
        >
          Open my book
        </SparkButton>
        <Text role="bodySm" tone="secondary">
          We keep the name on this device for your other books. The look disappears when you leave.
        </Text>
      </TwoSides>
    </>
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

const styles = StyleSheet.create({
  // Side by side where both fit, one under the other on a phone.
  cover: { borderRadius: 28, overflow: 'hidden' },
  more: { borderColor: brand.silverEdge, justifyContent: 'flex-end' },
  moreArt: { ...StyleSheet.absoluteFill, opacity: 0.8 },
  moreWords: { textAlign: 'center', fontSize: 13, lineHeight: 20, backgroundColor: brand.night },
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
