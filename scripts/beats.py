"""Writes the beats that play on Lullumi's own screens, before a story opens.

Two playful ones that take turns by Day, over a deep, soft bass, and a slow,
floating one for Night. The melodies, chords and every sound are Lullumi's own,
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


def whistle(freq, seconds):
    """A soft, breathy lead with a little wobble."""
    t = clock(seconds + 0.25)
    wobble = 0.006 * np.minimum(1, t / 0.5) * np.sin(2 * np.pi * 5 * t)
    phase = 2 * np.pi * np.cumsum(freq * (1 + wobble)) / RATE
    env = np.minimum(1, t / 0.06) * np.minimum(1, np.maximum(0, (seconds + 0.25 - t) / 0.25))
    return (np.sin(phase) + 0.12 * np.sin(2 * phase)) * env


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


def bendy(freq, seconds=0.8):
    """A toy-piano note that slides up into place."""
    t = clock(seconds)
    phase = 2 * np.pi * np.cumsum(freq * (1 - 0.11 * np.exp(-t / 0.035))) / RATE
    shimmer = 0.9 * np.exp(-t / 0.06) * np.sin(3 * phase)
    return np.sin(phase + shimmer) * np.minimum(1, t / 0.004) * np.exp(-t / 0.28) * fade_out(t)


def sliding_bass(start, end, seconds):
    """A round hip-hop bass that swoops from one note to another."""
    t = clock(seconds)
    swoop = 1 / (1 + np.exp(-(t / seconds - 0.45) * 16))
    phase = 2 * np.pi * np.cumsum(start * (end / start) ** swoop) / RATE
    return np.tanh(2.2 * np.sin(phase)) * np.minimum(1, t / 0.006) * np.exp(-t / (seconds * 1.2)) * fade_out(t, 0.06)


def knock(freq, decay=0.03):
    """A hollow wooden knock; low and longer, it is a hand drum."""
    t = clock(decay * 7)
    phase = 2 * np.pi * np.cumsum(freq * (1 + 0.35 * np.exp(-t / 0.012))) / RATE
    return (np.sin(phase) + 0.25 * np.sin(2.7 * phase)) * np.minimum(1, t / 0.002) * np.exp(-t / decay) * fade_out(t, 0.01)


def clap(seed):
    """A small crowd's clap: three quick ones and a soft tail."""
    t = clock(0.25)
    env = sum(np.where(t >= d, np.exp(-(t - d) / 0.007), 0) for d in (0, 0.011, 0.022))
    env = env + np.where(t >= 0.03, 0.8 * np.exp(-(t - 0.03) / 0.05), 0)
    return noise(0.25, seed, 900, 3600) * env * fade_out(t)


def ba(freq, seconds=0.2):
    """A tiny cartoon voice going "ba": a buzzy tone shaped by a mouth opening to "ah"."""
    t = clock(seconds)
    phase = 2 * np.pi * np.cumsum(freq * (1 + 0.06 * np.exp(-t / 0.03))) / RATE
    mouth = 500 + 550 * np.minimum(1, t / 0.05)
    out = np.zeros(len(t))
    for m in range(1, int(5000 / freq) + 1):
        loud = 1 / (1 + ((m * freq - mouth) / 220) ** 2) + 0.35 / (1 + ((m * freq - 1500) / 300) ** 2)
        out += np.sin(m * phase) * loud / m**0.3
    return out * np.minimum(1, t / 0.012) * np.exp(-t / (seconds * 0.7)) * fade_out(t, 0.04)


def pop(freq):
    """A bubble popping."""
    t = clock(0.09)
    phase = 2 * np.pi * np.cumsum(freq * (1 + 9 * t)) / RATE
    return np.sin(phase) * np.minimum(1, t / 0.004) * np.exp(-t / 0.025)


class Mix:
    """A looping stereo track, counted in eighth notes, with one shared echoey room."""

    def __init__(self, bpm, bars, swing=0.0):
        self.step = 60 / bpm / 2
        self.swing = swing
        self.size = int(bars * 8 * self.step * RATE)
        self.dry = np.zeros((2, self.size))
        self.wet = np.zeros((2, self.size))

    def add(self, sound, at, level, pan=0.0, room=0.0):
        """Places a sound `at` eighth notes in; pan runs from -1 (left) to 1 (right)."""
        # Swing holds back every other eighth note, which gives a beat its hop.
        at += self.swing * (1 - abs(at % 2 - 1))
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


def bouncy_beat():
    """Sunny and bouncy: 40 bars at 126 beats a minute, with the snap on beat three."""
    mix = Mix(126, 40)
    # Two bars each.
    chords = [('F3', 'A3', 'C4', 'E4'), ('D3', 'F3', 'A3', 'C4'), ('A#2', 'D3', 'F3', 'A3'), ('C3', 'E3', 'G3', 'A3')]
    roots = ['F1', 'D1', 'A#1', 'C1']
    hook = [
        'A4 . C5 F5 . C5 . D5  . C5 . A4 C5 . . .',
        'A4 . D5 F5 . D5 . E5  . D5 . A4 C5 . . .',
        'A#4 . D5 F5 . D5 . G5  . F5 . D5 F5 . . .',
        'G4 . C5 E5 . C5 . D5  E5 . G5 . E5 . D5 .',
    ]
    answer = [('C5', 0, 3), ('A5', 3, 3), ('G5', 6, 5), ('F5', 16, 3), ('E5', 19, 3), ('A4', 22, 6),
              ('D5', 32, 3), ('F5', 35, 3), ('A5', 38, 5), ('G5', 48, 3), ('E5', 51, 3), ('C5', 54, 7)]
    # Each section is eight bars: which parts play in it.
    sections = [{'hook'}, {'hook', 'beat'}, {'beat', 'answer', 'hook'}, {'hook', 'beat', 'sparkle'}, {'answer', 'light'}]
    for s, parts in enumerate(sections):
        for c in range(4):
            at = s * 64 + c * 16
            mix.add(pad([note(n) for n in chords[c]], 16 * mix.step, 0.5), at, 0.10, room=0.5)
            if 'hook' in parts:
                quiet = 0.17 if 'answer' in parts else 0.3
                play_line(mix, hook[c], at, bell, level=quiet, room=0.4)
            if 'sparkle' in parts:
                for i, n in ((2, 3), (6, 1), (10, 2), (14, 3)):
                    mix.add(bell(note(chords[c][n]) * 4, 0.9, 0.2), at + i, 0.07, pan=0.6 * (-1) ** n, room=0.8)
            if 'light' in parts and c < 3:
                for i in (4, 12):
                    mix.add(snap(i), at + i, 0.16, pan=0.1, room=0.4)
            if 'beat' in parts:
                root = note(roots[c])
                for i, long in ((0, 5), (6, 2), (8, 4), (13, 3)):
                    mix.add(bass(root * 2 if i == 13 else root, long * mix.step), at + i, 0.34)
                for i in (0, 6, 8, 11):
                    mix.add(thump(), at + i, 0.42)
                for i in (4, 12):
                    mix.add(snap(i), at + i, 0.26, pan=0.1, room=0.35)
                for i in range(16):
                    mix.add(tick(i), at + i, 0.17 if i % 2 else 0.1, pan=-0.25)
                # A little tumbling roll into the next bars.
                for i in range(6):
                    mix.add(tick(40 + i), at + 14 + i / 3, 0.06 + 0.018 * i, pan=-0.4 + 0.15 * i)
                mix.add(pop(420), at + 7, 0.14, pan=0.5, room=0.4)
                mix.add(pop(560), at + 15, 0.14, pan=-0.5, room=0.4)
        if 'answer' in parts:
            for name, i, long in answer:
                mix.add(whistle(note(name), long * mix.step), s * 64 + i, 0.12, room=0.6)
    return mix.finish(2.0, 3)


def hopping_beat():
    """A cute, hopping hip-hop beat: 40 bars at 140 beats a minute, felt at half that."""
    mix = Mix(140, 40, swing=0.2)
    # Two bars each.
    chords = [('A3', 'C4', 'E4'), ('B3', 'D4', 'G4'), ('G3', 'B3', 'D4'), ('A3', 'C4', 'G4')]
    roots = ['F1', 'G1', 'E1', 'A1']
    # One rhythm all through, so it is easy to hum; the gaps leave room for an answer.
    hook = [
        'A4 . C5 . A5 . . G5  . E5 . C5 . . . .',
        'B4 . D5 . G5 . . E5  . D5 . B4 . . . .',
        'G4 . B4 . G5 . . E5  . D5 . B4 . . . .',
        'C5 . E5 . A5 . . G5  . E5 . G5 . A5 . .',
    ]
    voices = [('E5', 'G5'), ('D5', 'G5'), ('D5', 'E5'), ('C5', 'E5')]
    # Each section is eight bars: which parts play in it.
    sections = [
        {'hook', 'claps'},
        {'hook', 'claps', 'beat', 'hats'},
        {'hook', 'claps', 'beat', 'hats', 'voices', 'drums'},
        {'voices', 'claps', 'drums', 'bubbles'},
        {'hook', 'claps', 'beat', 'hats', 'voices', 'drums', 'bubbles'},
    ]
    for s, section in enumerate(sections):
        for c in range(4):
            at = s * 64 + c * 16
            parts = section
            if s in (0, 3) and c >= 2:
                parts = parts | {'beat'}  # The bass drops in halfway through.
            if s == 4 and c == 3:
                parts = parts - {'beat', 'hats', 'drums'}  # A breath before it goes round.
            root = note(roots[c])

            # Short, bouncy toy-organ chords between the beats.
            for i in (2, 6, 10, 14):
                stab = pad([note(n) for n in chords[c]], 0.09, 0.03)
                mix.add(stab, at + i, 0.13, pan=-0.3, room=0.3)

            if 'hook' in parts:
                for i, name in enumerate(hook[c].split()):
                    if name != '.':
                        voice = bendy if i in (4, 7) else bell
                        mix.add(voice(note(name)), at + i, 0.27, pan=0.25 * (-1) ** i, room=0.3)
            if 'voices' in parts:
                for i, name in zip((12, 14), voices[c]):
                    mix.add(ba(note(name)), at + i, 0.1, pan=0.4 if i == 12 else -0.4, room=0.4)
                if 'hook' not in parts:
                    for i, name in zip((0, 3, 6), (voices[c][1], voices[c][0], voices[c][1])):
                        mix.add(ba(note(name)), at + i, 0.12, room=0.4)

            if 'claps' in parts:
                for i in (4, 12):
                    mix.add(clap(i), at + i, 0.34, room=0.3)
                    mix.add(snap(i), at + i, 0.3, pan=0.2, room=0.3)
                for i in range(16):
                    mix.add(tick(i, 0.028), at + i, (0.17, 0.09, 0.24, 0.09)[i % 4], pan=0.45)
            if 'beat' in parts:
                for i, long in ((0, 3), (3, 2.5), (6, 3), (10, 3)):
                    mix.add(bass(root, long * mix.step, 2.2), at + i, 0.29)
                for i in (0, 3, 6, 10):
                    mix.add(thump(), at + i, 0.5)
                # The bass swoops up an octave, then lands on the next chord.
                mix.add(sliding_bass(root, root * 2, 3 * mix.step), at + 13, 0.27)
            if 'hats' in parts:
                for i in range(16):
                    mix.add(tick(60 + i, 0.012), at + i, 0.3 if i % 2 == 0 else 0.19, pan=-0.35)
                # A quick, rising patter: a different one each time round.
                start, count = ((7, 3), (14, 6), (9, 3), (14, 8))[c]
                for i in range(count):
                    mix.add(tick(80 + i, 0.012), at + start + i * 2 / count, 0.13 + 0.02 * i, pan=-0.35 + 0.1 * i)
            if 'drums' in parts:
                for i, freq in ((1, 780), (5, 980), (8, 780), (9, 980), (15, 1170)):
                    mix.add(knock(freq), at + i, 0.2, pan=0.55, room=0.25)
                for i, freq in ((2, 210), (7, 260), (11, 210), (14, 310), (15, 260)):
                    mix.add(knock(freq, 0.07), at + i, 0.27, pan=-0.5, room=0.2)
            if 'bubbles' in parts:
                for i, freq in ((5, 420), (8.5, 560), (9, 700)):
                    mix.add(pop(freq), at + i, 0.22, pan=0.3, room=0.4)
    return mix.finish(1.2, 3)


def day_beat():
    """Both of Vanessa's day beats, taking turns in one long loop: the bouncy one, then the hopping one.

    One file, because iPhone browsers may not let a page start a second tune by itself.
    """
    fade = np.linspace(1, 0, int(1.5 * RATE))
    turns = []
    for beat in (bouncy_beat, hopping_beat):
        track = level(beat())
        track[:, -len(fade):] *= fade
        turns.append(track)
    return np.concatenate(turns, axis=1)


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
    return level(mix.finish(4.0, 3))


def level(track):
    """Rounds off the tallest peaks a little, so the whole tune sits at one easy level."""
    return np.tanh(track / np.percentile(np.abs(track), 99.7) * 0.8)


def write(name, tune, peak):
    track = tune()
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
