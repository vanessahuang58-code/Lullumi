"""Writes the "ta-da!" and applause that play when a child finishes their character.

Two warm chords, a sprinkle of bells, then a small, happy crowd clapping. Every
sound is Lullumi's own, made here from plain tones and noise (no recordings).

Run `python3 scripts/tada.py` (numpy and ffmpeg needed). It writes
assets/sounds/tada.mp3.
"""
import os
import subprocess

import numpy as np

from beats import RATE, bell, clock, fade_out
from music import note

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sounds', 'tada.mp3')
SECONDS = 5.2
rng = np.random.default_rng(7)


def horn(freq, seconds):
    """A soft, round brass note: it opens up as it swells, with no hard buzz."""
    t = clock(seconds)
    swell = np.minimum(1, t / 0.035)
    wobble = 0.004 * np.minimum(1, t / 0.6) * np.sin(2 * np.pi * 5.2 * t)
    phase = 2 * np.pi * np.cumsum(freq * (1 + wobble)) / RATE
    bright = 0.35 + 0.65 * swell * np.exp(-t / 0.9)
    tone = sum(np.sin(k * phase) * bright ** (k - 1) / k**1.35 for k in range(1, 8))
    return tone * swell * np.exp(-t / (seconds * 0.7)) * fade_out(t, 0.09)


def clap():
    """One pair of small hands: a short puff of noise around a tone of its own."""
    t = clock(0.05)
    middle = rng.uniform(900, 2300)
    spectrum = np.fft.rfft(rng.standard_normal(len(t)))
    freqs = np.fft.rfftfreq(len(t), 1 / RATE)
    spectrum *= np.exp(-(((freqs - middle) / (middle * 0.45)) ** 2))
    puff = np.fft.irfft(spectrum, len(t)) * np.minimum(1, t / 0.001) * np.exp(-t / 0.009)
    return puff / np.abs(puff).max()


def put(mix, sound, at, volume, side=0.0):
    i = int(at * RATE)
    sound = sound[: len(mix) - i]
    mix[i : i + len(sound), 0] += sound * volume * (1 - side)
    mix[i : i + len(sound), 1] += sound * volume * (1 + side)


def applause(mix):
    """Thirty people, each clapping at their own pace, who start and stop one by one."""
    for _ in range(30):
        pace, side = rng.uniform(0.17, 0.27), rng.uniform(-0.7, 0.7)
        loud = rng.uniform(0.05, 0.12)
        at, end = rng.uniform(0.75, 1.5), rng.uniform(3.3, 4.8)
        while at < end:
            fading = min(1, (SECONDS - 0.2 - at) / 1.8)
            put(mix, clap(), at, loud * fading * rng.uniform(0.6, 1), side)
            at += pace * rng.uniform(0.9, 1.1)


def main():
    mix = np.zeros((int(SECONDS * RATE), 2))
    for name in ('G3', 'D4', 'G4', 'B4'):
        put(mix, horn(note(name), 0.17), 0.02, 0.17)
    for name in ('C3', 'G3', 'E4', 'G4', 'C5'):
        put(mix, horn(note(name), 1.7), 0.24, 0.17)
    for i, name in enumerate(('C5', 'E5', 'G5', 'C6', 'E6', 'G6')):
        put(mix, bell(note(name), 1.4), 0.42 + i * 0.075, 0.09, (-1) ** i * 0.4)
    applause(mix)
    mix = np.tanh(mix * 1.1)
    pcm = (mix / np.abs(mix).max() * 0.3 * 32767).astype('<i2')
    subprocess.run(
        ['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(RATE), '-ac', '2', '-i', '-']
        + ['-b:a', '96k', OUT],
        input=pcm.tobytes(),
        check=True,
    )


if __name__ == '__main__':
    main()
