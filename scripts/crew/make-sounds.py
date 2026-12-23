"""Makes the crew's tap sounds in assets/crew/sounds/ (one short, soft .mp3 per friend).

Real recordings (public domain or CC BY, see assets/crew/sounds/CREDITS.md) are trimmed
from the original files, downloaded into a folder given as the first argument. Animals
with no free recording get a sound drawn here from plain tones and noise.

    python3 scripts/crew/make-sounds.py /path/to/downloads
"""

import subprocess
import sys
from pathlib import Path

import numpy as np

RATE = 22050
OUT = Path(__file__).resolve().parents[2] / 'assets/crew/sounds'

# friend id -> (downloaded file, start seconds, length seconds)
RECORDINGS = {
    'lumi': ('Fennec_Singing.ogg', 4.4, 1.3),
    'luna': ('Wolf_howls.ogg', 0.0, 2.2),
    'nova': ("Whiskers'_purr_edit.ogg", 2.3, 1.6),
    'barnaby': ('Bear_growl.ogg', 0.2, 0.9),
    'merlin': ('Bald_Eagle_Yellowstone_National_Park.ogg', 0.0, 1.6),
    'rory': ('Lion_raring-sound1TamilNadu178.ogg', 0.4, 1.3),
    'hazel': ('Barred_Owl,_Yellowstone_National_Park.oga', 1.8, 1.2),
    'pip': ('Little_Penguin_(Eudyptula_minor).ogg', 0.6, 1.3),
    'opal': ('Wiehern.ogg', 0.0, 1.7),
}


def t(seconds):
    return np.arange(int(RATE * seconds)) / RATE


def env(n, attack=0.01, release=0.08):
    e = np.ones(n)
    a, r = int(RATE * attack), int(RATE * release)
    e[:a] = np.linspace(0, 1, a)
    e[n - r :] *= np.linspace(1, 0, r)
    return e


def chirp(f0, f1, seconds, shape=1.0):
    x = t(seconds)
    f = f0 + (f1 - f0) * (x / seconds) ** shape
    return np.sin(2 * np.pi * np.cumsum(f) / RATE)


def silence(seconds):
    return np.zeros(int(RATE * seconds))


def noise(seconds, seed=1):
    return np.random.default_rng(seed).standard_normal(int(RATE * seconds))


def lowpass(x, cutoff):
    # One-pole low-pass, run twice for a softer edge.
    a = np.exp(-2 * np.pi * cutoff / RATE)
    for _ in range(2):
        y = np.empty_like(x)
        acc = 0.0
        for i, v in enumerate(x):
            acc = (1 - a) * v + a * acc
            y[i] = acc
        x = y
    return x


def squeak(f0, f1, seconds):
    s = chirp(f0, f1, seconds) * env(int(RATE * seconds), 0.005, seconds / 2)
    return s + 0.3 * chirp(f0 * 2, f1 * 2, seconds) * env(int(RATE * seconds), 0.005, seconds / 2)


def bell(freq, seconds, decay=4.0):
    x = t(seconds)
    tone = np.sin(2 * np.pi * freq * x) + 0.4 * np.sin(2 * np.pi * freq * 2.76 * x)
    return tone * np.exp(-decay * x) * env(len(x), 0.003, 0.05)


def bubble(freq, seconds=0.12):
    return chirp(freq, freq * 1.8, seconds, 2) * np.exp(-18 * t(seconds))


def puff(seconds, cutoff, seed=1):
    n = noise(seconds, seed)
    return lowpass(n, cutoff) * np.hanning(len(n))


def mix(*parts):
    return np.concatenate(parts)


DRAWN = {
    # Mice, red pandas and otters squeak and chirp.
    'cheddar': lambda: mix(squeak(2600, 3400, 0.09), silence(0.07), squeak(2800, 3800, 0.12)),
    'maple': lambda: mix(squeak(1800, 2600, 0.18), silence(0.05), squeak(2000, 2900, 0.14)),
    'homer': lambda: mix(*[mix(squeak(1500 + 150 * i, 2200 + 150 * i, 0.07), silence(0.04)) for i in range(4)]),
    'rascal': lambda: mix(*[mix(squeak(1200, 1500, 0.05), silence(0.03)) for i in range(6)]),
    # A bunny bounce: two soft boings.
    'dream': lambda: mix(chirp(220, 520, 0.22, 0.6) * env(int(RATE * 0.22), 0.005, 0.1), silence(0.06), chirp(260, 600, 0.2, 0.6) * env(int(RATE * 0.2), 0.005, 0.1)),
    # Wings fluttering: quick soft whooshes.
    'moonmoths': lambda: mix(*[puff(0.06, 1800, i) for i in range(10)]) * 0.9,
    # Bubbles for the water friends with no free recording.
    'braille': lambda: mix(bubble(500), silence(0.05), bubble(650), silence(0.08), bubble(560)),
    'mimi': lambda: mix(bubble(300, 0.18), silence(0.12), bubble(380, 0.15)),
    'hypa': lambda: mix(*[mix(silence(0.01), noise(0.004, i) * 0.6) for i in range(12)], silence(0.05), chirp(3000, 5200, 0.25, 0.5) * env(int(RATE * 0.25), 0.01, 0.1), chirp(5200, 3600, 0.2) * env(int(RATE * 0.2), 0.01, 0.1)),
    'nori': lambda: mix(chirp(900, 1500, 0.35, 0.5) * env(int(RATE * 0.35), 0.03, 0.15), silence(0.05), bubble(420)),
    # A happy little panda munch, a snuffly hedgehog, a sleepy koala.
    'mochi': lambda: mix(*[mix(puff(0.05, 3000, i) * 0.8, silence(0.07)) for i in range(4)]),
    'bramble': lambda: mix(*[mix(puff(0.09, 900 + 100 * i, i), silence(0.06)) for i in range(4)]),
    'gumdrop': lambda: puff(1.0, 400, 3) * 1.4,
    # A giraffe's soft hum, a dinosaur's friendly stomps, a dragon's puff of smoke.
    'stretch': lambda: (np.sin(2 * np.pi * 120 * t(0.9)) + 0.5 * np.sin(2 * np.pi * 240 * t(0.9))) * env(int(RATE * 0.9), 0.1, 0.3) * 0.6,
    'tiny': lambda: mix(lowpass(noise(0.18, 4), 150) * np.exp(-12 * t(0.18)) * 4, silence(0.15), lowpass(noise(0.18, 5), 150) * np.exp(-12 * t(0.18)) * 4),
    'fizz': lambda: mix(puff(0.5, 1200, 6), bell(1568, 0.5, 6) * 0.3),
    # A firefly's twinkle.
    'lulu': lambda: mix(bell(2093, 0.18, 10), bell(2637, 0.18, 10), bell(3136, 0.5, 6)),
}


def clip(src, start, length):
    raw = subprocess.run(
        ['ffmpeg', '-v', 'error', '-ss', str(start), '-t', str(length), '-i', str(src),
         '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-'],
        capture_output=True, check=True,
    ).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(float)
    return x * env(len(x), 0.03, min(0.35, length / 3))


def write(name, x):
    # Soft: every sound peaks at the same quiet level.
    x = x / (np.max(np.abs(x)) or 1) * 0.5
    pcm = (x * 32767).astype(np.int16).tobytes()
    subprocess.run(
        ['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-',
         '-af', 'loudnorm=I=-24:TP=-6', '-ar', str(RATE), '-b:a', '64k', str(OUT / f'{name}.mp3')],
        input=pcm, check=True,
    )


def main():
    downloads = Path(sys.argv[1])
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (file, start, length) in RECORDINGS.items():
        write(name, clip(downloads / file, start, length))
    for name, draw in DRAWN.items():
        write(name, draw())


if __name__ == '__main__':
    main()
