"""Builds data/words/grade-words.tsv: the kid-safe words Lullumi stories may use, by school grade.

How a word gets its grade:
- Kindergarten and 1st grade are the hand-picked lists in data/words/hand/ (plus the Dolch sight
  words), with every form of each word (jump, jumps, jumped, jumping).
- Grades 2 to 5 take the remaining dictionary words, most common first, until each grade has its
  share of new words (TARGETS). Grown-up and specialist words are held back (lowest-grade.txt and a
  penalty for science and jargon endings).
- Rare words that are still real words go to 5th grade as "stretch" words.
- Words in kept-out.txt, in the LDNOOBW list, or built on a rude or hurtful root are left out.

Run it again after changing a hand list (see data/words/README.md for the inputs):

    python3 scripts/words/build_grade_words.py --scowl <wordlist-english package dir> \
        --bad <LDNOOBW "en" file>
"""

import argparse
import json
import math
import re
from collections import defaultdict
from pathlib import Path

from wordfreq import word_frequency, zipf_frequency

ROOT = Path(__file__).resolve().parents[2]
HAND = ROOT / 'data/words/hand'
OUT = ROOT / 'data/words/grade-words.tsv'

GRADES = ['K', '1', '2', '3', '4', '5']
# New words (not counting sight words or easy one-syllable words) that grades 2 to 5 each add.
TARGETS = {2: 11000, 3: 12000, 4: 13000, 5: 14000}

# Look-alike "bases" that would wrongly swallow a common word (morning -> morn, dinner -> din).
NOT_A_BASE = set(
    'morn putt clothe shoppe ceil crosse steppe sett wale wive forme barre sander specie physic '
    'politic outstand trig din lad doe mar shim bet sum'.split()
)

# Word parts that make any word containing them unfit for children.
BAD_ROOTS = (
    'sexis sexual kraut spic chink gook nigg fuck shit cunt bitch whore slut penis vagin dick cock '
    'pussy tits boob porn masturb anal anus rectum clitor semen sperm orgas sodom pedo paedo '
    'bastard asshole arse wank twat bollock scrot testic fellat cum jizz dildo vibrat genital '
    'pubic erect ejacul incest bestial heroin cocain rapist molest fag dyke tranny retard nazi '
    'hitler sadis masoch bondage fetish kink nympho hooker pimp harlot strumpet trollop hussy smut '
    'lewd obscen horny crotch groin nipple buttock urin feces faeces excrem vomit puke diarrh enema '
    'condom contracept abort syphil gonorr herpes venereal lynch suicid homicid murder massacre '
    'slaughter genocid terroris torture behead decapit dismember mutilat corpse cadaver necro gore '
    'satan demon devil exorc occult witchcraft voodoo'
).split()
# Innocent words that happen to contain a bad root.
SAFE_WITH_ROOT = {
    'cum': ['cucumber', 'circum', 'document', 'accumul', 'cumber', 'cumul', 'incumb', 'succumb'],
    'anal': ['analog', 'analy', 'banal', 'canal', 'analgesic'],
    'arse': ['parse', 'sparse', 'arsen', 'farsee'],
    'cock': ['cockatoo', 'cockpit', 'peacock', 'cockle', 'cockroach', 'cocky', 'cocker',
             'shuttlecock', 'cockerel', 'woodcock', 'gamecock', 'stopcock', 'weathercock'],
    'dick': ['dickens'],
    'pedo': ['pedometer'],
    'urin': ['during', 'urinal'],
    'tits': ['titmouse', 'constitutes', 'institutes'],
    'demon': ['demonstr'],
    'pimp': ['pimple'],
    'crotch': ['crotchet'],
    'heroin': ['heroine'],
    'anus': ['manuscript', 'janus'],
}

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


def scowl_words(scowl, spellings, levels):
    words = set()
    for level in levels:
        for spelling in spellings:
            words |= set(json.loads((scowl / f'{spelling}-words-{level}.json').read_text()))
    return {w for w in words if w.isalpha() and w.islower() and w.isascii() and len(w) > 1}


def scowl_levels(scowl):
    level_of = {}
    for level in SCOWL_BONUS:
        for spelling in ('english', 'american'):
            for w in json.loads((scowl / f'{spelling}-words-{level}.json').read_text()):
                level_of.setdefault(w, level)
    return level_of


def syllables(word):
    count, previous = 0, False
    for ch in word:
        vowel = ch in 'aeiouy'
        if vowel and not previous:
            count += 1
        previous = vowel
    if word.endswith('e') and not word.endswith(('le', 'ee', 'ye')) and count > 1:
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


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--scowl', type=Path, required=True,
                        help='folder of the wordlist-english npm package (SCOWL)')
    parser.add_argument('--bad', type=Path, required=True, help='LDNOOBW English list ("en")')
    args = parser.parse_args()

    core = (scowl_words(args.scowl, ['english', 'american'], [10, 20, 35, 40, 50, 55, 60])
            | scowl_words(args.scowl, ['british', 'canadian', 'australian'], [10, 20, 35, 40, 50]))
    rare = scowl_words(args.scowl, ['english', 'american'], [70]) - core
    every = core | rare
    level_of = scowl_levels(args.scowl)

    dolch = set()
    for line in (HAND / 'dolch-sight-words.txt').open():
        if not line.startswith('#'):
            dolch |= {w.replace("'", '') for w in line.split()[1:]}
    kindergarten = set(hand_words('kindergarten.txt'))
    first = set(hand_words('first-grade.txt')) | set(hand_words('first-grade-more.txt'))
    lowest, dropped = {}, set()
    for line in (HAND / 'lowest-grade.txt').open():
        if line.startswith('#') or ':' not in line:
            continue
        grade, words = line.split(':', 1)
        for w in words.split():
            if grade == 'DROP':
                dropped.add(w)
            elif w not in kindergarten and w not in first:
                lowest[w] = max(lowest.get(w, 0), int(grade))

    bad = {line.strip().lower() for line in args.bad.open() if line.strip() and ' ' not in line}
    bad |= set(hand_words('kept-out.txt'))

    def kept_out(word, base):
        if word in bad or base in bad:
            return True
        return any(root in word and not any(s in word for s in SAFE_WITH_ROOT.get(root, []))
                   for root in BAD_ROOTS)

    families = defaultdict(list)
    for w in every:
        families[base_of(w, every) or w].append(w)

    def score(base):
        frequency = sum(word_frequency(w, 'en') for w in families[base])
        s = math.log10(frequency * 1e9) if frequency > 0 else 0
        if base in kindergarten:
            s += 1.6
        elif base in first:
            s += 0.9
        if syllables(base) > 2:
            s -= 0.3 * (syllables(base) - 2)
        if len(base) > 9:
            s -= 0.1 * (len(base) - 9)
        s += SCOWL_BONUS.get(level_of.get(base, 70), -1.5)
        if JARGON.search(base) and base not in kindergarten | first and len(base) > 6:
            s -= 0.6
        if base in dolch:
            s += 5
        return s

    bases = [b for b in families if not kept_out(b, b) and b not in dropped]
    scores = {b: score(b) for b in bases}
    out = {}
    grade, added = 2, defaultdict(int)
    for base in sorted(bases, key=lambda b: -scores[b]):
        forms = [w for w in families[base] if not kept_out(w, base)
                 and (zipf_frequency(w, 'en') >= 1.0 or w == base)]
        if not forms:
            continue
        known = base in kindergarten | first | dolch
        if (zipf_frequency(base, 'en') < 0.9 and not known) or grade > 5:
            for w in forms:
                out.setdefault(w, (base, '5', 'stretch'))
            continue
        g = 0 if base in kindergarten or base in dolch else 1 if base in first else max(
            grade, lowest.get(base, 2))
        if g > 5:
            for w in forms:
                out.setdefault(w, (base, '5', 'stretch'))
            continue
        for w in forms:
            if w in out:
                continue
            if w in dolch:
                out[w] = (base, 'K', 'sight')
            elif syllables(w) == 1 and g <= 1:
                out[w] = (base, GRADES[g], 'easy')
            else:
                out[w] = (base, GRADES[g], '')
                added[g] += 1
        while 2 <= grade <= 5 and added[grade] >= TARGETS[grade]:
            grade += 1
    # Hand-picked words the dictionary lacks, such as "don't" and story sounds.
    for w in sorted(kindergarten | first | dolch):
        if w not in out and not kept_out(w, w):
            tag = 'sight' if w in dolch else 'easy' if syllables(w) == 1 and "'" not in w else ''
            out[w] = (w, 'K' if w in kindergarten | dolch else '1', tag)

    order = {g: i for i, g in enumerate(GRADES)}
    rows = sorted(out.items(), key=lambda kv: (order[kv[1][1]], kv[1][2] == 'stretch', kv[0]))
    with OUT.open('w') as f:
        f.write('word\tgrade\tbase\ttag\n')
        for w, (base, g, tag) in rows:
            f.write(f'{w}\t{g}\t{base}\t{tag}\n')
    print(f'{len(rows)} words written to {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
