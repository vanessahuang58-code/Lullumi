# Grade-level words

`grade-words.tsv` lists 98,361 kid-safe English words by school grade, from kindergarten (`K`) to
5th grade (`5`). A test uses it to check that every book's words fit the grade that reads it.

The grades stack up: a 2nd grader knows every kindergarten, 1st and 2nd grade word. Each word form
counts as its own word (jump, jumps, jumped, jumping).

| Grade        | New words | Of these: sight words and easy one-syllable words | Total by this grade | Total without sight and easy words |
| ------------ | --------: | ------------------------------------------------: | ------------------: | ---------------------------------: |
| Kindergarten |     6,704 |                                             2,245 |               6,704 |                              4,459 |
| 1st          |     6,640 |                                             1,027 |              13,344 |                             10,072 |
| 2nd          |    11,001 |                                                 0 |              24,345 |                             21,073 |
| 3rd          |    12,001 |                                                 0 |              36,346 |                             33,074 |
| 4th          |    13,001 |                                                 0 |              49,347 |                             46,075 |
| 5th          |    14,000 |                                                 0 |              63,347 |                             60,075 |
| 5th, stretch |    35,014 |                                                 0 |              98,361 |                             95,089 |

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
  hand-picked grades; fix a word by adding it to a hand list and building again. A word in a
  kindergarten or 1st grade hand list sits no later than that grade, even if
  `hand/lowest-grade.txt` gives it a later one, so take it out of the hand list to let the later grade
  apply. This holds for each form a hand list names (jeans), even when the rest of its family (jean)
  sits in a later grade.
- Words in `hand/kept-out.txt` and in the LDNOOBW list never appear: swear words, slurs, grown-up
  topics, and scary words for little ones.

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
