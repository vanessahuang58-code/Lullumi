"""Records the goals in assets/goals/voice/ in the little kid's voice Vanessa picked (12-29).

No real child is recorded or copied: VoxCPM2 (free, Apache 2.0) made the voice from a
description, and scripts/goals/voice.mp3 is the sample that every new line follows.

    pip install voxcpm==2.* soundfile scipy sherpa-onnx
    python3 scripts/goals/voice.py <VoxCPM2 folder> <sherpa-onnx whisper-base.en folder> [name ...]

Speech recognition checks each line, and a wrong one is said again with another seed.
A new line also goes into src/goals/goalVoice.ts.
"""

import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import sherpa_onnx
import soundfile
import torch
from scipy.signal import resample_poly
from voxcpm import VoxCPM

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'assets/goals/voice'
STYLE = '(warm, friendly child voice, clear, unhurried)'
RATE = 48_000

TITLES = {
    'make-your-character': ('character', 'Make your character!'),
    'finish-your-first-book': ('firstBook', 'Finish your first book!'),
    'learn-3-new-words': ('words', 'Learn three new words!'),
    'try-a-new-kind-of-book': ('kind', 'Try a new kind of book!'),
    'read-a-book-out-loud': ('aloud', 'Read a book out loud!'),
    'make-your-own-story': ('story', 'Make your own story!'),
    'read-your-first-book-out-loud': ('aloud', 'Read your first book out loud!'),
    'read-5-books-out-loud': ('aloud', 'Read five books out loud!'),
    'read-15-books-out-loud': ('aloud', 'Read fifteen books out loud!'),
    'read-30-books-out-loud': ('aloud', 'Read thirty books out loud!'),
    'read-60-books-out-loud': ('aloud', 'Read sixty books out loud!'),
    'read-100-books-out-loud': ('aloud', 'Read one hundred books out loud!'),
    'read-10-animal-books': ('animals', 'Read ten animal books!'),
    'read-40-animal-books': ('animals', 'Read forty animal books!'),
}
HOW = {
    'character': 'Pick your hair, your clothes and your friend.',
    'firstBook': 'Pick a book and go to the very last page.',
    'words': 'Tap a word in a book and save it with the star. Then find it again in a book.',
    'kind': 'Pick a book from a shelf you have not read yet.',
    'aloud': 'Pick a book to learn with, then read it out loud.',
    'story': 'Tell Loomy your idea.',
    'animals': 'Pick books with animals in them.',
}
WEEKLY = {'learn-3-new-words', 'try-a-new-kind-of-book', 'read-a-book-out-loud'}
# The counts of a goal that come before its last one are never shown as done.
NEVER_DONE = {
    'read-your-first-book-out-loud', 'read-5-books-out-loud', 'read-15-books-out-loud',
    'read-30-books-out-loud', 'read-60-books-out-loud', 'read-10-animal-books',
}  # fmt: skip


def lines():
    """Each file's name and words: all of a goal in one, so it is one kid from start to end."""
    for name, (how, title) in TITLES.items():
        yield f'{name}-star', f'{title} {HOW[how]} Win a star!'
        if name not in WEEKLY:
            yield f'{name}-present', f'{title} {HOW[how]} Win a present!'
        if name not in NEVER_DONE:
            yield f'{name}-done', f'{title} You did it!'


LINES = dict(lines())


def words(text):
    text = re.sub(r'\d+', lambda number: NUMBERS.get(number[0], number[0]), text.lower())
    text = re.sub(r'\b(lumi|loomie|lumie|lumy|loomi|lou me)\b', 'loomy', text)
    return re.findall(r"[a-z']+", text)


NUMBERS = {
    '3': 'three', '5': 'five', '10': 'ten', '15': 'fifteen',
    '30': 'thirty', '40': 'forty', '60': 'sixty', '100': 'one hundred',
}  # fmt: skip


def listener(folder):
    part = lambda name: str(Path(folder) / f'base.en-{name}')
    whisper = sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=part('encoder.onnx'), decoder=part('decoder.onnx'), tokens=part('tokens.txt')
    )

    def hear(sound):
        stream = whisper.create_stream()
        stream.accept_waveform(16_000, np.pad(resample_poly(sound, 1, 3).astype('f4'), 8_000))
        whisper.decode_stream(stream)
        return stream.result.text

    return hear


def height(sound):
    """How high the voice is, in Hz: the middle of its voiced moments."""
    sound = resample_poly(sound, 1, 3)
    found = []
    for at in range(0, len(sound) - 1024, 320):
        part = sound[at : at + 1024]
        if np.sqrt((part**2).mean()) < 0.03:
            continue
        part = part - part.mean()
        match = np.correlate(part, part, 'full')[1023:]
        lag = np.argmax(match[26:180]) + 26
        if match[lag] > 0.5 * match[0]:
            found.append(16_000 / lag)
    return np.median(found) if found else 0


# The sample's voice is 327 Hz high. A take far from it sounds like another kid.
KID = (290, 385)


def main(model_folder, whisper_folder, *names):
    hear = listener(whisper_folder)
    model = VoxCPM.from_pretrained(model_folder, load_denoiser=False, optimize=False)
    with tempfile.TemporaryDirectory() as folder:
        wav = f'{folder}/line.wav'
        for name in names or LINES:
            for seed in range(1, 11):
                torch.manual_seed(seed)
                sound = np.asarray(
                    model.generate(
                        text=STYLE + LINES[name],
                        reference_wav_path=str(Path(__file__).with_name('voice.mp3')),
                    ),
                    dtype='f4',
                )
                heard, hertz = hear(sound), height(sound)
                right = words(heard) == words(LINES[name]) and KID[0] < hertz < KID[1]
                took = len(sound) / RATE
                print(f'{name}: {"kept" if right else "again"}, {hertz:.0f} Hz, {took:.1f} s, "{heard}"', flush=True)
                if right:
                    break
            else:
                print(f'{name}: NOT RIGHT, the old recording stays')
                continue
            soundfile.write(wav, sound, RATE)
            subprocess.run(
                ['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'loudnorm=I=-18:TP=-2',
                 '-ar', '24000', '-ac', '1', '-b:a', '56k', str(OUT / f'{name}.mp3')],
                check=True,
            )  # fmt: skip


if __name__ == '__main__':
    main(*sys.argv[1:])
