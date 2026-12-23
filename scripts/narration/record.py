"""Records Lullumi story narration with Kokoro (free, Apache 2.0).

Day voice: af_heart. Night voice: 60/40 af_nicole + af_heart, slower and softer
(the three night steps are made at playback: a touch slower and quieter each step).

Usage: python3 record.py <books.json> <names.json> <out dir> [day|night ...]
Model files kokoro.onnx + voices.bin come from the kokoro-onnx GitHub release
model-files-v1.0 (set KOKORO_DIR, default /tmp/voicetest).

Delivery rules (Vanessa, 12-16): pause at every comma; exclamations get more
energy, a rising end and a pause after; sound effects are said on their own,
brighter and louder, then a beat; a pause before dialogue, and dialogue a
little higher so it sounds like a character.

The unit is a sentence, split the same way as the app splits (see split()).
A sentence with the child's name is recorded in pieces around the name, and
each name is recorded once per voice, plain and possessive.
"""
import hashlib, json, os, re, subprocess, sys, unicodedata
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


def split(text):
    return [s for s in (p.strip() for p in SPLIT.split(text)) if s]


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


def level(a, rms_db):
    voiced = a[np.abs(a) > 1e-4]
    rms = np.sqrt(np.mean(voiced ** 2)) if voiced.size else 1.0
    b = a * (10 ** (rms_db / 20) / max(rms, 1e-6))
    return np.clip(b, -0.97, 0.97)


def write_mp3(a, path):
    # Variable bit rate: pauses take almost nothing, so it is about a fifth
    # smaller than a steady 40 kbps at nearly the same sound. The site has room for little more (1 GB on GitHub Pages).
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + '.wav'
    sf.write(tmp, a, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp, '-ac', '1', '-ar', '24000',
                    '-codec:a', 'libmp3lame', '-q:a', '8', path], check=True)
    os.remove(tmp)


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
    manifest = {'sentences': {}, 'names': [n for n in names]}
    jobs = {}
    for s in sentences:
        ps = pieces(s)
        ids = []
        for i, p in enumerate(ps):
            if p.startswith(NAME):
                ids.append(p)
            else:
                cid = clip_id(p + ('|end' if i == len(ps) - 1 else ''))
                jobs[cid] = (p, i == len(ps) - 1)
                ids.append(cid)
        manifest['sentences'][s] = ids
    json.dump(manifest, open(f'{out}/manifest.json', 'w'), ensure_ascii=False, indent=0)
    print(len(sentences), 'sentences', len(jobs), 'clips', flush=True)
    for voice in voices:
        done = 0
        for cid, (text, end) in jobs.items():
            path = f'{out}/{voice}/{cid}.mp3'
            if not os.path.exists(path):
                write_mp3(level(piece_audio(text, voice, end), VOICES[voice]['rms_db']), path)
            done += 1
            if done % 100 == 0:
                print(voice, done, '/', len(jobs), flush=True)
        for n in names:
            # Same rule as nameSlug in recorded.ts: accents dropped, so Zoë is zoe.
            slug = re.sub(r'[^a-z]', '', unicodedata.normalize('NFD', n).lower())
            for suffix, said in (('', n), ('-s', n + '’s')):
                path = f'{out}/{voice}/names/{slug}{suffix}.mp3'
                if not os.path.exists(path):
                    v = VOICES[voice]
                    write_mp3(level(pitched(said, v['style'], v['speed']), v['rms_db']), path)
        print(voice, 'done', flush=True)


if __name__ == '__main__':
    main()
