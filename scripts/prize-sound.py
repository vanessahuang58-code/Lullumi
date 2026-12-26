"""Writes the heavenly "ahh" that plays when a child opens a mystery prize.

A small choir made here from plain tones and a little breath: each singer's
harmonics are shaped by the resonances of an open "ah", and every one sings
slightly apart in pitch and time. No samples or recordings, so it is Lullumi's own.

Run `python3 scripts/prize-sound.py` (numpy and ffmpeg needed). It writes
assets/sounds/prize.mp3; `--choices <folder>` writes every version there instead.
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

RATE = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sounds', 'prize.mp3')

# How an open "ah" rings: centre and width in Hz, and strength, for women's voices.
AH = ((820, 90, 1.0), (1200, 110, 0.5), (2850, 170, 0.1), (3900, 220, 0.045))

# Each version: the notes in Hz with how loud each is, seconds held, and how much sparkle.
C4, E4, G4, C5, D5, E5, G5, C6 = 261.63, 329.63, 392.0, 523.25, 587.33, 659.26, 783.99, 1046.5
VERSIONS = {
    'soft-choir': (((C4, 0.6), (G4, 0.8), (C5, 1.0), (E5, 0.9), (G5, 0.5)), 2.3, 0.0),
    'choir-with-sparkle': (((C4, 0.6), (G4, 0.8), (C5, 1.0), (E5, 0.9), (G5, 0.5)), 2.3, 0.09),
    'little-angels': (((G4, 0.6), (C5, 1.0), (E5, 1.0), (G5, 0.8), (C6, 0.25)), 1.8, 0.05),
}


def ring(freq):
    """How strongly an "ah" lets a frequency through."""
    return sum(gain / (1 + ((freq - centre) / width) ** 2) for centre, width, gain in AH) + 0.004


def singer(freq, seconds, rng):
    """One voice: swells in, warms into a gentle vibrato and lets go slowly."""
    t = np.arange(int((seconds + 1.2) * RATE)) / RATE
    late = rng.uniform(0, 0.07)
    swell = np.clip((t - late) / 0.45, 0, 1)
    swell = np.sin(swell * np.pi / 2) ** 2
    release = np.clip((seconds + 0.9 - t) / 1.1, 0, 1) ** 1.6
    vibrato = 0.005 * np.clip((t - 0.5) / 0.8, 0, 1) * np.sin(
        2 * np.pi * rng.uniform(4.6, 5.6) * t + rng.uniform(0, 6)
    )
    scoop = -0.012 * np.exp(-np.maximum(t - late, 0) / 0.09)
    drift = 0.0012 * np.sin(2 * np.pi * rng.uniform(0.3, 0.9) * t + rng.uniform(0, 6))
    pitch = freq * (1 + rng.normal(0, 0.0028) + vibrato + scoop + drift)
    phase = 2 * np.pi * np.cumsum(pitch) / RATE
    voice = np.zeros_like(t)
    for n in range(1, int(6500 / freq) + 1):
        # A soft voice loses its high harmonics quickly, and the ring follows the vibrato.
        voice += ring(pitch * n) * n**-0.9 * np.sin(n * phase + rng.uniform(0, 6))
    return voice * swell * release


def breath(length, rng):
    """Air under the choir, coloured by the same "ah"."""
    spectrum = np.fft.rfft(rng.normal(0, 1, length))
    return np.fft.irfft(spectrum * ring(np.fft.rfftfreq(length, 1 / RATE)), length)


def sparkle(length, rng):
    """A few high, tiny bells that rise as the box opens."""
    out = np.zeros(length)
    for i, freq in enumerate((1046.5, 1318.5, 1568.0, 2093.0, 2637.0)):
        t = np.arange(int(1.4 * RATE)) / RATE
        bell = np.sin(2 * np.pi * freq * t) * np.exp(-t / 0.35) * np.minimum(1, t / 0.006)
        start = int((0.12 + 0.11 * i) * RATE)
        out[start : start + len(bell)] += bell[: length - start]
    return out


def hall(dry, rng):
    """The echo of a large, soft room."""
    t = np.arange(int(2.0 * RATE)) / RATE
    tail = rng.normal(0, 1, len(t)) * np.exp(-t / 0.42) * np.minimum(1, t / 0.02)
    size = len(dry) + len(tail)
    freq = np.fft.rfftfreq(size, 1 / RATE)
    dark = 1 / (1 + (freq / 2600) ** 2)
    wet = np.fft.irfft(np.fft.rfft(dry, size) * np.fft.rfft(tail, size) * dark, size)
    out = np.zeros(size)
    out[: len(dry)] = dry
    return out + wet * 0.55 * np.sqrt(np.mean(dry**2) / np.mean(wet**2))


def make(notes, seconds, bells):
    sides = []
    for side in range(2):
        rng = np.random.default_rng(12 + side)
        choir = sum(
            gain * singer(freq, seconds, rng) / ring(freq) ** 0.5
            for freq, gain in notes
            for _ in range(4)
        )
        choir /= np.sqrt(np.mean(choir**2))
        shape = np.convolve(np.abs(choir), np.ones(2000) / 2000, 'same')
        air = breath(len(choir), rng)
        choir += 0.05 * shape * air / np.sqrt(np.mean(air**2))
        choir += bells * 6 * sparkle(len(choir), rng)
        sides.append(hall(choir, rng))
    sound = np.stack(sides, axis=1)
    fade = np.linspace(1, 0, int(0.8 * RATE)) ** 2
    sound = sound[: int((seconds + 2.2) * RATE)]
    sound[-len(fade) :] *= fade[:, None]
    # As loud as the friends' tap sounds, so it never startles.
    return sound / np.abs(sound).max() * 0.24


def write(sound, path):
    with tempfile.NamedTemporaryFile(suffix='.wav') as raw:
        with wave.open(raw.name, 'wb') as file:
            file.setparams((2, 2, RATE, 0, 'NONE', ''))
            file.writeframes((sound * 32767).astype('<i2').tobytes())
        subprocess.run(
            ['ffmpeg', '-y', '-loglevel', 'error', '-i', raw.name, '-b:a', '96k', path], check=True
        )


if __name__ == '__main__':
    if sys.argv[1:2] == ['--choices']:
        for name, version in VERSIONS.items():
            write(make(*version), os.path.join(sys.argv[2], f'{name}.mp3'))
    else:
        write(make(*VERSIONS['choir-with-sparkle']), OUT)
