"""Writes the two tiny stardust sounds of a tap: a rising twinkle, and a soft bubble
pop for where a child makes their character.

Made here from plain tones and a little air, no samples or recordings, so they are
Lullumi's own. Run `python3 scripts/tap-sounds.py` (numpy and ffmpeg needed). It writes
assets/sounds/tap-twinkle.mp3 and tap-pop.mp3.
"""
import os
import subprocess

import numpy as np

RATE = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sounds')


def silence(seconds):
    return np.zeros(int(seconds * RATE))


def add(sound, at, piece, loud=1.0):
    start = int(at * RATE)
    end = min(len(sound), start + len(piece))
    sound[start:end] += loud * piece[: end - start]


def bell(freq, fade):
    """A tiny glass bell: a clear note with two faint partials that die first."""
    t = np.arange(int(fade * 6 * RATE)) / RATE
    tone = np.sin(2 * np.pi * freq * t) * np.exp(-t / fade)
    tone += 0.22 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t / (fade * 0.5))
    tone += 0.08 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t / (fade * 0.25))
    return tone * np.clip(t / 0.003, 0, 1)


def bubble(low, high, seconds, wobble=0.0):
    """A bubble: its note slides up fast, and `wobble` makes it jiggle on the way."""
    t = np.arange(int(seconds * RATE)) / RATE
    rise = low + (high - low) * (t / seconds) ** 1.6
    pitch = rise * (1 + wobble * np.sin(2 * np.pi * 27 * t))
    body = np.sin(2 * np.pi * np.cumsum(pitch) / RATE)
    shape = np.clip(t / 0.004, 0, 1) * np.exp(-t / (seconds * 0.42))
    return body * shape * np.clip((seconds - t) / 0.012, 0, 1)


def dust(seconds, rng, centre=6500, width=2200):
    """A breath of soft high air, like sand made of light."""
    n = int(seconds * RATE)
    freqs = np.fft.rfftfreq(n, 1 / RATE)
    air = np.fft.irfft(np.fft.rfft(rng.normal(size=n)) * np.exp(-(((freqs - centre) / width) ** 2)), n)
    t = np.arange(n) / n
    return air / np.abs(air).max() * np.sin(np.pi * t**0.6) ** 2


# From one dreamy chord (C major seventh). Not a five-note scale: on bells that sounds
# like music from one part of the world.
G6, B6, C7, E7, G7, B7 = 1568, 1975.5, 2093, 2637, 3136, 3951.1


def notes(sound, start, freqs, gap, fade, loud):
    for i, freq in enumerate(freqs):
        add(sound, start + i * gap, bell(freq, fade), loud * (1 - 0.08 * i))


def twinkle(rng):
    s = silence(0.75)
    notes(s, 0, (G6, B6, E7, B7), 0.045, 0.085, 0.5)
    add(s, 0.03, dust(0.35, rng), 0.05)
    return s


def pop():
    s = silence(0.55)
    add(s, 0, bubble(330, 900, 0.11, 0.06), 0.9)
    notes(s, 0.075, (C7, G7), 0.045, 0.06, 0.2)
    return s


def write(sound, path):
    fade = int(0.03 * RATE)
    sound[-fade:] *= np.linspace(1, 0, fade)
    # The same strength for both.
    parts = np.lib.stride_tricks.sliding_window_view(sound, int(0.1 * RATE))[:: RATE // 100]
    sound = sound * min(0.12 / np.sqrt((parts**2).mean(axis=1)).max(), 0.8 / np.abs(sound).max())
    subprocess.run(
        ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f64le', '-ar', str(RATE), '-ac', '1',
         '-i', '-', '-b:a', '96k', path],
        input=sound.tobytes(), check=True,
    )


write(twinkle(np.random.default_rng(7)), os.path.join(OUT, 'tap-twinkle.mp3'))
write(pop(), os.path.join(OUT, 'tap-pop.mp3'))
