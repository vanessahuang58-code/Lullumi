"""Writes Lullumi's background music: two short, original, looping tunes.

Both are made from plain sine tones here, so they are Lullumi's own and free
to use. Run `python3 scripts/music.py [name ...]`; it writes WAV files to a temp folder
and MP3s to assets/music/ (ffmpeg needed).
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

RATE = 22050


def note(name):
    """Frequency of a note like 'C4' or 'G#3'."""
    steps = {'C': -9, 'D': -7, 'E': -5, 'F': -4, 'G': -2, 'A': 0, 'B': 2}
    pitch, octave = name[:-1], int(name[-1])
    semis = steps[pitch[0]] + (1 if '#' in pitch else 0) + (octave - 4) * 12
    return 440.0 * 2 ** (semis / 12)


def tone(freq, seconds, decay, partials=((1, 1.0),), attack=0.01):
    t = np.arange(int(seconds * RATE)) / RATE
    wave_ = sum(a * np.sin(2 * np.pi * freq * m * t) for m, a in partials)
    env = np.exp(-t / decay) * np.minimum(1, t / attack)
    return wave_ * env


def place(track, sound, at):
    start = int(at * RATE)
    end = min(len(track), start + len(sound))
    track[start:end] += sound[: end - start]
    # A note still ringing at the loop's end wraps to its start, so the loop is seamless.
    rest = sound[end - start:]
    if len(rest):
        track[: len(rest)] += rest


def echo(track, delay, gain, times):
    out = track.copy()
    for i in range(1, times + 1):
        out += np.roll(track, int(delay * i * RATE)) * gain ** i
    return out


def render(path, track, peak):
    track = track / np.max(np.abs(track)) * peak
    data = (track * 32767).astype(np.int16)
    with wave.open(path, 'wb') as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(RATE)
        f.writeframes(data.tobytes())


def lullaby():
    """A slow music box over soft low notes: 64 beats at 56 beats a minute."""
    beat = 60 / 56
    length = 64 * beat
    track = np.zeros(int(length * RATE))
    bell = ((1, 1.0), (2.0, 0.25), (3.0, 0.08))
    melody = [
        ('E5', 2), ('G5', 1), ('E5', 1), ('D5', 2), ('C5', 2),
        ('D5', 1), ('E5', 1), ('G5', 2), ('E5', 4),
        ('A5', 2), ('G5', 1), ('E5', 1), ('D5', 2), ('E5', 2),
        ('C5', 2), ('D5', 2), ('C5', 4),
        ('G4', 2), ('C5', 1), ('D5', 1), ('E5', 2), ('G5', 2),
        ('A5', 1), ('G5', 1), ('E5', 2), ('D5', 4),
        ('E5', 2), ('D5', 1), ('C5', 1), ('A4', 2), ('C5', 2),
        ('D5', 2), ('E5', 1), ('D5', 1), ('C5', 4),
    ]
    at = 0.0
    for name, beats in melody:
        place(track, tone(note(name), beats * beat + 2.5, 1.2, bell) * 0.5, at)
        at += beats * beat
    chords = [('C3', 'G3'), ('A2', 'E3'), ('F2', 'C3'), ('G2', 'D3')]
    for bar in range(16):
        low, fifth = chords[bar % 4]
        for n in (low, fifth):
            place(track, tone(note(n), 4 * beat + 2, 2.5, ((1, 1.0), (2, 0.15)), attack=0.4) * 0.35, bar * 4 * beat)
    return echo(track, 0.37, 0.35, 3)


def playful():
    """A bouncy plucked tune with a walking bass: 64 beats at 112 beats a minute."""
    beat = 60 / 112
    length = 64 * beat
    track = np.zeros(int(length * RATE))
    pluck = ((1, 1.0), (2, 0.5), (3, 0.2), (4, 0.1))
    phrase = [
        ('C5', 1), ('E5', 1), ('G5', 1), ('E5', 1), ('A5', 1), ('G5', 1), ('E5', 2),
        ('F5', 1), ('A5', 1), ('G5', 1), ('E5', 1), ('D5', 2), ('G4', 2),
        ('C5', 1), ('E5', 1), ('G5', 1), ('C6', 1), ('B5', 1), ('G5', 1), ('A5', 2),
        ('G5', 1), ('E5', 1), ('D5', 1), ('E5', 1), ('C5', 4),
    ]
    at = 0.0
    for _ in range(2):
        for name, beats in phrase:
            place(track, tone(note(name), beats * beat + 0.6, 0.22, pluck) * 0.45, at)
            at += beats * beat
    bass = ['C3', 'G2', 'A2', 'E2', 'F2', 'C3', 'G2', 'G2']
    for bar in range(16):
        root = bass[bar % len(bass)]
        for b in (0, 2):
            place(track, tone(note(root), beat * 1.6, 0.35, ((1, 1.0), (2, 0.3))) * 0.5, (bar * 4 + b) * beat)
        # A soft tick on the off-beats, like a little shaker.
        for b in (1, 3):
            noise = np.random.default_rng(bar * 4 + b).standard_normal(int(0.05 * RATE))
            place(track, noise * np.exp(-np.arange(len(noise)) / (0.01 * RATE)) * 0.06, (bar * 4 + b) * beat)
    return echo(track, 0.18, 0.2, 2)


def drift():
    """The calmest night sound, for the end of the night: soft waves of hush
    under long, slow chords and a rare far-off chime. 64 seconds, looping."""
    length = 64.0
    n = int(length * RATE)
    t = np.arange(n) / RATE
    # Soft noise, shaped like rain on a window: a little each of the low notes,
    # far less of the high ones. Made over the whole loop at once, so it joins.
    spectrum = np.fft.rfft(np.random.default_rng(7).standard_normal(n))
    freqs = np.fft.rfftfreq(n, 1 / RATE)
    spectrum *= 1 / np.maximum(freqs, 40) ** 1.2
    spectrum[freqs > 2500] *= np.exp(-(freqs[freqs > 2500] - 2500) / 800)
    hush = np.fft.irfft(spectrum, n)
    hush /= np.max(np.abs(hush))
    # It swells and settles like slow breathing: eight breaths a loop.
    hush *= 0.55 + 0.45 * np.sin(2 * np.pi * 8 * t / length) ** 2
    track = hush * 0.35
    pad = ((1, 1.0), (2, 0.12))
    chords = [('F3', 'A3', 'C4'), ('D3', 'F3', 'A3'), ('A#2', 'D3', 'F3'), ('C3', 'E3', 'G3')]
    for bar in range(8):
        for name in chords[bar % 4]:
            seconds = 12.0
            sound = tone(note(name), seconds, 6.0, pad, attack=3.0)
            # Fades out as gently as it came in.
            sound *= np.minimum(1, (seconds - np.arange(len(sound)) / RATE) / 4)
            place(track, sound * 0.16, bar * 8.0)
    chime = ((1, 1.0), (2.76, 0.2))
    for at, name in ((5.0, 'C6'), (29.0, 'A5'), (45.0, 'F5')):
        place(track, tone(note(name), 6.0, 2.0, chime) * 0.05, at)
    return echo(track, 0.6, 0.3, 3)


# How loud the peaks are. The narrator's recordings average about -20 LUFS and
# these come out near -41, so they stay well under the voice. It has to be in
# the files, because iPhones ignore a volume set by a web page.
PEAKS = {'night-lullaby': 0.044, 'day-tune': 0.056, 'night-drift': 0.036}


TUNES = {'night-lullaby': lullaby, 'day-tune': playful, 'night-drift': drift}


def main(names):
    """Writes the tunes named, or all of them."""
    out = os.path.join(os.path.dirname(__file__), '..', 'assets', 'music')
    os.makedirs(out, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for name in names or TUNES:
            track = TUNES[name]()
            wav = os.path.join(tmp, name + '.wav')
            render(wav, track, PEAKS[name])
            subprocess.run(
                ['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ac', '1', '-b:a', '64k',
                 os.path.join(out, name + '.mp3')],
                check=True,
            )


if __name__ == '__main__':
    main(sys.argv[1:])
