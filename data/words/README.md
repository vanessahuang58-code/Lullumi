# Grade-level words

`grade-words.tsv` lists 97,532 kid-safe English words by school grade, from kindergarten (`K`) to
5th grade (`5`). A test uses it to check that every book's words fit the grade that reads it.

The grades stack up: a 2nd grader knows every kindergarten, 1st and 2nd grade word. Each word form
counts as its own word (jump, jumps, jumped, jumping).

| Grade        | New words | Of these: sight words and easy one-syllable words | Total by this grade | Total without sight and easy words |
| ------------ | --------: | ------------------------------------------------: | ------------------: | ---------------------------------: |
| Kindergarten |     6,466 |                                             2,870 |               6,466 |                              3,596 |
| 1st          |     8,092 |                                             1,317 |              14,558 |                             10,371 |
| 2nd          |    11,019 |                                                 0 |              25,577 |                             21,390 |
| 3rd          |    12,000 |                                                 0 |              37,577 |                             33,390 |
| 4th          |    13,001 |                                                 0 |              50,578 |                             46,391 |
| 5th          |    14,000 |                                                 0 |              64,578 |                             60,391 |
| 5th, stretch |    32,954 |                                                 0 |              97,532 |                             93,345 |

## Columns

- `word`: the word, lowercase. Contractions keep their apostrophe (`don't`).
- `grade`: `K`, `1`, `2`, `3`, `4` or `5`, the grade where the word is first expected.
- `base`: the word it is a form of (`jumped` → `jump`), or itself.
- `tag`: `sight` for Dolch sight words, `easy` for easy one-syllable words in kindergarten and 1st
  grade, `stretch` for rarer 5th grade words that always need tap-to-learn help, or empty.

## How the grades were set

- Kindergarten and 1st grade are hand-picked lists (`hand/`), with every form of each word, except
  rare forms (beaning, calendared), which wait for 2nd grade. Kindergarten counts words a child
  understands when they hear them, since stories are read aloud.
- A word counts as one syllable when its final e is silent, also before -d or -s (bake, baked,
  cakes, tongue), but not after t or d (wanted), after another vowel (rescue, movie), or in -le
  after a consonant (table, tickled). A y is a vowel except at the start (yes), and a y before i
  starts a new one (tr-y-ing). `hand/syllables.txt` fixes the words these rules get wrong
  (maybe, hundred, ragged), checked against the CMU Pronouncing Dictionary.
- Grades 2 to 5 take the remaining dictionary words, most common first. Grown-up and specialist
  words are held back to a later grade (`hand/lowest-grade.txt`). This part is rougher than the
  hand-picked grades; fix a word by adding it to a hand list and building again. A word in a
  kindergarten or 1st grade hand list sits no later than that grade, even if
  `hand/lowest-grade.txt` gives it a later one, so take it out of the hand list to let the later grade
  apply. This holds for each form a hand list names (jeans), even when the rest of its family (jean)
  sits in a later grade.
- Words in `hand/kept-out.txt` and in the LDNOOBW list never appear: swear words, slurs, grown-up
  topics, and scary words for little ones. Word parts in the build script catch more (any word
  starting with `porn`, for example), and a kept-out word of 7 or more letters
  (from either list) also keeps out every word that contains it (microbrewery) unless `hand/kept-in.txt` lists
  that word (carousel contains carouse). A spelling variant that doesn't contain the kept-out word (absinth
  for absinthe), or a form of a shorter kept-out word, needs its own
  kept-out entry. Everyday words with a gentle meaning stay in: sedate
  (calm), brewer, distill, and words common in children's books such as brutally,
  stupidity, deathly and bong (a bell's sound). Grades 2 to 5 were checked by these lists and by searches for
  grown-up topics, not read word by word, so a few odd words may still be in them. Checking each story's
  own text against a blocked-words list is separate work, not built yet.

To build the file again, after changing a hand list:

```sh
npm pack wordlist-english@1.2.1 && mkdir scowl && tar xzf wordlist-english-*.tgz -C scowl
curl -fsSLO https://raw.githubusercontent.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words/master/en
pip install wordfreq==3.1.1
python3 scripts/words/build_grade_words.py --scowl scowl/package --bad en
```

## Sources and licenses

- **SCOWL** (Spell Checker Oriented Word Lists), by Kevin Atkinson and others, through the
  `wordlist-english` npm package: the dictionary words. Free for any use, including sale, as long as
  this notice stays: "Copyright 2000-2016 by Kevin Atkinson. Permission to use, copy, modify,
  distribute and sell these word lists, the associated scripts, the output created from the
  scripts, and its documentation for any purpose is hereby granted without fee, provided that the
  above copyright notice appears in all copies and that both that copyright notice and this
  permission notice appear in supporting documentation. Kevin Atkinson makes no representations
  about the suitability of this array for any purpose. It is provided "as is" without express or
  implied warranty."
- **wordfreq** by Robyn Speer: how common each word is, which sets the order in grades 2 to 5. Its
  data is under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), so
  `grade-words.tsv` is shared under CC BY-SA 4.0 too. This covers the word list file only, not the
  stories or the app.
- **Dolch sight words** by Edward W. Dolch (1936, 1948): public domain.
- **LDNOOBW** (List of Dirty, Naughty, Obscene, and Otherwise Bad Words), by Shutterstock, under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): words to keep out.
- The hand lists in `hand/` were written for Lullumi.

# The app's dictionary and blocked words

`scripts/words/build_dictionary.py` builds two files the app uses:

- `src/words/dictionaryData.ts`: 163,710 kid-safe English words the app knows, so the Story mixer can
  understand any word in a child's idea. Each word has its school grade from `grade-words.tsv` (none
  for grown-up words) and what kind of word it is (an animal, a food, a place, a person...). The app
  loads it only when a story is made, since it is about 2 MB.
- `src/safety/blockedWordsData.ts`: the blocked words (every form the dictionary has), blocked
  phrases, and the word parts and starts that block a word, using the same rules as
  `grade-words.tsv`. No story, idea or ingredient may use them. The hero name box is checked more
  gently (`isBlockedInName` in `src/safety/blockedWords.ts`): whole blocked words, and the rudest
  word starts when a rude ending follows (Shitface, but not Shital or Porntip), and never a first
  name that is also a blocked word (Fanny, Virginia, Gunner), listed by hand there.

To build them again, after changing a hand list or `grade-words.tsv`:

```sh
curl -fsSLO https://downloads.sourceforge.net/project/wordlist/SCOWL/2020.12.07/scowl-2020.12.07.tar.gz
tar xzf scowl-2020.12.07.tar.gz
npm pack wordnet-db && mkdir wordnet && tar xzf wordnet-db-*.tgz -C wordnet
curl -fsSLO https://raw.githubusercontent.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words/master/en
pip install wordfreq
python3 scripts/words/build_dictionary.py --scowl scowl-2020.12.07/final \
  --wordnet wordnet/package/dict --bad en
```

The dictionary holds SCOWL's words up to size 70 in every English spelling, plus every one-word
entry in WordNet.

- **WordNet 3.0**, by Princeton University, through the `wordnet-db` npm package: extra words, and
  what kind of word each is. "WordNet 3.0 Copyright 2006 by Princeton University. All rights
  reserved. THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON UNIVERSITY MAKES NO
  REPRESENTATIONS OR WARRANTIES, EXPRESS OR IMPLIED." Its license allows use, copying and
  distribution for any purpose without fee, as long as this notice stays.
- The grades come from `grade-words.tsv`, so `dictionaryData.ts` is shared under CC BY-SA 4.0 too.

# First names

`names/female-first-names.txt` and `names/male-first-names.txt` are the first-name lists (8,403
different names, common and rare, not checked one by one) from the Moby Word II project, as
packaged by stdlib (`@stdlib/datasets-female-first-names-en` and
`@stdlib/datasets-male-first-names-en`). The data is dedicated to the public domain under PDDL 1.0,
and the contents under CC0 1.0. `scripts/words/build_given_names.mjs` turns them into
`src/storyMaker/givenNamesData.ts`. The Story mixer uses a name the child types ("a dragon named
Emma") only when it is on these lists, on the mixer's own friend names, or a gentle everyday word
("Sparkle"), and never when it is blocked or listed in `src/safety/neverCast.ts` (which also names
the first names on these lists that a story never uses).
