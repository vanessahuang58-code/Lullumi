# Grade-level words

`grade-words.tsv` lists 98,593 kid-safe English words by school grade, from kindergarten (`K`) to
5th grade (`5`). Stories use it to fit their words to a child's grade.

The grades stack up: a 2nd grader knows every kindergarten, 1st and 2nd grade word. Each word form
counts as its own word (jump, jumps, jumped, jumping).

| Grade        | New words | Of these: sight words and easy one-syllable words | Total by this grade |
| ------------ | --------: | ------------------------------------------------: | ------------------: |
| Kindergarten |     6,683 |                                             2,239 |               6,683 |
| 1st          |     5,069 |                                               901 |              11,752 |
| 2nd          |    11,003 |                                                 0 |              22,755 |
| 3rd          |    12,001 |                                                 0 |              34,756 |
| 4th          |    13,000 |                                                 0 |              47,756 |
| 5th          |    14,000 |                                                 0 |              61,756 |
| 5th, stretch |    36,837 |                                                 0 |              98,593 |

## Columns

- `word`: the word, lowercase. Contractions keep their apostrophe (`don't`).
- `grade`: `K`, `1`, `2`, `3`, `4` or `5`, the grade where the word is first expected.
- `base`: the word it is a form of (`jumped` → `jump`), or itself.
- `tag`: `sight` for Dolch sight words, `easy` for easy one-syllable words in kindergarten and 1st
  grade, `stretch` for rarer 5th grade words that always need tap-to-learn help, or empty.

## How the grades were set

- Kindergarten and 1st grade are hand-picked lists (`hand/`), with every form of each word.
  Kindergarten counts words a child understands when they hear them, since stories are read aloud.
- Grades 2 to 5 take the remaining dictionary words, most common first. Grown-up and specialist
  words are held back to a later grade (`hand/lowest-grade.txt`). This part is rougher than the
  hand-picked grades; fix a word by adding it to a hand list and building again.
- Words in `hand/kept-out.txt` and in the LDNOOBW list never appear: swear words, slurs, grown-up
  topics, and scary words for little ones.

To build the file again, after changing a hand list:

```sh
npm pack wordlist-english && mkdir scowl && tar xzf wordlist-english-*.tgz -C scowl
curl -fsSLO https://raw.githubusercontent.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words/master/en
pip install wordfreq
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

- `src/words/dictionaryData.ts`: 164,722 kid-safe English words the app knows, so the Story mixer can
  understand any word in a child's idea. Each word has its school grade from `grade-words.tsv` (none
  for grown-up words) and what kind of word it is (an animal, a food, a place, a person...). The app
  loads it only when a story is made, since it is about 2 MB.
- `src/safety/blockedWordsData.ts`: the blocked words (every form the dictionary has), blocked
  phrases, and the word parts and starts that block a word, using the same rules as
  `grade-words.tsv`. No story, idea or ingredient may use them.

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
