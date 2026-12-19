"""Builds data/words/grade-words.tsv: the kid-safe words Lullumi stories may use, by school grade.

How a word gets its grade:
- Kindergarten and 1st grade are the hand-picked lists in data/words/hand/ (plus the Dolch sight
  words), with every form of each word (jump, jumps, jumped, jumping).
- Grades 2 to 5 take the remaining dictionary words, most common first, until each grade has its
  share of new words (TARGETS). Grown-up and specialist words are held back (lowest-grade.txt and a
  penalty for science and jargon endings).
- Rare words that are still real words go to 5th grade as "stretch" words.
- Words in kept-out.txt or the LDNOOBW list are left out, and so are words that start with or
  contain a rude, sexual, hurtful, drug, violent or scary word part (BAD_STARTS, BAD_ANYWHERE).

Run it again after changing a hand list (see data/words/README.md for the inputs):

    python3 scripts/words/build_grade_words.py --scowl <wordlist-english package dir> \
        --bad <LDNOOBW "en" file>
"""

import argparse
import functools
import json
import math
import re
from collections import defaultdict
from pathlib import Path

from wordfreq import word_frequency
from wordfreq import zipf_frequency as _zipf_frequency

ROOT = Path(__file__).resolve().parents[2]
HAND = ROOT / 'data/words/hand'


def read_syllable_counts(path):
    counts = {}
    for line in path.open():
        if line.strip() and not line.startswith('#'):
            word, count = line.split()  # a ValueError here means a line isn't "word count"
            counts[word] = int(count)
    return counts


# Hand-checked syllable counts for words the vowel rules get wrong (maybe, hundred, ragged).
SYLLABLE_COUNTS = read_syllable_counts(HAND / 'syllables.txt')
OUT = ROOT / 'data/words/grade-words.tsv'

GRADES = ['K', '1', '2', '3', '4', '5']
# New words (not counting sight words or easy one-syllable words) that grades 2 to 5 each add.
TARGETS = {2: 11000, 3: 12000, 4: 13000, 5: 14000}

# Look-alike "bases" that would wrongly swallow a common word (morning -> morn, dinner -> din).
NOT_A_BASE = set(
    'morn putt clothe shoppe ceil crosse steppe sett wale wive forme barre sander specie physic '
    'politic outstand trig din lad doe mar shim bet sum'.split()
)

# Word parts that make a word unfit for children wherever they appear (bullshit, motherfucker).
BAD_ANYWHERE = (
    'fuck shit cunt bitch whore cocksuck nigger sexual abortion terroris diarrh syphil '
    'dickhead orgasm masoch genital prostitut pervert erotic striptease transvestit homophob '
    'psychopath disembowel menstru cybersex seduc sexi sensual sensuo sexless brassiere '
    'helluva hellhole damnab nakedness lovechild bloodsuck bloodlett gunrun gunslinger fatwa '
    'copulat vulv penile prostat cannibal psychot psychos spank harem '
    'mammar maniac embalm autops ovulat'
).split()
# A kept-out word (hand list or LDNOOBW) this long keeps out every word that contains it
# (microbrewery contains brewery), unless hand/kept-in.txt lists that word (carousel
# contains carouse).
MIN_FAMILY_PART_LENGTH = 7

# Word starts that make a word unfit for children (porn, pornography); slurs that are also the
# start of innocent words (spic: spice) are whole words in kept-out.txt instead.
BAD_STARTS = tuple((
    'arous rearous phall ithyphall coit postcoit noncoit virgin '
    'sexis sexual nigg slut penis vagin pussy tits boob porn masturb anal anus rectum clitor semen '
    'sperm orgas sodom pedo paedo bastard asshole arse wank twat bollock scrot testic fellat jizz '
    'dildo pubic ejacul incest bestial heroin cocain rapist molest fag dyke tranny retard '
    'nazi hitler sadis bondage fetish kink nympho hooker pimp harlot strumpet trollop hussy '
    'smut lewd obscen horny crotch groin nipple buttock feces faeces excrem vomit puke diarrh enema '
    'condom contracept abort syphil gonorr herpes venereal lynch suicid homicid murder massacre '
    'slaughter genocid terroris torture behead decapit dismember mutilat corpse cadaver necro gore '
    'satan demon devil exorc occult witchcraft voodoo cock perv sext sexpot lust nudis '
    'pisser crapper whoris raper midget crippl ganja firebomb gunfight executioner intoxica '
    'alcoholism drunk miscarri queer turd adulter courtesan concubin kidnap assassin methadon '
    'hellbent hellcat hellhound hellion hellish heller'
).split())
# Innocent words that start with a bad word start.
SAFE_STARTS = tuple((
    'analog analy analgesic arsen cockatoo cockatiel cockpit cockle '
    'cockroach cocky cockier cockiest cockily cockiness cocker cockerel cockscomb pedometer pimple '
    'demonstr crotchet heroine condominium lustre luster lustrous pervad pervas sextan sextet sexton sextu sextil '
    'virginia lustrine'
).split())


# How common SCOWL says a word is (10 = most common) nudges its grade.
SCOWL_BONUS = {10: 1.0, 20: 0.7, 35: 0.3, 40: 0.0, 50: -0.4, 55: -0.6, 60: -0.9, 70: -1.5}
JARGON = re.compile(
    r'(osis|itis|ectomy|otomy|ase|ide|ine|ene|ol|yl|ate|oid|emia|algia|ism|ist|ology|ologist'
    r'|ometry|ics|ian)$|^(bio|neuro|hydro|electro|micro|macro|poly|mono|anti|pseudo|proto|para'
    r'|meta|hemo|cardio|gastro|psycho|socio|geo|thermo|photo|radio)'
)


def hand_words(name):
    path = HAND / name
    return [w for line in path.open() if not line.startswith('#') for w in line.split()]


@functools.cache
def zipf_frequency(word, lang):
    """wordfreq's zipf frequency, looked up once per word."""
    return _zipf_frequency(word, lang)


@functools.cache
def scowl_file(scowl, spelling, level):
    """One SCOWL word file, read once."""
    return tuple(json.loads((scowl / f'{spelling}-words-{level}.json').read_text()))


def scowl_words(scowl, spellings, levels):
    words = set()
    for level in levels:
        for spelling in spellings:
            words.update(scowl_file(scowl, spelling, level))
    return {w for w in words if w.isalpha() and w.islower() and w.isascii() and len(w) > 1}


def scowl_levels(scowl):
    level_of = {}
    for level in SCOWL_BONUS:
        for spelling in ('english', 'american'):
            for w in scowl_file(scowl, spelling, level):
                level_of.setdefault(w, level)
    return level_of


# Below this frequency (wordfreq zipf), a form of a K or 1st grade word waits for 2nd grade.
RARE_FORM = 1.5

SIBILANT_ES = ('ses', 'xes', 'zes', 'ches', 'shes', 'ges', 'ces')


def vowel_groups(word):
    count, previous = 0, ''
    for i, ch in enumerate(word):
        vowel = ch in 'aeiou' or (ch == 'y' and i > 0)  # a first y is a consonant: yield, you
        if vowel and (not previous or (previous == 'y' and ch == 'i')):  # tr-y-ing: y then i splits
            count += 1
        previous = ch if vowel else ''
    return count


def ends_in_silent_e(word):
    """bake, hole, tongue, league; not table (-le after a consonant), rescue or movie."""
    if word.endswith(('gue', 'que')):
        return True
    return word[-2] not in 'aeiouy' and not (word.endswith('le') and word[-3] not in 'aeiouy')


def ends_in_silent_ed_or_es(word):
    """baked, cakes, called; not wanted, boxes or tickled."""
    if len(word) < 4 or word[-3] in 'aeiouy':
        return False
    if word[-3] == 'l' and word[-4] not in 'aeiouylrw':
        return False
    if word.endswith('ed'):
        return word[-3] not in 'td'
    return word.endswith('es') and not word.endswith(SIBILANT_ES)


def syllables(word):
    """A word's syllable count, from its vowels, with the hand-checked exceptions in syllables.txt."""
    if word in SYLLABLE_COUNTS:
        return SYLLABLE_COUNTS[word]
    if "'" in word:  # a contraction counts like its first word: aren't like are, i'll like i
        return syllables(word.replace("n't", '').split("'")[0] or 'a')
    count = vowel_groups(word)
    if count > 1 and word.endswith('e') and ends_in_silent_e(word):
        count -= 1
    elif count > 1 and ends_in_silent_ed_or_es(word):
        count -= 1
    return max(count, 1)


def base_of(word, words):
    """The word this one is a plural, past, -ing or comparative form of, if any."""
    w = word
    tries = []
    if w.endswith('ies') and len(w) > 4:
        tries.append(w[:-3] + 'y')
    if w.endswith('s') and not w.endswith(('ss', 'us', 'is')):
        tries.append(w[:-1])
    if w.endswith(('ses', 'xes', 'zes', 'ches', 'shes', 'oes')):
        tries.append(w[:-2])
    if w.endswith('ied'):
        tries.append(w[:-3] + 'y')
    if w.endswith('ed'):
        tries += [w[:-1], w[:-2]]
        if len(w) > 5 and w[-3] == w[-4] and w[-3] not in 'aeiouls':
            tries.append(w[:-3])
    if w.endswith('ing') and len(w) > 5:
        stem = w[:-3]
        # hoping -> hope, but singing -> sing.
        cvc = (len(stem) > 2 and stem[-1] not in 'aeiouwxy' and stem[-2] in 'aeiou'
               and stem[-3] not in 'aeiou')
        tries += [stem + 'e', stem] if cvc else [stem, stem + 'e']
        if w[-4] == w[-5] and w[-4] not in 'aeiouls':
            tries.append(w[:-4])
    if w.endswith('ier'):
        tries.append(w[:-3] + 'y')
    if w.endswith('iest'):
        tries.append(w[:-4] + 'y')
    # bigger -> big only when "biggest" exists too, so summer stays summer.
    if (w.endswith('er') and len(w) > 5 and w[-3] == w[-4] and w[-3] not in 'aeiouls'
            and w[:-2] + 'st' in words):
        tries.append(w[:-3])
    if (w.endswith('est') and len(w) > 6 and w[-4] == w[-5] and w[-4] not in 'aeiouls'
            and w[:-3] + 'r' in words):
        tries.append(w[:-4])
    for base in tries:
        # A "form" far more common than its base is its own word (does/doe, mars/mar).
        if (base in words and base != w and len(base) > 2 and base not in NOT_A_BASE
                and zipf_frequency(w, 'en') <= zipf_frequency(base, 'en') + 1.0):
            return base
    return None


class HandLists:
    """The hand-made inputs in data/words/hand/."""

    def __init__(self):
        self.dolch = set()
        for line in (HAND / 'dolch-sight-words.txt').open():
            if not line.startswith('#'):
                self.dolch |= {w.replace("'", '') for w in line.split()[1:]}
        self.kindergarten = set(hand_words('kindergarten.txt'))
        self.first = set(hand_words('first-grade.txt')) | set(hand_words('first-grade-more.txt'))
        self.lowest, self.dropped = {}, set()
        for line in (HAND / 'lowest-grade.txt').open():
            if line.startswith('#') or ':' not in line:
                continue
            grade, words = line.split(':', 1)
            for w in words.split():
                if grade == 'DROP':
                    self.dropped.add(w)
                elif w not in self.kindergarten and w not in self.first:
                    self.lowest[w] = max(self.lowest.get(w, 0), int(grade))

    def fixed_grade(self, base):
        """0 for kindergarten, 1 for 1st grade, or None for a word the hand lists don't place."""
        if base in self.kindergarten or base in self.dolch:
            return 0
        return 1 if base in self.first else None


def kept_out_test(bad):
    """A test for whether a word, with its base word, must stay out of the list."""

    long_bad = [b for b in bad if len(b) >= MIN_FAMILY_PART_LENGTH]
    kept_in = set(hand_words('kept-in.txt'))

    def kept_out(word, base):
        if word in bad or base in bad or any(part in word for part in BAD_ANYWHERE):
            return True
        if word not in kept_in and any(b in word for b in long_bad):
            return True
        return word.startswith(BAD_STARTS) and not word.startswith(SAFE_STARTS)

    return kept_out


def score(base, forms, hand, level_of):
    """How early a child meets a word family: higher is earlier."""
    frequency = sum(word_frequency(w, 'en') for w in forms)
    s = math.log10(frequency * 1e9) if frequency > 0 else 0
    if base in hand.kindergarten:
        s += 1.6
    elif base in hand.first:
        s += 0.9
    syllable_count = syllables(base)
    if syllable_count > 2:
        s -= 0.3 * (syllable_count - 2)
    if len(base) > 9:
        s -= 0.1 * (len(base) - 9)
    s += SCOWL_BONUS.get(level_of.get(base, 70), -1.5)
    if JARGON.search(base) and base not in hand.kindergarten and base not in hand.first and len(base) > 6:
        s -= 0.6
    if base in hand.dolch:
        s += 5
    return s


def assign_grades(families, hand, kept_out, level_of):
    """Each word's (base, grade, tag), most common families first, filling grades 2 to 5 in turn."""
    out = {}
    bases = [b for b in families if not kept_out(b, b) and b not in hand.dropped]
    scores = {b: score(b, families[b], hand, level_of) for b in bases}
    filling, added = 2, defaultdict(int)
    for base in sorted(bases, key=lambda b: (-scores[b], b)):
        forms = [w for w in families[base] if not kept_out(w, base)
                 and (zipf_frequency(w, 'en') >= 1.0 or w == base)]
        fixed = hand.fixed_grade(base)
        grade = fixed if fixed is not None else max(filling, hand.lowest.get(base, 2))
        if grade > 5 or (fixed is None and zipf_frequency(base, 'en') < 0.9):
            for w in forms:
                out.setdefault(w, (base, '5', 'stretch'))
            continue
        for w in forms:
            if w in out:
                continue
            # A form the hand lists name (jeans, feed) sits no later than that grade.
            form_fixed = hand.fixed_grade(w)
            form_grade = grade if form_fixed is None else min(grade, form_fixed)
            # A rare form of an early word (beaning, calendared) waits for 2nd grade.
            if form_fixed is None and form_grade <= 1 and w != base and zipf_frequency(w, 'en') < RARE_FORM:
                form_grade = 2
            if w in hand.dolch:
                out[w] = (base, 'K', 'sight')
            elif syllables(w) == 1 and form_grade <= 1:
                out[w] = (base, GRADES[form_grade], 'easy')
            else:
                out[w] = (base, GRADES[form_grade], '')
                added[form_grade] += 1
        while 2 <= filling <= 5 and added[filling] >= TARGETS[filling]:
            filling += 1
    # Hand-picked words the dictionary lacks, such as "don't" and story sounds.
    for w in sorted(hand.kindergarten | hand.first | hand.dolch):
        if w not in out and not kept_out(w, w):
            tag = 'sight' if w in hand.dolch else 'easy' if syllables(w) == 1 else ''
            out[w] = (w, GRADES[hand.fixed_grade(w)], tag)
    return out


def write(out):
    order = {g: i for i, g in enumerate(GRADES)}
    rows = sorted(out.items(), key=lambda kv: (order[kv[1][1]], kv[1][2] == 'stretch', kv[0]))
    with OUT.open('w') as f:
        f.write('word\tgrade\tbase\ttag\n')
        for w, (base, g, tag) in rows:
            f.write(f'{w}\t{g}\t{base}\t{tag}\n')
    print(f'{len(rows)} words written to {OUT.relative_to(ROOT)}')


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--scowl', type=Path, required=True,
                        help='folder of the wordlist-english npm package (SCOWL)')
    parser.add_argument('--bad', type=Path, required=True, help='LDNOOBW English list ("en")')
    args = parser.parse_args()

    core = (scowl_words(args.scowl, ['english', 'american'], [10, 20, 35, 40, 50, 55, 60])
            | scowl_words(args.scowl, ['british', 'canadian', 'australian'], [10, 20, 35, 40, 50]))
    every = core | scowl_words(args.scowl, ['english', 'american'], [70])
    families = defaultdict(list)
    for w in every:
        families[base_of(w, every) or w].append(w)

    bad = {line.strip().lower() for line in args.bad.open() if line.strip() and ' ' not in line}
    bad |= set(hand_words('kept-out.txt'))
    write(assign_grades(families, HandLists(), kept_out_test(bad), scowl_levels(args.scowl)))


if __name__ == '__main__':
    main()
