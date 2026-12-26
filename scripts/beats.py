"""Writes the two beats that play on Lullumi's own screens, before a story opens.

A bouncy one for Day, with an electric piano over deep, soft bass, and a slow
one for Night, with floating bells. The melodies, chords and every sound are Lullumi's own,
made here from plain tones and noise (no samples or recordings), so keep new
tunes original too: a feel can be borrowed, a melody can't.

Run `python3 scripts/beats.py` (numpy and ffmpeg needed). It writes
assets/music/day-beat.mp3 and night-beat.mp3. Everything wraps around the end,
and each tune thins out in its last bars, so the loop has no hard seam.
"""
import os
import subprocess
import tempfile
import wave
from concurrent.futures import ProcessPoolExecutor

import numpy as np

from music import note

RATE = 44100
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'music')


def clock(seconds):
    return np.arange(int(seconds * RATE)) / RATE


def bell(freq, seconds=1.6, decay=0.45, bright=1.0):
    """A thumb-piano pluck: a round tone with a quick glassy shimmer on top."""
    t = clock(seconds)
    shimmer = bright * 1.1 * np.exp(-t / 0.09) * np.sin(2 * np.pi * freq * 4 * t)
    body = np.sin(2 * np.pi * freq * t + shimmer) * np.exp(-t / decay)
    octave = 0.18 * bright * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t / (decay * 0.5))
    return (body + octave) * np.minimum(1, t / 0.004) * fade_out(t)


def keys(freq, seconds=1.1, decay=0.5):
    """A warm electric piano: round and soft, with a small chime as the key lands."""
    t = clock(seconds)
    body = np.sin(2 * np.pi * freq * t + 1.3 * np.exp(-t / 0.25) * np.sin(2 * np.pi * freq * t))
    chime = 0.1 * np.exp(-t / 0.03) * np.sin(2 * np.pi * freq * 7 * t)
    tremble = 1 + 0.12 * np.sin(2 * np.pi * 5.5 * t)
    return (body * tremble * np.exp(-t / decay) + chime) * np.minimum(1, t / 0.006) * fade_out(t)


def drop(freq, seconds=0.5):
    """A smooth synth note that dives away, like a slide at the playground."""
    t = clock(seconds)
    phase = 2 * np.pi * np.cumsum(freq * 2 ** (-2 * np.maximum(0, t - 0.12) / (seconds - 0.12))) / RATE
    return (np.sin(phase) + 0.2 * np.sin(2 * phase)) * np.minimum(1, t / 0.015) * np.minimum(1, (t[-1] - t) / 0.3)


def lead(freq, seconds):
    """A mellow, steady synth, for answering the tune."""
    t = clock(seconds + 0.15)
    env = np.minimum(1, t / 0.03) * np.minimum(1, np.maximum(0, (seconds + 0.15 - t) / 0.15))
    return sum(np.sin(2 * np.pi * freq * m * t) / m**1.9 for m in (1, 2, 3, 5)) * env


def bass(freq, seconds, drive=1.6):
    """A deep round bass. The drive adds the overtones small speakers can play."""
    t = clock(seconds)
    slide = freq * (1 + 0.7 * np.exp(-t / 0.025))
    phase = 2 * np.pi * np.cumsum(slide) / RATE
    env = np.minimum(1, t / 0.006) * np.exp(-t / (seconds * 0.6)) * fade_out(t, 0.06)
    return np.tanh(drive * np.sin(phase)) * env


def pad(freqs, seconds, attack):
    """A warm cloud of slightly out-of-tune tones."""
    t = clock(seconds + attack)
    env = np.minimum(1, t / attack) * np.minimum(1, np.maximum(0, (seconds + attack - t) / attack))
    sound = sum(
        np.sin(2 * np.pi * f * d * t + f) / m**1.7
        for f in freqs
        for m, d in ((1, 0.997), (1, 1.003), (2, 2.004), (3, 2.995))
    )
    return sound * env / len(freqs)


def fade_out(t, seconds=0.05):
    return np.minimum(1, (t[-1] - t) / seconds)


def noise(seconds, seed, low, high):
    """Noise between two pitches, softly edged."""
    n = int(seconds * RATE)
    spectrum = np.fft.rfft(np.random.default_rng(seed).standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / RATE)
    band = 1 / (1 + (low / np.maximum(f, 1)) ** 4) / (1 + (f / high) ** 4)
    out = np.fft.irfft(spectrum * band, n)
    return out / np.max(np.abs(out))


def snap(seed):
    """A finger snap."""
    t = clock(0.22)
    return noise(0.22, seed, 1100, 4200) * np.minimum(1, t / 0.002) * np.exp(-t / 0.035)


def tick(seed, decay=0.018):
    """A tiny soft shaker."""
    t = clock(0.12)
    return noise(0.12, seed, 5500, 10500) * np.minimum(1, t / 0.003) * np.exp(-t / decay)


def thump():
    """A soft, heartbeat-like drum."""
    t = clock(0.3)
    phase = 2 * np.pi * np.cumsum(52 + 75 * np.exp(-t / 0.03)) / RATE
    return np.sin(phase) * np.minimum(1, t / 0.004) * np.exp(-t / 0.1)


def pop(freq):
    """A bubble popping."""
    t = clock(0.09)
    phase = 2 * np.pi * np.cumsum(freq * (1 + 9 * t)) / RATE
    return np.sin(phase) * np.minimum(1, t / 0.004) * np.exp(-t / 0.025)


class Mix:
    """A looping stereo track, counted in eighth notes, with one shared echoey room."""

    def __init__(self, bpm, bars):
        self.step = 60 / bpm / 2
        self.size = int(bars * 8 * self.step * RATE)
        self.dry = np.zeros((2, self.size))
        self.wet = np.zeros((2, self.size))

    def add(self, sound, at, level, pan=0.0, room=0.0):
        """Places a sound `at` eighth notes in; pan runs from -1 (left) to 1 (right)."""
        where = (int(at * self.step * RATE) + np.arange(len(sound))) % self.size
        for side, gain in enumerate((np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4))):
            # No sound is longer than the loop, so no place in `where` repeats.
            self.dry[side][where] += sound * gain * level
            self.wet[side][where] += sound * gain * level * room

    def finish(self, seconds, bounce):
        """Adds bouncing echoes and the room, both wrapping around the loop."""
        delay = int(bounce * self.step * RATE)
        echoes = self.wet.copy()
        for i in range(1, 5):
            # Each echo hops to the other side.
            echoes += np.roll(self.wet[:: -1 if i % 2 else 1], delay * i, axis=1) * 0.42**i
        t = np.arange(self.size) / RATE
        out = self.dry.copy()
        for side in range(2):
            tail = np.random.default_rng(side).standard_normal(self.size) * np.exp(-t / (seconds / 5))
            room = np.fft.rfft(tail)
            f = np.fft.rfftfreq(self.size, 1 / RATE)
            room *= 1 / (1 + (f / 3800) ** 2) / (1 + (180 / np.maximum(f, 1)) ** 4)
            room /= np.sqrt(np.sum(np.abs(np.fft.irfft(room, self.size)) ** 2))
            wet = np.fft.rfft(echoes[side])
            out[side] += np.fft.irfft(wet * room, self.size) * 0.55 + (echoes[side] - self.wet[side])
        return out


def play_line(mix, line, start, voice, **how):
    """Plays a line written as one word per eighth note; '.' rests."""
    for i, name in enumerate(line.split()):
        if name != '.':
            mix.add(voice(note(name)), start + i, pan=0.35 * (-1) ** i, **how)


def day_beat():
    """Sunny and bouncy: 48 bars at 126 beats a minute, with the snap on beat three."""
    mix = Mix(126, 48)
    # Two bars each.
    chords = [('F3', 'A3', 'C4', 'E4'), ('D3', 'F3', 'A3', 'C4'), ('A#2', 'D3', 'F3', 'A3'), ('C3', 'E3', 'G3', 'A#3')]
    roots = ['F1', 'D1', 'A#1', 'C1']
    # The tune, and three ways to play with it. A note marked '>' dives away.
    # The tunes step through the whole scale, with half steps and bluesy in-between
    # notes, for a hip-hop and R&B sound: Vanessa heard five-note tunes on plucked
    # bells as folk music from another place.
    tune = [
        'A4 . C5 E5 . F5 . E5  . C5 . A4 G4 . . .',
        'F4 . A4 C5 . E5 . D5  . C5 . G#4 A4 . . .',
        'D5 . F5 A5 . G5 . F5  . D5 . C5 A#4 . . .',
        'E5 . G5 A#5 . G5 . E5  F5 . E5 . C5 . A#4 .',
    ]
    walking = [
        'A4 . C5 E5 . F5 . >E5  . . C5 B4 A#4 . A4 .',
        'D5 . F5 E5 . D5 . >C5  . . A4 G#4 G4 . F4 .',
        'A#4 . D5 F5 . A5 . >G5  . . F5 E5 D#5 . D5 .',
        'E5 . G5 A#5 . A5 . >G5  . . E5 . D5 . C5 .',
    ]
    skipping = [
        'C5 E5 F5 . C5 E5 F5 .  G5 . F5 . E5 . . .',
        'A4 C5 E5 . A4 C5 D5 .  F5 . E5 . D5 . . .',
        'A#4 D5 F5 . A#4 D5 A5 .  G5 . F5 . D5 . . .',
        'C5 E5 G5 . A#4 E5 G5 .  A5 . G5 . >E5 . . .',
    ]
    sleepy = [
        'E5 . . . C5 . . .  A4 . . G4 . . . .',
        'F5 . . . E5 . . .  C5 . . A4 . . . .',
        'D5 . . . F5 . . .  A5 . . G5 . . . .',
        'G5 . . . >E5 . . .  A#4 . . . . . . .',
    ]
    answer = [('E5', 0, 3), ('F5', 3, 3), ('G5', 6, 5), ('F5', 16, 3), ('E5', 19, 3), ('D5', 22, 6),
              ('D5', 32, 3), ('F5', 35, 3), ('A5', 38, 5), ('A#5', 48, 3), ('G5', 51, 3), ('E5', 54, 5)]
    # Each section is eight bars: its melody, and which parts play in it.
    sections = [
        (tune, set()),
        (tune, {'beat'}),
        (walking, {'beat', 'sparkle'}),
        (skipping, {'beat', 'answer'}),
        (sleepy, {'light'}),
        (walking, {'beat', 'answer', 'sparkle'}),
    ]
    for s, (melody, parts) in enumerate(sections):
        for c in range(4):
            at = s * 64 + c * 16
            # Before the beat comes back in, everything holds its breath and notes tumble down.
            last = c == 3 and s in (0, 2, 4, 5)
            mix.add(pad([note(n) for n in chords[c]], (12 if last else 16) * mix.step, 0.5), at, 0.10, room=0.5)
            for i, name in enumerate(melody[c].split()):
                if name == '.' or (last and i >= 12):
                    continue
                voice = drop if name[0] == '>' else keys
                level = 0.2 if 'answer' in parts else 0.3
                mix.add(voice(note(name.lstrip('>'))), at + i, level, pan=0.35 * (-1) ** i, room=0.4)
            if last:
                for i, name in enumerate(('A#5', 'G5', 'E5', 'C5', 'B4', 'A#4')):
                    mix.add(keys(note(name), 0.9, 0.25), at + 12 + i / 2, 0.24, pan=0.7 - 0.28 * i, room=0.5)
                mix.add(drop(note('G5')), at + 15, 0.16, room=0.5)
            if 'sparkle' in parts:
                for i, n in ((2, 3), (6, 1), (10, 2)):
                    mix.add(bell(note(chords[c][n]) * 4, 0.9, 0.2), at + i, 0.07, pan=0.6 * (-1) ** n, room=0.8)
            if 'light' in parts:
                for i in (4,) if last else (4, 12):
                    mix.add(snap(i), at + i, 0.2, pan=0.1, room=0.4)
            if 'beat' in parts:
                root = note(roots[c])
                end = 12 if last else 16
                # Every other pair of bars the bass and drum trip along a little differently.
                line = ((0, 5), (6, 2), (8, 4), (13, 3)) if c % 2 == 0 else ((0, 3), (3, 3), (6, 2), (10, 2), (13, 1), (14, 2))
                for i, long in line:
                    if i < end:
                        mix.add(bass(root * 2 if i >= 13 else root, min(long, end - i) * mix.step), at + i, 0.34)
                for i in (0, 6, 8, 11) if c % 2 == 0 else (0, 3, 6, 10):
                    mix.add(thump(), at + i, 0.42)
                for i in range(4, end, 8):
                    mix.add(snap(i), at + i, 0.28, pan=0.1, room=0.35)
                for i in range(end):
                    mix.add(tick(i), at + i, 0.17 if i % 2 else 0.1, pan=-0.25)
                if not last:
                    # A little tumbling roll into the next bars.
                    for i in range(6):
                        mix.add(tick(40 + i), at + 14 + i / 3, 0.06 + 0.018 * i, pan=-0.4 + 0.15 * i)
                    mix.add(pop(560), at + 15, 0.14, pan=-0.5, room=0.4)
                mix.add(pop(420), at + 7, 0.14, pan=0.5, room=0.4)
        if 'answer' in parts:
            for name, i, long in answer:
                mix.add(lead(note(name), long * mix.step), s * 64 + i, 0.12, room=0.6)
    return mix.finish(2.0, 3)


def night_beat():
    """The same kind of beat, half asleep: 32 bars at 76 beats a minute, floating in a big room."""
    mix = Mix(76, 32)
    chords = [('F#3', 'A#3', 'C#4', 'F4'), ('C#3', 'F3', 'G#3', 'C4'), ('D#3', 'F#3', 'A#3', 'C#4'), ('G#2', 'D#3', 'F#3', 'C4')]
    roots = ['F#1', 'C#2', 'D#1', 'G#1']
    hook = [
        'C#5 . . A#4 . F5 . .  D#5 . . C#5 . . . .',
        'G#4 . . C5 . F5 . .  D#5 . . C5 . . . .',
        'A#4 . . C#5 . F#5 . .  F5 . . C#5 . . . .',
        'C5 . . D#5 . G#4 . .  A#4 . . C5 . . . .',
    ]
    sections = [{'hook'}, {'hook', 'beat'}, {'beat', 'high', 'hook'}, {'hook'}]
    soft = lambda freq: bell(freq, 3.2, 0.95, 0.35)
    for s, parts in enumerate(sections):
        for c in range(4):
            at = s * 64 + c * 16
            mix.add(pad([note(n) for n in chords[c]], 16 * mix.step, 1.6), at, 0.17, room=0.6)
            if 'hook' in parts:
                play_line(mix, hook[c], at, soft, level=0.24, room=0.55)
            if 'high' in parts:
                for i, n in ((2, 2), (7, 3), (13, 1)):
                    mix.add(bell(note(chords[c][n]) * 4, 2.4, 0.6, 0.2), at + i, 0.045, pan=0.7 * (-1) ** n, room=1.0)
            if 'beat' in parts:
                root = note(roots[c])
                for i, long in ((0, 7), (8, 6)):
                    mix.add(bass(root, long * mix.step, 1.1), at + i, 0.27)
                # Two close beats, like a resting heart.
                for i in (0, 1, 8, 9):
                    mix.add(thump(), at + i, 0.26 if i % 8 == 0 else 0.15)
                for i in (4, 12):
                    mix.add(tick(i, 0.045), at + i, 0.08, pan=0.15, room=0.6)
                for i in (2, 6, 10, 14):
                    mix.add(tick(20 + i), at + i, 0.02, pan=-0.3, room=0.3)
    return mix.finish(4.0, 3)


def write(name, tune, peak):
    track = tune()
    # Rounds off the tallest peaks a little, so the whole tune sits at one easy level.
    track = np.tanh(track / np.percentile(np.abs(track), 99.7) * 0.8)
    track *= peak / np.max(np.abs(track))
    with tempfile.TemporaryDirectory() as tmp:
        path = os.path.join(tmp, 'tune.wav')
        with wave.open(path, 'wb') as f:
            f.setnchannels(2)
            f.setsampwidth(2)
            f.setframerate(RATE)
            f.writeframes((track.T * 32767).astype('<i2').tobytes())
        subprocess.run(
            ['ffmpeg', '-y', '-loglevel', 'error', '-i', path, '-b:a', '96k', os.path.join(OUT, name + '.mp3')],
            check=True,
        )


# How loud the peaks are: quiet enough for a background. It has to be in the
# files, because iPhone browsers ignore a volume set by a web page.
PEAKS = {'day-beat': 0.2, 'night-beat': 0.11}


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    with ProcessPoolExecutor() as pool:
        for job in (pool.submit(write, 'day-beat', day_beat, PEAKS['day-beat']), pool.submit(write, 'night-beat', night_beat, PEAKS['night-beat'])):
            job.result()
