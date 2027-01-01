"""Records Lullumi's storyteller with Kokoro (free, Apache 2.0).

One voice, plain Heart (af_heart), day and night. Vanessa's rule (2026-12-26): only the words
on the page, every word easy to understand, at a steady pace, with a pause at punctuation. So a
sentence is always said whole, with no pitch changes, sound effects or character voices added.

Usage:
  node scripts/narration/lines.mjs lines.json
  python3 scripts/narration/record.py lines <lines.json> <out dir> [shard/of]
  python3 scripts/narration/record.py names <names.json> <out dir> [shard/of]
  python3 scripts/narration/record.py sounds <lines.json>
  python3 scripts/narration/record.py pack <out dir> public/narration <lines.json>...
  python3 scripts/narration/record.py keep public/narration <lines.json>...
Shards (0/4, 1/4 ...) share the work between processes. `pack` adds what is recorded so far, of
the sentences in the lists and of all names, to what the app has: heart/*.mp3, the names'
heart/names/<n>.json, <n>-s.json and <n>-end.json, and the lists of them, lines/<n>.json and
names.json. Run it as often as there is more; a sentence recorded again takes the place of the
old one. `keep` drops every sentence that is in none of the lists, which must then hold all the
app says.

How a word sounds can depend on its sentence ("monsters live inside", "a live dinosaur"), and the
recognizer can't hear a mistake there, since both are spelled the same. sounds.json holds those
words, by their part in the sentence and by phrase, and the words the voice always gets wrong.
`sounds` prints every such word with its sentences: read them before recording new text.

Every recording is checked by a speech recognizer; what it hears differently, after other
tries, is listed in <out dir>/work/check-<shard>.txt for a person to look at.

NARRATION_MODELS (default /tmp/voicetest) holds kokoro.onnx and voices.bin (kokoro-onnx GitHub
release model-files-v1.0) and pk/, the recognizer (sherpa-onnx GitHub release asr-models,
sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8). Python 3.12: kokoro-onnx, sherpa-onnx, soundfile,
spacy and its model en_core_web_lg (spacy-models GitHub release).

A sentence with the child's name is said whole with a stand-in name, then the stand-in is cut
out. The stand-ins start and end on a stopped breath, so the cuts fall in silence. Each name is
cut the same way out of a sentence, and once more as a sentence's last word. Names are saved
many to a file, so the file a page asks for never tells the site the child's name.
"""
import base64, collections, difflib, glob, hashlib, itertools, json, os, re, subprocess, sys, unicodedata

import numpy as np
import sherpa_onnx
import soundfile as sf
import spacy
from kokoro_onnx import Kokoro

SR = 24000
MODELS = os.environ.get('NARRATION_MODELS', '/tmp/voicetest')
SPEED = 0.84
RMS_DB = -20.0
# Quieter than this counts as silence. Same as `silent` in src/reading/stitch.ts.
SILENT = 0.008
NAME = '{name}'
STAND_INS = ('Pat', 'Kate', 'Kit')
# How many names share a file, in the order of the list, most common first.
NAMES_PER_FILE = 50
# How many files the list of sentences is split into, as lineFiles in recorded.ts.
LINE_FILES = 1024

SOUNDS = json.load(open(f'{os.path.dirname(os.path.abspath(__file__))}/sounds.json'))
# A word that always sounds the same may have an s after it; the others are listed with theirs.
LISTED = re.compile(rf"""\b(?:(?:{'|'.join(SOUNDS['words'])})(?=(?:'?s)?\b)
                       |(?:{'|'.join(SOUNDS['by_grammar'])})(?=(?:'s)?\b)
                       |(?-i:{'|'.join(SOUNDS['names'])})(?=(?:'s)?\b))""", re.I | re.X)
# A tapped word is listed in small letters; a name among them keeps its own sound.
NAMED = {name.lower(): name for name in SOUNDS['names']}
# Sentences to say before and after a short line, with the words next to it.
AROUND = (('Here we go.', 'go', 'Then we went home.', 'then'),
          ('This is the book.', 'book', 'After that, we played.', 'after'),
          ('The story goes on.', 'on', 'Now turn the page.', 'now'))

_loaded = {}


def loaded(what, load):
    if what not in _loaded:
        _loaded[what] = load()
    return _loaded[what]


def voice():
    return loaded('kokoro', lambda: Kokoro(f'{MODELS}/kokoro.onnx', f'{MODELS}/voices.bin'))


def chosen_sounds(text):
    """The words of the text that are in sounds.json, as (match, sound) pairs in order."""
    grammar = loaded('grammar', lambda: spacy.load('en_core_web_lg'))
    tags = {word.idx: word.tag_ for word in grammar(text)}
    by_phrase = {}
    for phrase, sound in SOUNDS['by_phrase'].items():
        for found in re.finditer(re.sub('<(.+)>', r'\\b(?P<word>\1)\\b', phrase), text, re.I):
            by_phrase[found.start('word')] = sound
    chosen = []
    for word in LISTED.finditer(text):
        sounds = SOUNDS['by_grammar'].get(word[0].lower())
        if word.start() in by_phrase:
            sound = by_phrase[word.start()]
        elif sounds:
            tag = tags.get(word.start(), '')
            # The longest part of speech that fits: VBD before V, and "" for any other.
            sound = sounds[max((part for part in sounds if tag.startswith(part)), key=len)]
        elif word[0] in SOUNDS['names']:
            sound = SOUNDS['names'][word[0]]
        else:
            sound = next(sound for spelled, sound in SOUNDS['words'].items()
                         if re.fullmatch(spelled, word[0], re.I))
        chosen.append((word, sound))
    return chosen


def phonemes(text):
    """How the voice should say the text, in the symbols it reads."""
    chosen = chosen_sounds(text)
    say = lambda words: voice().tokenizer.phonemize(words, 'en-us')
    usual = say(text)
    if not chosen:
        return usual
    # A made-up word holds the place of each, so that the words around it sound as they should.
    # It starts with a vowel, and ends without voice or in a hiss ("Lucas's" has one more
    # syllable), where the word it stands for does.
    for word, sound in reversed(chosen):
        start = 'oz' if re.match('[ˈˌ]?[aeiouæɑɐəɛɪɔʊʌᵻ]', sound) else 'z'
        end = 'ch' if sound[-1] in 'szʃʒ' else 'p' if sound[-1] in 'ptkfθ' else 'b'
        text = f'{text[:word.start()]}{start}or{end}{text[word.end():]}'
    parts = re.split('[ˈˌ]?(?:ˈoʊ)?zˈ?ˌ?ɔːɹ(?:[pb]|tʃ)', say(text))
    if len(parts) != len(chosen) + 1:
        raise ValueError(f'Lost a word of sounds.json in: {say(text)}')
    fixed = parts[0] + ''.join(sound + after for (_, sound), after in zip(chosen, parts[1:]))
    # The usual way has the better rhythm, where the sounds are the same.
    without_stress = str.maketrans('', '', 'ˈˌ')
    return usual if usual.translate(without_stress) == fixed.translate(without_stress) else fixed


TENS = ('', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety')


def year_words(year):
    """1899 as "18 99", which the voice would call "one thousand eight hundred ninety-nine"."""
    century, rest, decade = year.groups()
    if decade:
        rest = 'hundreds' if rest == '00' else 'tens' if rest == '10' else re.sub('ys$', 'ies', f'{TENS[int(rest[0])]}s')
    elif rest == '00':
        rest = 'hundred'
    elif rest[0] == '0':
        rest = f'oh {rest[1]}'
    return f'{century} {rest}'


def spoken_text(text):
    """The text as the voice should read it."""
    text = re.sub(r'\bI’M\b', 'I’m', text)
    text = re.sub(r'(?<![\d,.])(1[1-9]|20(?=[1-9]))(\d\d)(s?)\b(?!,\d)', year_words, text)
    # Times of day: "12:00", "12:05", "11:59".
    text = re.sub(r'\b(\d\d?):00\b', r'\1 o’clock', text)
    text = re.sub(r'\b(\d\d?):0(\d)\b', r'\1 oh \2', text)
    text = re.sub(r'\b(\d\d?):(\d\d)\b', r'\1 \2', text)
    # Scores, as in "Floating: 10/10."
    text = re.sub(r'\b(\d+)/(10)\b', r'\1 out of \2', text)
    # Shouted words in capitals would be spelled out.
    text = re.sub(r'\b[A-Z]{2,}\b',
                  lambda m: m[0] if m[0] in SOUNDS['names'] else m[0].capitalize(), text)
    # The full stop of a title would be a pause: "Mrs. … Crumb".
    text = re.sub(r'\b(Mrs?|Ms|Dr)\.(?=\s)', r'\1', text)
    return text.translate(str.maketrans('’“”', '\'""'))


# Part of a word, as its sounds between slashes: "/dˈoʊ/" for the end of "window".
SOUND = r'(?<!\S)/(\S+)/(?=\.?(?:\s|$))'


def speak(text, speed=SPEED):
    """The words in Heart's voice, at the narration's loudness."""
    said = ''.join(part if at % 2 else phonemes(spoken_text(part)) if part.strip(' .') else part
                   for at, part in enumerate(re.split(SOUND, text)))
    sound, _ = voice().create(said, voice=voice().get_voice_style('af_heart'),
                              speed=speed, trim=True, is_phonemes=True)
    voiced = sound[np.abs(sound) > 1e-4]
    gain = 10 ** (RMS_DB / 20) / np.sqrt(np.mean(voiced**2))
    return np.clip(sound * gain, -0.97, 0.97)


def show_sounds(sentences):
    """Prints the words of sounds.json in these sentences, with the sound each one gets."""
    said = collections.defaultdict(list)
    for sentence in sentences:
        text = spoken_text(sentence.replace(NAME, STAND_INS[0]))
        for word, sound in chosen_sounds(text):
            around = text[max(0, word.start() - 40):word.start()] + f'[{word[0]}]' + text[word.end():word.end() + 40]
            said[word[0].lower(), sound].append(around)
    for (word, sound), places in sorted(said.items()):
        print(f'{word} {sound}', *dict.fromkeys(places), sep='\n  ')


def hear(sound):
    """What the recognizer hears, as [word, start in seconds] pairs."""
    pk = f'{MODELS}/pk'
    recognizer = loaded('ear', lambda: sherpa_onnx.OfflineRecognizer.from_transducer(
        encoder=f'{pk}/encoder.int8.onnx', decoder=f'{pk}/decoder.int8.onnx',
        joiner=f'{pk}/joiner.int8.onnx', tokens=f'{pk}/tokens.txt', num_threads=1,
        model_type='nemo_transducer'))
    stream = recognizer.create_stream()
    quiet = np.zeros(SR // 4, np.float32)
    stream.accept_waveform(SR, np.concatenate([quiet, sound, quiet]).astype(np.float32))
    recognizer.decode_stream(stream)
    words = []
    for token, start in zip(stream.result.tokens, stream.result.timestamps):
        if token.startswith(' ') or not words:
            words.append([token.strip(), start - 0.25])
        else:
            words[-1][0] += token
    return [w for w in words if re.search(r'\w', w[0])]


# The recognizer's spelling of words that sound the same.
SPELLINGS = {'cosy': 'cozy', 'nanny': 'nani', 'grey': 'gray', 'pyjamas': 'pajamas', 'colour': 'color',
             'coloured': 'colored', 'colourful': 'colorful', 'mamma': 'mama', 'mammas': 'mamas',
             'neighbour': 'neighbor', 'neighbours': 'neighbors', 'hiccupping': 'hiccuping',
             'who': 'woo', 'whoo': 'woo', 'hick': 'hic', 'hmm': 'hm', 'hum': 'hm', 'hem': 'hm',
             'shh': 'sh', 'ahh': 'ah', 'knight': 'night'}


def plain(text):
    """The words alone, to compare what was heard with what was written."""
    words = re.sub(r"[^a-z0-9 ]", '', re.sub(r'[-–—…]', ' ', text.lower()))
    # Stretched words are heard short: ahhhh as "ah".
    words = re.sub(r'(.)\1{2,}', r'\1', words).split()
    return [SPELLINGS.get(word, word) for word in words]


def same(heard, text):
    return ''.join(plain(' '.join(w for w, _ in heard))) == ''.join(plain(text))


def say_short(text, speed, around):
    """A short line and what the recognizer hears, or None if its ends can't be found.

    On its own a short line comes out with sounds added ("Up." as "nuppy"), and the recognizer
    mishears it too. So it is said between two other sentences, and cut out at the pauses.
    """
    lead_in, word_before, lead_out, word_after = around
    # A line that trails off, or ends in a title, would run on into the next sentence.
    stopped = re.sub(r'…(\W*)$', r'.\1', re.sub(r'\b(Mrs?|Ms|Dr)\.(\W*)$', r'\1,\2', text))
    if not re.search(r'[.,!?…]\W*$', stopped):
        stopped += '.'
    sound = speak(f'{lead_in} {stopped} {lead_out}', speed)
    heard = hear(sound)
    words = [''.join(plain(word)) for word, _ in heard]
    if word_before not in words or word_after not in words[words.index(word_before):]:
        return None
    first = words.index(word_before) + 1
    last = len(words) - 1 - words[::-1].index(word_after)
    pauses = [(i, j) for i, j in hushes(sound, heard[first - 1][1] + 0.15, heard[last][1] + 0.05)
              if j - i > SR * 0.04]
    if len(pauses) < 2:
        return None
    start, end = pauses[0][0], pauses[-1][1]
    # Without a pause before it the first silence comes later, and its first word would be cut off.
    if first < last and heard[first][1] < start / SR - 0.12:
        return None
    # And without one after it the last silence comes earlier.
    if first < last and heard[last - 1][1] > end / SR - 0.05:
        return None
    said_from, said_to = edges(sound[start:end])
    if said_to - said_from < SR * max(0.3, 0.045 * len(''.join(plain(text)))):
        return None
    return sound[start:end], [[word, time - start / SR] for word, time in heard[first:last]]


def hear_cut(cut, around):
    """The words left in a short line's cut, heard between two sentences that have pauses around it."""
    lead_in, word_before, lead_out, word_after = around
    quiet = np.zeros(int(SR * 0.35), np.float32)
    words = hear(np.concatenate([speak(lead_in), quiet, cut, quiet, speak(lead_out)]))
    said = [''.join(plain(word)) for word, _ in words]
    if word_before not in said or word_after not in said[said.index(word_before):]:
        return []
    return words[said.index(word_before) + 1:len(said) - 1 - said[::-1].index(word_after)]


def say_sound(sound, speed):
    """A part of a word said alone, or None if its ends can't be found: no word for the recognizer.

    It is cut out at the pauses the dashes make: the longest, and the longest before that one.
    A k or t inside it makes a shorter one.
    """
    said = speak(f'Here we go. — {sound}. — Then we went home.', speed)
    length = lambda pause: pause[1] - pause[0]
    pauses = [pause for pause in hushes(said, 0.5, len(said) / SR - 0.5) if length(pause) > SR * 0.06]
    if len(pauses) < 2:
        return None
    after = max(pauses, key=length)
    before = max((pause for pause in pauses if pause[1] < after[0] - SR * 0.12), key=length, default=None)
    if before is None:
        return None
    cut = said[before[1] - SR // 100:after[0] + SR // 50]
    loud = np.sqrt(np.mean(cut**2))
    return cut if 0.12 < len(cut) / SR < 1.1 and loud > 0.02 else None


def best(text):
    """The words said so that the recognizer hears exactly them, or else as usual, and what it heard."""
    first, most = None, -1
    if re.fullmatch(SOUND, text):
        for speed in (SPEED, 0.88, 0.8, 0.92, 0.76, 0.96):
            sound = say_sound(text, speed)
            if sound is not None:
                return sound, [], True
        return speak(text), [], False
    for around in AROUND if len(plain(text)) <= 4 else (None,):
        for speed in (SPEED, 0.88, 0.8, 0.92):
            if around:
                said = say_short(text, speed, around)
                if said is None:
                    continue
                sound, heard = said
                # The whole take can be right while the cut lost its first or last word.
                left = hear_cut(sound, around)
                if not same(left, text):
                    kept = difflib.SequenceMatcher(None, ''.join(plain(text)), ''.join(
                        plain(' '.join(word for word, _ in left)))).ratio()
                    if len(heard) >= len(plain(text)) and kept > most:
                        first, most = (sound, heard, False), kept
                    continue
            else:
                sound = speak(text, speed)
                heard = hear(sound)
            if same(heard, text):
                return sound, heard, True
            # Fewer words than written: the cut may have lost one ("This way!" calls Pat).
            if len(heard) >= len(plain(text)):
                first = first or (sound, heard, False)
    if first:
        return first
    sound = speak(text)
    return sound, hear(sound), False


def hushes(sound, start, end):
    """The silences of 15 ms or more that touch the time between start and end, as sample ranges."""
    window = SR // 200
    loudness = np.sqrt(np.convolve(sound**2, np.ones(window) / window, 'same'))
    quiet = np.concatenate([[False], loudness < 0.03 * loudness.max(), [False]])
    turns = np.flatnonzero(np.diff(quiet.astype(int)))
    found = [(i, j) for i, j in zip(turns[::2], turns[1::2])
             if j - i >= SR * 0.015 and j > start * SR and i < end * SR]
    if found:
        return found
    # No silence at all: the quietest moment has to do.
    i, j = max(0, int(start * SR)), max(1, int(end * SR))
    at = i + int(np.argmin(loudness[i:j])) if i < min(j, len(sound)) else min(i, len(sound))
    return [(at, at)]


def edges(sound):
    loud = np.flatnonzero(np.abs(sound) > SILENT)
    return (loud[0], loud[-1] + 1) if loud.size else (0, 0)


def cut_out(sound, heard, at, which):
    """Where the stand-in heard at `at` starts and ends, as sample numbers.

    `which` of the silences near its start to take: -1 is the last, 0 the first.
    """
    begins = heard[at][1]
    if at == 0:
        start = 0
    else:
        # The silence of its first letter, or the pause before it.
        start = hushes(sound, max(begins - 0.16, heard[at - 1][1] + 0.06), begins + 0.18)[which][0]
    if at + 1 == len(heard):
        return start, len(sound)
    # Past the click its last letter can end with.
    return start, hushes(sound, max(begins, start / SR) + 0.14, heard[at + 1][1] + 0.02)[-1][1]


def gap(before, after, comma):
    """The pause between two parts of one sentence, in seconds, past the stand-in's stopped breath."""
    silence = (len(before) - edges(before)[1] + edges(after)[0]) / SR
    return round(max(0.15 if comma else 0.02, silence - 0.05), 2)


def sentence_pieces(sentence):
    """A sentence as clips, name slots and pauses in seconds, and whether it was heard right."""
    if NAME not in sentence:
        sentence = re.sub('^[^\\W_]+(?=(?:’s)?$)', lambda m: NAMED.get(m[0], m[0]), sentence)
        sound, heard, right = best(sentence)
        return [sound], right, heard
    # So that the name can be cut out of "{name}-o-saurus".
    sentence = sentence.replace(NAME + '-', NAME + ' ')
    slots = re.findall(r"\{name\}([’']s)?(?=([.!?…]*))", sentence)
    texts = re.split(r"\{name\}(?:[’']s)?", sentence)
    best_cut = None
    said = {}
    # As written first. Where the stand-in runs into the next word ("Pat is"), a comma after it,
    # then also before it, makes a pause to cut in.
    for (before, after), which, stand_in in itertools.product(
            (('', ''), ('', ','), (',', ',')), (-1, 0), STAND_INS):
        spoken = re.sub(r'(?<=\w)(?= \{name\})', before, sentence)
        spoken = re.sub(r'\{name\}(?= )', NAME + after, spoken).replace(NAME, stand_in)
        if spoken not in said:
            said[spoken] = best(spoken)
        sound, heard, right = said[spoken]
        found = [i for i, (word, _) in enumerate(heard)
                 if ''.join(plain(word)) in (stand_in.lower(), stand_in.lower() + 's')]
        if len(found) != len(slots):
            continue
        parts, slot_names, at = [], [], 0
        for i, (possessive, stop) in zip(found, slots):
            start, end = cut_out(sound, heard, i, which)
            parts += [sound[at:start], sound[start:end]]
            # The last word of a sentence falls in tone, so a name there has its own recording.
            slot_names.append(NAME + ('’s' if possessive else '.' if stop else ''))
            at = end
        parts.append(sound[at:])
        left, match = left_over(parts[::2], ' '.join(texts))
        if best_cut is None or match > best_cut[0]:
            best_cut = match, parts, slot_names, right and match == 1, left, bool(after)
        if right and match == 1:
            break
    if best_cut is None:
        return None, False, heard
    _, parts, slot_names, right, left, paused = best_cut
    pieces = []
    for i, part in enumerate(parts):
        if i % 2 == 0 and edges(part)[1] - edges(part)[0] < SR * 0.04:
            continue
        if pieces:
            comma = texts[(i - 1) // 2].endswith(', ') if i % 2 else texts[i // 2].startswith(',')
            pause = gap(parts[i - 1], part, comma)
            pieces.append(min(pause, 0.05) if paused and not comma else pause)
        pieces.append(slot_names[i // 2] if i % 2 else part)
    return pieces, right, left


def left_over(parts, text):
    """What is heard once the stand-in is out, and how much of it is the sentence's own words, up to 1."""
    pause = np.zeros(SR // 4, np.float32)
    heard = hear(np.concatenate([sound for part in parts for sound in (trimmed(part), pause)]))
    words = ''.join(plain(' '.join(word for word, _ in heard)))
    return heard, difflib.SequenceMatcher(None, words, ''.join(plain(text)), False).ratio()


def trimmed(sound):
    """The sound with 20 ms of the silence around it, faded so that no cut clicks."""
    start, end = edges(sound)
    breath, fade = SR // 50, SR // 200
    sound = sound[max(0, start - breath):end + breath].copy()
    if len(sound) > 2 * fade:
        sound[:fade] *= np.linspace(0, 1, fade)
        sound[-fade:] *= np.linspace(1, 0, fade)
    return sound


def write_mp3(sound, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    sf.write(path + '.wav', trimmed(sound), SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', path + '.wav', '-ac', '1',
                    '-codec:a', 'libmp3lame', '-q:a', '6', path], check=True)
    os.remove(path + '.wav')


def clip_id(sentence, at):
    return hashlib.sha1(f'{sentence}|{at}'.encode()).hexdigest()[:12]


def name_slug(name):
    """Same rule as nameSlug in recorded.ts: accents dropped, so Zoë is zoe."""
    return re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', name).lower())


def record_lines(sentences, out, log):
    for sentence in sentences:
        path = f'{out}/work/lines/{clip_id(sentence, 0)}.json'
        if os.path.exists(path):
            continue
        pieces, right, heard = sentence_pieces(sentence)
        if not right:
            log(f'{sentence}\t{" ".join(w for w, _ in heard)}')
        if pieces is None:
            continue
        for i, piece in enumerate(pieces):
            if isinstance(piece, np.ndarray):
                pieces[i] = clip_id(sentence, i)
                write_mp3(piece, f'{out}/heart/{pieces[i]}.mp3')
        os.makedirs(os.path.dirname(path), exist_ok=True)
        json.dump(pieces, open(path, 'w'))


def record_names(names, out, log):
    """Each name mid-sentence, with ’s, and as the last word.

    It starts a sentence, so that the pause before it keeps its first sound whole.
    """
    for name in names:
        slug = name_slug(name)
        path = f'{out}/work/names/{slug}.json'
        if os.path.exists(path):
            continue
        clips = {}
        for suffix, said, next_word in (('', f'{name} took the train.', 'took'),
                                        ('-s', f'{name}’s train came too.', 'train'),
                                        ('-end', f'{name}.', None)):
            sound = speak(f'Look at that. {said}')
            heard = hear(sound)
            words = [''.join(plain(w)) for w, _ in heard]
            that = words.index('that') if 'that' in words else None
            if that is None or that + 1 == len(words) or (next_word and next_word not in words[that:]):
                log(f'{name}{suffix}\t{" ".join(w for w, _ in heard)}')
                sound = speak(name + ('’s' if suffix == '-s' else '') + '.')
                start, end = 0, len(sound)
            else:
                pauses = hushes(sound, heard[that][1] + 0.15, heard[that + 1][1] + 0.1)
                start = max(pauses, key=lambda pause: pause[1] - pause[0])[1] - SR // 50
                end = len(sound)
                if next_word:
                    # The silence of the T after it, before its click.
                    begins = heard[words.index(next_word)][1]
                    end = hushes(sound, begins - 0.2, begins - 0.03)[-1][0]
            mp3 = f'{out}/work/names/{slug}{suffix}.mp3'
            write_mp3(sound[max(0, start):end], mp3)
            clips[slug + suffix] = base64.b64encode(open(mp3, 'rb').read()).decode()
            os.remove(mp3)
        json.dump(clips, open(path, 'w'))


# How the name listener (src/nameSound/) writes each sound of the voice, longest first.
ARPABET = {
    'dʒ': 'JH', 'tʃ': 'CH', 'ɜːɹ': 'ER', 'ɜː': 'ER', 'ɚ': 'ER', 'aɪ': 'AY', 'aʊ': 'AW', 'eɪ': 'EY',
    'oʊ': 'OW', 'ɔɪ': 'OY', 'iə': 'IY AH', 'i': 'IY', 'u': 'UW', 'ɑ': 'AA', 'ɔ': 'AO', 'o': 'OW',
    'ᵻ': 'IH', 'ɪ': 'IH', 'ʊ': 'UH', 'ɛ': 'EH', 'e': 'EY', 'æ': 'AE', 'ʌ': 'AH', 'ə': 'AH', 'ɐ': 'AH',
    'a': 'AA', 'b': 'B', 'd': 'D', 'ð': 'DH', 'f': 'F', 'ɡ': 'G', 'h': 'HH', 'j': 'Y', 'k': 'K',
    'l': 'L', 'm': 'M', 'n': 'N', 'ŋ': 'NG', 'p': 'P', 'ɹ': 'R', 'r': 'R', 's': 'S', 'ʃ': 'SH',
    't': 'T', 'ɾ': 'T', 'θ': 'TH', 'v': 'V', 'w': 'W', 'x': 'K', 'z': 'Z', 'ʒ': 'ZH',
}


def name_sounds(name):
    """The name's speech sounds as the name listener hears them: Mia is M IY AH."""
    said = re.sub('[ˈˌ]', '', phonemes(f'{name}.'))
    return ' '.join(ARPABET[sound] for sound in re.findall('|'.join(ARPABET), said))


def line_file(sentence):
    """Which file of the list holds a sentence, as lineFile in recorded.ts."""
    value = 2166136261
    units = sentence.encode('utf-16-le')
    for at in range(0, len(units), 2):
        value = (value ^ int.from_bytes(units[at:at + 2], 'little')) * 16777619 % 2 ** 32
    return f'lines/{value % LINE_FILES}.json'


def packed_lines(app):
    """Every sentence the app's list has, with its pieces."""
    return {sentence: pieces for path in glob.glob(f'{app}/lines/*.json')
            for sentence, pieces in json.load(open(path)).items() if sentence}


def write_lines(lines, app):
    """Writes the app's list, a sentence to a line, and drops the recordings no sentence uses."""
    files = {f'lines/{at}.json': {} for at in range(LINE_FILES)}
    for sentence in sorted(lines):
        files[line_file(sentence)][sentence] = lines[sentence]
    os.makedirs(f'{app}/lines', exist_ok=True)
    for path, some in files.items():
        with open(f'{app}/{path}', 'w') as file:
            file.write('{\n')
            # The empty last entry has every other line end in a comma, so that git's union
            # merge (see .gitattributes) can put sentences that two branches add together.
            for sentence, pieces in some.items():
                file.write(f'{json.dumps(sentence, ensure_ascii=False)}: {json.dumps(pieces, ensure_ascii=False)},\n')
            file.write('"": []\n}\n')
    used = {f'{piece}.mp3' for pieces in lines.values() for piece in pieces
            if isinstance(piece, str) and NAME not in piece and len(piece) < 32}
    there = {os.path.basename(path) for path in glob.glob(f'{app}/heart/*.mp3')}
    for name in there - used:
        os.remove(f'{app}/heart/{name}')
    print(len(lines), 'sentences;', len(there - used), 'unused recordings dropped;',
          len(used - there), 'missing', *sorted(used - there)[:3])


def pack(out, app, sentences):
    """Adds what was recorded so far, of these sentences and all names, to what the app has.

    {listed as: sentence} lists a recording under another name, as "win[dow]": "/dˈoʊ/".
    """
    lines = packed_lines(app)
    added = 0
    os.makedirs(f'{app}/heart/names', exist_ok=True)
    for listed, sentence in sentences.items():
        path = f'{out}/work/lines/{clip_id(sentence, 0)}.json'
        if not os.path.exists(path):
            continue
        lines[listed] = json.load(open(path))
        added += 1
        for at, piece in enumerate(lines[listed]):
            if isinstance(piece, str) and NAME not in piece:
                # scripts/upload-voice.mjs stores it under this name, away from the repository.
                with open(f'{out}/heart/{piece}.mp3', 'rb') as mp3:
                    lines[listed][at] = hashlib.md5(mp3.read()).hexdigest()
    print(added, 'of', len(sentences), 'sentences added')
    write_lines(lines, app)
    pack_names(out, app)


def pack_names(out, app):
    """Adds the recorded names; each keeps its place in the list, which tells its file."""
    path = f'{app}/names.json'
    names = json.load(open(path))['names'] if os.path.exists(path) else []
    at = {name_slug(name): i for i, name in enumerate(names)}
    files = collections.defaultdict(dict)
    for recorded in sorted(glob.glob(f'{out}/work/names/*.json')):
        slug = os.path.basename(recorded)[:-len('.json')]
        if slug not in at:
            at[slug] = len(names)
            names.append(slug)
        # Each way to say the name has a file of its own, as a page seldom needs them all.
        for key, mp3 in json.load(open(recorded)).items():
            files[f'{at[slug] // NAMES_PER_FILE}{key[len(slug):]}'][key] = mp3
    for shared, clips in files.items():
        shared = f'{app}/heart/names/{shared}.json'
        before = json.load(open(shared)) if os.path.exists(shared) else {}
        json.dump({**before, **clips}, open(shared, 'w'), indent=0)
    with open(path, 'w') as file:
        json.dump({'names': names, 'namesPerFile': NAMES_PER_FILE}, file, ensure_ascii=False,
                  separators=(',', ':'))
        file.write('\n')
    # What the name listener looks a name up by, in the list's order.
    with open(f'{app}/name-sounds.json', 'w') as file:
        # Two spellings can share a slug (Zoe, Zoë); the first is the one with a recording.
        first = {}
        for name in names:
            first.setdefault(name_slug(name), name_sounds(name))
        json.dump(first, file, separators=(',', ':'))
    print(len(names), 'names')


def main():
    what, *args = sys.argv[1:]
    if what == 'pack':
        wanted = {}
        for path in args[2:]:
            some = json.load(open(path))
            wanted.update(some if isinstance(some, dict) else zip(some, some))
        return pack(*args[:2], wanted)
    if what == 'keep':
        wanted = {s for path in args[1:] for s in json.load(open(path))}
        return write_lines({s: p for s, p in packed_lines(args[0]).items() if s in wanted}, args[0])
    if what == 'sounds':
        return show_sounds(json.load(open(args[0])))
    items, out = json.load(open(args[0])), args[1]
    shard, of = map(int, (args[2] if len(args) > 2 else '0/1').split('/'))
    os.makedirs(f'{out}/work/names', exist_ok=True)
    with open(f'{out}/work/check-{what}-{shard}.txt', 'a') as file:
        record = record_lines if what == 'lines' else record_names
        record(items[shard::of], out, lambda line: print(line, file=file, flush=True))


if __name__ == '__main__':
    main()
