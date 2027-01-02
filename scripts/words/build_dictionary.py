"""Builds the app's English dictionary and its blocked-words list.

- src/words/dictionaryData.ts: every kid-safe English word the app knows (SCOWL size 70 in every
  English spelling, plus every one-word entry in WordNet), each with its school grade from
  data/words/grade-words.tsv and what kind of word it is (an animal, a food, a place...), from
  WordNet.
- src/safety/blockedWordsData.ts: the words and phrases that never appear in a Lullumi story, and
  the word parts and word starts that block a word (the same rules as build_grade_words.py).

Run it again after changing a hand list or grade-words.tsv (see data/words/README.md for inputs):

    python3 scripts/words/build_dictionary.py --scowl <SCOWL "final" folder> \
        --wordnet <WordNet "dict" folder> --bad <LDNOOBW "en" file>
"""

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_grade_words import (  # noqa: E402
    BAD_ANYWHERE,
    BAD_STARTS,
    SAFE_STARTS,
    base_of,
    hand_words,
    kept_out_test,
)

ROOT = Path(__file__).resolve().parents[2]
GRADES = ROOT / 'data/words/grade-words.tsv'
DICTIONARY_OUT = ROOT / 'src/words/dictionaryData.ts'
BLOCKED_OUT = ROOT / 'src/safety/blockedWordsData.ts'

# Innocent words the grade-word rules block by their start (kink: kinkajou, a rainforest animal).
MORE_SAFE_STARTS = ('kinkajou',)

SPELLINGS = ('english', 'american', 'british', 'canadian', 'australian')
SCOWL_SIZE = 70

# WordNet's groups of nouns (lexicographer files), as the one-letter kinds the story mixer uses.
NOUN_KINDS = {
    5: 'a',  # noun.animal
    13: 'f',  # noun.food
    20: 'p',  # noun.plant
    6: 't',  # noun.artifact: a made thing
    15: 'l',  # noun.location
    17: 'o',  # noun.object: a natural thing (moon, rock, river)
    18: 'h',  # noun.person
    19: 'w',  # noun.phenomenon: weather and nature happenings
    12: 'e',  # noun.feeling
}
POS_KINDS = {'verb': 'v', 'adj': 'j', 'adv': 'r'}


def scowl_words(final):
    words = set()
    for path in final.iterdir():
        name, _, size = path.name.rpartition('.')
        spelling, _, part = name.partition('-')
        if spelling not in SPELLINGS or part not in ('words', 'contractions'):
            continue
        if not size.isdigit() or int(size) > SCOWL_SIZE:
            continue
        for line in path.read_text(encoding='latin-1').split('\n'):
            w = line.strip()
            if is_plain(w):
                words.add(w)
    return words


def is_plain(w):
    """A lowercase word of plain letters (and an apostrophe), the kind a child types."""
    return len(w) > 1 and w.isascii() and w.islower() and w.replace("'", '').isalpha()


def wordnet_index(wordnet, pos):
    """Each one-word lemma's synset offsets (most common sense first) and tagged-sense count."""
    out = {}
    for line in (wordnet / f'index.{pos}').read_text().split('\n'):
        if not line or line.startswith(' '):
            continue
        parts = line.split()
        lemma = parts[0]
        if not is_plain(lemma):
            continue
        synset_count, pointer_count = int(parts[2]), int(parts[3])
        tagged = int(parts[5 + pointer_count])
        offsets = parts[6 + pointer_count : 6 + pointer_count + synset_count]
        out[lemma] = (offsets, tagged)
    return out


def noun_groups(wordnet):
    """The lexicographer file of each noun synset, by offset."""
    groups = {}
    for line in (wordnet / 'data.noun').read_text().split('\n'):
        if line and not line.startswith(' '):
            offset, lex_file = line.split(' ', 2)[:2]
            groups[offset] = int(lex_file)
    return groups


def word_kinds(wordnet):
    """What kind of word each WordNet lemma mostly is: the part of speech with the most tagged
    uses, and for a noun, the group of its most common sense."""
    groups = noun_groups(wordnet)
    indexes = {pos: wordnet_index(wordnet, pos) for pos in ('noun', 'verb', 'adj', 'adv')}
    kinds = {}
    for lemma in set().union(*indexes.values()):
        best, best_tagged = None, -1
        for pos in ('noun', 'verb', 'adj', 'adv'):  # nouns win ties
            entry = indexes[pos].get(lemma)
            if entry and entry[1] > best_tagged:
                best, best_tagged = pos, entry[1]
        if best == 'noun':
            kinds[lemma] = NOUN_KINDS.get(groups[indexes['noun'][lemma][0][0]], 'n')
        else:
            kinds[lemma] = POS_KINDS[best]
    return kinds


def read_grades():
    grades = {}
    with GRADES.open() as f:
        next(f)
        for line in f:
            word, grade, _base, tag = line.rstrip('\n').split('\t')
            grades[word] = 's' if tag == 'stretch' else grade
    return grades


def build(scowl, wordnet, bad_file):
    bad_lines = [line.strip().lower() for line in bad_file.open() if line.strip()]
    bad = {w for w in bad_lines if ' ' not in w} | set(hand_words('kept-out.txt'))
    phrases = sorted({p for p in bad_lines if ' ' in p})
    kept_out = kept_out_test(bad)

    kinds = word_kinds(wordnet)
    grades = read_grades()
    every = scowl_words(scowl) | set(kinds) | set(grades)
    rows, blocked = [], set()
    for w in sorted(every):
        base = base_of(w, every) or w
        if kept_out(w, base) and not w.startswith(MORE_SAFE_STARTS):
            blocked.add(w)
            continue
        kind = kinds.get(w) or kinds.get(base) or ''
        rows.append(f'{w}|{grades.get(w, "")}|{kind}'.rstrip('|'))
    return rows, sorted((blocked | bad) - set(MORE_SAFE_STARTS)), phrases


HEADER = """// Generated by scripts/words/build_dictionary.py: do not edit by hand.
// Sources and licenses: data/words/README.md (SCOWL, WordNet 3.0, grade-words.tsv under CC BY-SA 4.0).
"""


def write_dictionary(rows):
    body = json.dumps('\n'.join(rows))
    DICTIONARY_OUT.write_text(
        HEADER
        + '\n/** One word per line: `word|grade|kind`, sorted. See `dictionary.ts`. */\n'
        + f'const words = {body};\n\nexport default words;\n'
    )
    print(f'{len(rows)} words written to {DICTIONARY_OUT.relative_to(ROOT)}')


def write_blocked(words, phrases):
    def lines(name, doc, items):
        return f'/** {doc} */\nexport const {name}: readonly string[] = {json.dumps(items)};\n'

    BLOCKED_OUT.write_text(
        HEADER.replace('grade-words.tsv under CC BY-SA 4.0', 'LDNOOBW under CC BY 4.0')
        + '\n'
        + lines('blockedWords', 'Whole words that never appear, in every form the dictionary has.',
                words)
        + '\n'
        + lines('blockedPhrases', 'Phrases of several words that never appear.', phrases)
        + '\n'
        + lines('blockedParts', 'Word parts that block a word wherever they appear in it.',
                list(BAD_ANYWHERE))
        + '\n'
        + lines('blockedStarts', 'Word starts that block a word.', list(BAD_STARTS))
        + '\n'
        + lines('safeStarts', 'Innocent words that begin with a blocked start.', list(SAFE_STARTS + MORE_SAFE_STARTS))
    )
    print(f'{len(words)} blocked words and {len(phrases)} phrases written to '
          f'{BLOCKED_OUT.relative_to(ROOT)}')


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--scowl', type=Path, required=True,
                        help='the "final" folder of the full SCOWL download')
    parser.add_argument('--wordnet', type=Path, required=True,
                        help='the "dict" folder of WordNet 3.0 (npm package wordnet-db)')
    parser.add_argument('--bad', type=Path, required=True, help='LDNOOBW English list ("en")')
    args = parser.parse_args()
    rows, blocked, phrases = build(args.scowl, args.wordnet, args.bad)
    write_dictionary(rows)
    write_blocked(blocked, phrases)


if __name__ == '__main__':
    main()
