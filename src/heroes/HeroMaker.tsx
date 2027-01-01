import { useState } from 'react';
import { Checkbox, Stack, Text } from '@reactive/silk-native';
import { View } from 'react-native';

import type { Book } from '@/reader/books';
import { MovingPicture } from '@/reader/MovingPicture';
import { nameMaxLength } from '@/reader/settings';
import { NameBox } from '@/safety/NameBox';
import { useKindWords } from '@/safety/useKindWords';
import { Choice, faceSize, outfitSize, Pick, pickStyles } from '@/tryStory/Picks';
import { hairColors, skinTones } from '@/tryStory/tryHero';
import { Band } from '@/ui/Band';
import { BandPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { SparkButton } from '@/ui/SparkLink';
import { tapSounds } from '@/ui/tapSounds';

import { HeroCloseUp } from './HeroCast';
import { hairNames, heroHair, type HeroLookValues } from './look';
import { TwoSides } from './TwoSides';

/**
 * The first of two calm steps before a book that stars the child: who they are
 * and how they look, with a picture from the book changing to match. How the book reads comes
 * next, on the book's cover.
 */
export function HeroMaker({
  book,
  name,
  look,
  night,
  onName,
  onLook,
  onDone,
  changing,
}: {
  readonly book: Book;
  readonly name: string;
  readonly look: HeroLookValues;
  readonly night: boolean;
  readonly onName: (name: string) => void;
  readonly onLook: (look: HeroLookValues) => void;
  /** With the name, checked for blocked words. */
  readonly onDone: (name: string) => void;
  /** Whether the hero was already made, so the arrow keeps what was picked and goes back to the cover. */
  readonly changing: boolean;
}) {
  const kindWords = useKindWords({ text: name, onText: onName, place: 'name', listen: true });
  const art = book.cast!;
  const [earlierName] = useState(name);

  function backToCover() {
    const read = kindWords.worry !== undefined;
    const checked = kindWords.finish();
    // The child sees Lumi's kind note before leaving it.
    if (checked.worried && !read) return;
    onDone(checked.text.trim() ? checked.text : earlierName);
  }

  return (
    <BandPage>
      <Band ground="sky" underBar>
        <Stack gap="2">
          <Text role="label" tone="secondary">
            Step 1 of 2
          </Text>
          <PageTitle back="/library" onBack={changing ? backToCover : undefined} dim={night}>
            Who’s the hero?
          </PageTitle>
        </Stack>
        <TwoSides
          {...tapSounds.pop}
          picture={
            <MovingPicture
              picture={book.pictures[art.showPage]!}
              details={undefined}
              label={`A picture in ${book.story.title}, with your hero`}
              night={night}
            />
          }
        >
          <NameBox
            label="Child’s first name"
            name={name}
            kindWords={kindWords}
            placeholder="Child's name"
            maxLength={nameMaxLength}
          />

          <Choice label="Hair">
            {heroHair.map((hair) => (
              <Pick
                key={hair}
                label={hairNames[hair]}
                picked={hair === look.hair}
                onPick={() => onLook({ ...look, hair })}
                style={pickStyles.face}
              >
                <View aria-hidden importantForAccessibility="no-hide-descendants">
                  <HeroCloseUp
                    art={art}
                    look={{ ...look, hair }}
                    show="face"
                    size={faceSize}
                    round={false}
                  />
                </View>
              </Pick>
            ))}
          </Choice>

          <Choice label="Hair color">
            {hairColors.map(({ name: color, color: shade }, hairColor) => (
              <Pick
                key={color}
                label={color}
                picked={hairColor === look.hairColor}
                onPick={() => onLook({ ...look, hairColor })}
                style={[pickStyles.dot, { backgroundColor: shade }]}
              />
            ))}
          </Choice>

          <Choice label="Skin">
            {skinTones.map(({ name: tone, color }, skin) => (
              <Pick
                key={tone}
                label={tone}
                picked={skin === look.skin}
                onPick={() => onLook({ ...look, skin })}
                style={[pickStyles.dot, { backgroundColor: color }]}
              />
            ))}
          </Choice>

          {art.outfits.length > 0 ? (
            <Choice label="Outfit">
              {art.outfits.map((outfit, i) => (
                <Pick
                  key={outfit}
                  label={outfit}
                  picked={i === look.outfit}
                  onPick={() => onLook({ ...look, outfit: i })}
                  style={pickStyles.outfit}
                >
                  <View aria-hidden importantForAccessibility="no-hide-descendants">
                    <HeroCloseUp
                      art={art}
                      look={{ ...look, outfit: i }}
                      show="whole"
                      size={outfitSize}
                    />
                  </View>
                </Pick>
              ))}
            </Choice>
          ) : null}

          <Checkbox
            checked={look.glasses}
            onCheckedChange={(checked) => onLook({ ...look, glasses: checked === true })}
          >
            Wears glasses
          </Checkbox>

          <SparkButton
            disabled={name.trim() === ''}
            onPress={() => {
              const checked = kindWords.finish();
              if (!checked.worried && checked.text.trim()) onDone(checked.text);
            }}
          >
            Next: how to read it
          </SparkButton>
        </TwoSides>
      </Band>
    </BandPage>
  );
}
