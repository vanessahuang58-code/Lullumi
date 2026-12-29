"""Writes the "ka-ching" that plays when a child spends stars in the Lumi shop.

An old shop till, made here from plain tones and a little noise: the "ka" of its
key and drawer, then its bell, with a few tiny chimes for the stars that land. No
samples or recordings, so it is Lullumi's own.

Run `python3 scripts/kaching-sound.py` (numpy and ffmpeg needed). It writes
assets/sounds/kaching.mp3.
"""
import os
import subprocess

import numpy as np

RATE = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sounds', 'kaching.mp3')
rng = np.random.default_rng(5)


def seconds(length):
    return np.arange(int(length * RATE)) / RATE


def clack(low, high, fade):
    """A short wooden and metal knock: noise between two frequencies."""
    t = seconds(0.12)
    spectrum = np.fft.rfft(rng.normal(0, 1, len(t)))
    freq = np.fft.rfftfreq(len(t), 1 / RATE)
    noise = np.fft.irfft(spectrum * np.exp(-(((freq - (low + high) / 2) / (high - low)) ** 2) * 4), len(t))
    return noise / np.abs(noise).max() * np.exp(-t / fade) * np.minimum(1, t / 0.001)


def bell(freq, fade):
    """A small brass bell: its overtones are not whole multiples, and die first."""
    t = seconds(1.3)
    parts = ((1, 1, 1), (1.003, 0.6, 1), (2.76, 0.4, 0.5), (5.4, 0.14, 0.25))
    ring = sum(
        gain * np.sin(2 * np.pi * freq * ratio * t) * np.exp(-t / (fade * last))
        for ratio, gain, last in parts
    )
    return ring * np.minimum(1, t / 0.002)


def make():
    out = np.zeros(int(1.6 * RATE))

    def add(sound, at, gain):
        start = int(at * RATE)
        end = min(len(out), start + len(sound))
        out[start:end] += gain * sound[: end - start]

    add(clack(500, 1500, 0.012), 0, 0.7)  # "ka": the key goes down, the drawer slides out
    add(clack(1500, 4200, 0.02), 0.055, 0.5)
    add(bell(2093, 0.3), 0.13, 0.55)  # "ching"
    add(bell(2637, 0.34), 0.165, 0.45)
    for i, freq in enumerate((1568, 1760, 2093, 2349, 2637, 3136)):
        add(bell(freq, 0.09), 0.45 + 0.1 * i, 0.12)
    fade = np.linspace(1, 0, int(0.35 * RATE)) ** 2
    out[-len(fade) :] *= fade
    # As loud as the present's "ahh", so it never startles.
    return out / np.abs(out).max() * 0.26


if __name__ == '__main__':
    subprocess.run(
        ['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(RATE), '-ac', '1']
        + ['-i', '-', '-b:a', '96k', OUT],
        input=(make() * 32767).astype('<i2').tobytes(),
        check=True,
    )
