"""Records Lullumi story narration with Kokoro (free, Apache 2.0).

Day voice: af_heart. Night voice: 60/40 af_nicole + af_heart, slower and softer
(the three night steps are made at playback: a touch slower and quieter each step).

Usage: python3 record.py <books.json> <names.json> <out dir> [day|night ...]
Then run poems.py: this starts the manifest over with only the books it is given.
Model files kokoro.onnx + voices.bin come from the kokoro-onnx GitHub release
model-files-v1.0 (set KOKORO_DIR, default /tmp/voicetest).

Delivery rules (Vanessa, 12-16): pause at every comma; exclamations get more
energy, a rising end and a pause after; sound effects are said on their own,
brighter and louder, then a beat; a pause before dialogue, and dialogue a
little higher so it sounds like a character.

The unit is a sentence, split the same way as the app splits (see split()).
A sentence with the child's name is recorded in pieces around the name, and
each name is recorded once per voice, plain and possessive. Names are saved many
to a file, so the file a page asks for never tells the site the child's name.
"""
import base64, glob, hashlib, json, os, re, subprocess, sys, tempfile, unicodedata
from math import gcd

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly

SR = 24000
KDIR = os.environ.get('KOKORO_DIR', '/tmp/voicetest')
k = Kokoro(f'{KDIR}/kokoro.onnx', f'{KDIR}/voices.bin')
S = k.get_voice_style

VOICES = {
    'day': dict(style=S('af_heart'), speed=0.85, rms_db=-20.0),
    'night': dict(style=0.6 * S('af_nicole') + 0.4 * S('af_heart'), speed=0.77, rms_db=-21.5),
}

# Same rule as src/reading/recorded.ts: a break after . ! ? or … (with an optional closing quote).
SPLIT = re.compile(r'(?<=[.!?…])\s+|(?<=[.!?…][”’"])\s+')
SFX = re.compile(r"^(plink|plonk|bong|boom|whoosh|poof|pop|splash|ding|dong|hoot|thump|crash|swish|zoom|whizz|whiz|bang|crunch|munch|chomp|squeak|creak|knock|ribbit|woof|meow|tweet|honk|beep|boop|clang|clink|thud|splat|hic|achoo|ta-da|tada|zap|ping|toot|vroom|wheee|whee|yawn)$", re.I)
NAME = '{name}'

# How many names share a file. They go in by the order of the list, most common first,
# so the names in a file are about as common as each other.
NAMES_PER_FILE = 50


def split(text):
    return [s for s in SPLIT.split(' '.join(text.split())) if s]


def pieces(sentence):
    """The sentence as text pieces and name slots ('{name}' or '{name}’s')."""
    out = []
    parts = sentence.split(NAME)
    for i, part in enumerate(parts):
        if i > 0:
            m = re.match(r"^(’s|'s)", part)
            if m:
                out.append(NAME + '’s'); part = part[len(m.group(1)):]
            else:
                out.append(NAME)
        if part.strip(' '):
            out.append(part)
    return out


def clip_id(text):
    return hashlib.sha1(text.encode()).hexdigest()[:12]


def sil(s):
    return np.zeros(int(SR * s), dtype=np.float32)


def pitched(text, style, speed, pitch=1.0, gain_db=0.0):
    """Says text, pitch-shifted by resampling: made at speed/pitch so the tempo stays."""
    words = text.strip()
    if not re.search(r'\w', words):
        return sil(0.05)
    a, _ = k.create(words, voice=style, speed=speed / pitch, trim=True)
    if abs(pitch - 1) > 1e-3:
        up, down = round(1000 / pitch), 1000
        g = gcd(up, down); a = resample_poly(a, up // g, down // g).astype(np.float32)
    return a * (10 ** (gain_db / 20))


def clauses_audio(text, style, speed, base_pitch):
    """One piece of a sentence, said with the delivery rules."""
    out = []
    excl = text.rstrip(' ”’"').endswith('!')
    clauses = [c for c in re.split(r'(?<=,)\s+', text.strip()) if c.strip()]
    for ci, c in enumerate(clauses):
        last = ci == len(clauses) - 1
        word = re.sub(r'[^\w-]', '', c)
        if SFX.match(word) or (re.fullmatch(r'[A-Z!?,.…’”“\' -]+', c.strip()) and len(word) <= 8 and word):
            out += [pitched(c.strip(' ,') + '!', style, speed * 1.05, base_pitch * 1.09, 4.0), sil(0.4)]
            continue
        words = c.split()
        if excl and last and len(words) > 1:
            out += [pitched(' '.join(words[:-1]), style, speed * 1.06, base_pitch * 1.03, 2.5), sil(0.03),
                    pitched(words[-1], style, speed * 1.02, base_pitch * 1.11, 3.5)]
        elif excl and last:
            out.append(pitched(c, style, speed * 1.06, base_pitch * 1.08, 3.0))
        else:
            out.append(pitched(c, style, speed, base_pitch))
        if not last:
            out.append(sil(0.35))
    return out


def piece_audio(text, voice, ends_sentence):
    """A text piece: narration and “dialogue” parts, then the pause that ends a sentence."""
    v = VOICES[voice]
    out = []
    for j, part in enumerate(re.split(r'(“[^”]*”?)', text)):
        if not part.strip():
            continue
        if part.startswith('“'):
            out.append(sil(0.45))
            out += clauses_audio(part.strip('“”'), v['style'], v['speed'] * 0.97, 1.05)
            out.append(sil(0.2))
        else:
            out += clauses_audio(part, v['style'], v['speed'], 1.0)
    if ends_sentence:
        out.append(sil(0.85 if text.rstrip(' ”’"').endswith('!') else 0.6))
    return np.concatenate(out) if out else sil(0.05)


def plan(sentences, mark=''):
    """Each sentence's clip ids and name slots, and what each clip says: (text, ends the sentence)."""
    ids, clips = {}, {}
    for sentence in sentences:
        parts = pieces(sentence)
        ids[sentence] = []
        for i, part in enumerate(parts):
            if part.startswith(NAME):
                ids[sentence].append(part)
                continue
            end = i == len(parts) - 1
            cid = clip_id(part + ('|end' if end else '') + mark)
            clips[cid] = (part, end)
            ids[sentence].append(cid)
    return ids, clips


def record(clips, voice, out, say=piece_audio):
    """Records the clips that don't exist yet."""
    for done, (cid, (text, end)) in enumerate(clips.items(), 1):
        path = f'{out}/{voice}/{cid}.mp3'
        if not os.path.exists(path):
            write_mp3(level(say(text, voice, end), VOICES[voice]['rms_db']), path)
        if done % 100 == 0:
            print(voice, done, '/', len(clips), flush=True)


def level(a, rms_db):
    voiced = a[np.abs(a) > 1e-4]
    rms = np.sqrt(np.mean(voiced ** 2)) if voiced.size else 1.0
    b = a * (10 ** (rms_db / 20) / max(rms, 1e-6))
    return np.clip(b, -0.97, 0.97)


def write_mp3(a, path):
    # Variable bit rate: pauses take almost nothing, so it is about a fifth
    # smaller than a steady 40 kbps at nearly the same sound. GitHub Pages has room for 1 GB in all.
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + '.wav'
    sf.write(tmp, a, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp, '-ac', '1', '-ar', '24000',
                    '-codec:a', 'libmp3lame', '-q:a', '8', path], check=True)
    os.remove(tmp)


def name_slug(name):
    """Same rule as nameSlug in recorded.ts: accents dropped, so Zoë is zoe."""
    return re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', name).lower())


def pack_names(names, clips, folder):
    """Saves the names' recordings, by slug (and slug-s), as {folder}/<n>.json files."""
    os.makedirs(folder, exist_ok=True)
    seen = set()
    for at in range(0, len(names), NAMES_PER_FILE):
        # Two spellings can share a slug (Zoe, Zoë); the app looks in the first one's file.
        slugs = [s for s in map(name_slug, names[at:at + NAMES_PER_FILE]) if s not in seen]
        seen.update(slugs)
        keys = [s + suffix for s in slugs for suffix in ('', '-s')]
        with open(f'{folder}/{at // NAMES_PER_FILE}.json', 'w') as file:
            json.dump({key: clips[key] for key in keys}, file, indent=0)


def record_names(names, voice, folder):
    """Records the names not in the folder's files yet, then saves them all."""
    clips = {}
    for path in glob.glob(f'{folder}/*.json'):
        clips.update(json.load(open(path)))
    v = VOICES[voice]
    with tempfile.TemporaryDirectory() as tmp:
        for name in names:
            for suffix, said in (('', name), ('-s', name + '’s')):
                key = name_slug(name) + suffix
                if key in clips:
                    continue
                path = f'{tmp}/{key}.mp3'
                write_mp3(level(pitched(said, v['style'], v['speed']), v['rms_db']), path)
                clips[key] = base64.b64encode(open(path, 'rb').read()).decode()
    pack_names(names, clips, folder)


def gather(books):
    """Every sentence the books can say, including choice questions and answer lines."""
    sentences = set()
    for b in books.values():
        for lv in b['text'].values():
            for pages in lv.values():
                for p in pages:
                    sentences.update(split(p))
        for c in b['choices']:
            sentences.update(split(c['ask']))
            for o in c['options']:
                sentences.update(split(o['line']))
    sentences.update(split('Goodnight, {name}. Sleep tight.'))
    return sorted(sentences)


def main():
    books = json.load(open(sys.argv[1]))
    names = json.load(open(sys.argv[2]))
    out = sys.argv[3]
    voices = sys.argv[4:] or ['day', 'night']
    sentences = gather(books)
    ids, clips = plan(sentences)
    manifest = {'sentences': ids, 'names': names, 'namesPerFile': NAMES_PER_FILE}
    json.dump(manifest, open(f'{out}/manifest.json', 'w'), ensure_ascii=False, indent=0)
    print(len(sentences), 'sentences', len(clips), 'clips', flush=True)
    for voice in voices:
        record(clips, voice, out)
        record_names(names, voice, f'{out}/{voice}/names')
        print(voice, 'done', flush=True)


if __name__ == '__main__':
    main()
