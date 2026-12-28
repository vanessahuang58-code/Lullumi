"""Makes most friends' tap sounds in assets/crew/sounds/: tiny, happy creature voices.

Nothing is recorded or sampled. Each voice is a stack of harmonics, shaped by vowel peaks
that move while the pitch slides. Needs numpy and ffmpeg.

    python3 scripts/crew/make-voices.py
"""

import subprocess
from pathlib import Path

import numpy as np

RATE = 44100
OUT = Path(__file__).resolve().parents[2] / 'assets/crew/sounds'

# The three loudest mouth resonances of each vowel, in Hz, for a very small mouth.
VOWELS = {
    'ee': (420, 3300, 4100),
    'oo': (430, 1150, 3300),
    'ah': (1050, 1750, 3700),
    'oh': (620, 1200, 3500),
    'm': (330, 1100, 2900),
    'eh': (750, 2500, 3700),
}
PEAKS = ((1, 330), (0.45, 420), (0.2, 500))  # strength and width of each resonance
POP = ((0, 0.2), (0.35, 1), (1, 0))


def silence(seconds):
    return np.zeros(int(RATE * seconds))


def hiss(n, width=9, seed=1):
    """Soft air. A wider window makes it duller."""
    noise = np.random.default_rng(seed).standard_normal(n)
    return np.convolve(noise, np.hanning(width) / width**0.5, 'same')


def say(seconds, pitch, vowels, loud, vibrato=0, depth=1, breath=0.015):
    """One voiced note. pitch, vowels and loud are (time 0..1, value) points, joined
    smoothly. A depth under 1 lowers the tune and makes the mouth a little bigger."""
    n = int(RATE * seconds)
    u = np.linspace(0, 1, n)

    def curve(points):
        k = int(RATE * 0.022)
        window = np.hanning(k)
        line = np.interp(u, *zip(*points))
        return np.convolve(np.pad(line, k, mode='edge'), window / window.sum(), 'same')[k:-k]

    base = depth * np.exp(curve([(at, np.log(hz)) for at, hz in pitch]))
    base = base * (1 + vibrato * np.sin(2 * np.pi * 7 * u * seconds))
    centers = [curve([(at, VOWELS[v][i] * depth**0.35) for at, v in vowels]) for i in range(3)]
    phase = 2 * np.pi * np.cumsum(base) / RATE
    voice = np.zeros(n)
    for h in range(1, 17):
        f = h * base
        gain = 0.05 / h + sum(
            strength * np.exp(-0.5 * ((f - center) / width) ** 2)
            for center, (strength, width) in zip(centers, PEAKS)
        )
        voice += np.sin(h * phase) * gain * h**-0.7 * (f < 9000)
    level = curve(loud)
    fade_in, fade_out = int(RATE * 0.006), int(RATE * 0.03)
    level[:fade_in] *= np.linspace(0, 1, fade_in)
    level[-fade_out:] *= np.linspace(1, 0, fade_out)
    return (voice + breath * hiss(n)) * level


def purr(x, until, rate=27, depth=0.6):
    """Flutters the start of a sound, easing off by `until` seconds."""
    at = np.arange(len(x)) / RATE
    amount = depth * np.clip((until - at) / 0.08, 0, 1)
    return x * (1 - amount * (0.5 + 0.5 * np.cos(2 * np.pi * rate * at)))


def notes(*parts, rest):
    """Notes in a row, with a short rest between them."""
    return np.concatenate([x for part in parts for x in (part, silence(rest))][:-1])


def ooo(pitch):
    note = say(
        0.15,
        [(0, pitch * 0.9), (0.6, pitch * 1.05), (1, pitch)],
        [(0, 'oo'), (1, 'oo')],
        POP,
        breath=0.06,
    )
    return purr(note, 0.15, rate=34, depth=0.45)


def hee(pitch):
    return say(
        0.12,
        [(0, pitch), (0.35, pitch * 1.12), (1, pitch * 0.86)],
        [(0, 'eh'), (0.4, 'ee'), (1, 'ee')],
        [(0, 0.2), (0.3, 1), (1, 0)],
        breath=0.04,
    )


def chip(pitch):
    return say(
        0.055,
        [(0, pitch * 0.85), (0.5, pitch * 1.1), (1, pitch)],
        [(0, 'eh'), (1, 'eh')],
        POP,
        breath=0.05,
    )


def puff(seconds):
    n = int(RATE * seconds)
    return 0.3 * hiss(n, width=14) * np.hanning(n)


VOICES = {
    # "Brr-ip!"
    'lumi': lambda: purr(
        say(
            0.42,
            [(0, 560), (0.45, 640), (0.8, 1250), (1, 1400)],
            [(0, 'oh'), (0.45, 'oh'), (0.75, 'ee'), (1, 'ee')],
            [(0, 0.3), (0.2, 0.8), (0.75, 1), (1, 0)],
        ),
        0.24,
    ),
    # A tiny "awoo!"
    'luna': lambda: say(
        0.66,
        [(0, 430), (0.3, 800), (0.7, 840), (1, 640)],
        [(0, 'ah'), (0.25, 'oo'), (1, 'oo')],
        [(0, 0.3), (0.25, 1), (0.65, 0.8), (1, 0)],
        vibrato=0.012,
    ),
    # "Boo-ip!"
    'dream': lambda: notes(
        say(0.17, [(0, 460), (0.6, 880), (1, 640)], [(0, 'm'), (0.4, 'oo'), (1, 'oo')], POP),
        say(0.19, [(0, 680), (0.6, 1180), (1, 1240)], [(0, 'oo'), (0.5, 'ee'), (1, 'ee')], POP),
        rest=0.015,
    ),
    # A little, lower "mew".
    'nova': lambda: say(
        0.38,
        [(0, 760), (0.4, 1080), (1, 820)],
        [(0, 'm'), (0.2, 'ee'), (0.55, 'eh'), (1, 'oo')],
        [(0, 0.2), (0.3, 1), (0.6, 0.8), (1, 0)],
        depth=0.66,
    ),
    # Three little "ooo"s, one for each moth.
    'moonmoths': lambda: notes(ooo(720), ooo(860), ooo(1080), rest=0.02),
    # "Grr-uff!"
    'barnaby': lambda: purr(
        say(
            0.46,
            [(0, 250), (0.5, 290), (0.8, 470), (1, 430)],
            [(0, 'oh'), (0.5, 'oh'), (0.8, 'ah'), (1, 'oh')],
            [(0, 0.3), (0.2, 0.8), (0.75, 1), (1, 0)],
        ),
        0.26,
        rate=24,
        depth=0.7,
    ),
    # "Mip mip!"
    'bramble': lambda: notes(
        say(
            0.15,
            [(0, 640), (0.5, 820), (1, 760)],
            [(0, 'm'), (0.25, 'm'), (0.45, 'ee'), (1, 'ee')],
            [(0, 0.35), (0.3, 0.5), (0.5, 1), (1, 0)],
        ),
        say(
            0.2,
            [(0, 800), (0.5, 1080), (1, 980)],
            [(0, 'm'), (0.2, 'm'), (0.4, 'ee'), (1, 'ee')],
            [(0, 0.35), (0.25, 0.5), (0.45, 1), (1, 0)],
        ),
        rest=0.05,
    ),
    # A giggle: "hee hee hee!"
    'opal': lambda: notes(hee(780), hee(900), hee(1010), rest=0.035),
    # "Rrr-ow!"
    'rory': lambda: purr(
        say(
            0.52,
            [(0, 330), (0.4, 400), (0.7, 640), (1, 480)],
            [(0, 'oh'), (0.4, 'oh'), (0.68, 'ah'), (1, 'oh')],
            [(0, 0.3), (0.2, 0.8), (0.68, 1), (1, 0)],
            breath=0.03,
        ),
        0.27,
        rate=25,
        depth=0.7,
    ),
    # A little yawn.
    'gumdrop': lambda: say(
        0.75,
        [(0, 430), (0.4, 690), (0.75, 560), (1, 380)],
        [(0, 'm'), (0.15, 'oo'), (0.45, 'ah'), (1, 'oo')],
        [(0, 0.2), (0.4, 1), (0.75, 0.6), (1, 0)],
        breath=0.04,
    ),
    # "Wenk wenk!"
    'pip': lambda: notes(
        say(0.14, [(0, 560), (0.45, 740), (1, 600)], [(0, 'oo'), (0.4, 'eh'), (1, 'm')], POP),
        say(0.17, [(0, 640), (0.5, 900), (1, 820)], [(0, 'oo'), (0.4, 'eh'), (1, 'ee')], POP),
        rest=0.035,
    ),
    # A rumble, then a puff of smoke.
    'fizz': lambda: np.concatenate(
        [
            purr(
                say(
                    0.34,
                    [(0, 400), (0.5, 470), (1, 860)],
                    [(0, 'oh'), (0.5, 'oh'), (1, 'ah')],
                    [(0, 0.3), (0.3, 0.9), (0.85, 1), (1, 0)],
                ),
                0.22,
            ),
            puff(0.2),
        ]
    ),
    # "Hm-hmm?"
    'stretch': lambda: notes(
        say(0.17, [(0, 300), (0.5, 340), (1, 310)], [(0, 'm'), (1, 'm')], POP),
        say(
            0.32,
            [(0, 320), (0.5, 370), (1, 560)],
            [(0, 'm'), (0.6, 'oo'), (1, 'oo')],
            [(0, 0.3), (0.2, 1), (0.7, 0.9), (1, 0)],
        ),
        rest=0.04,
    ),
    # "Ch-ch-chip!"
    'rascal': lambda: notes(
        chip(720),
        chip(760),
        chip(820),
        say(0.15, [(0, 820), (0.7, 1300), (1, 1350)], [(0, 'eh'), (0.5, 'ee'), (1, 'ee')], POP),
        rest=0.025,
    ),
}

# Played faster (higher and shorter) or slower (deeper and longer).
SPEED = {'opal': 1.22, 'bramble': 1.22, 'pip': 1.22, 'fizz': 1.22, 'gumdrop': 0.8}


def loudness(x):
    """The loudest tenth of a second, weighted the way an ear hears it (A-weighting)."""
    f2 = np.fft.rfftfreq(len(x), 1 / RATE) ** 2
    weight = (
        1.2589 * 12194**2 * f2**2
        / ((f2 + 20.6**2) * np.sqrt((f2 + 107.7**2) * (f2 + 737.9**2)) * (f2 + 12194**2))
    )
    heard = np.fft.irfft(np.fft.rfft(x) * weight, len(x))
    k = int(RATE * 0.1)
    return np.sqrt(np.convolve(heard**2, np.ones(k) / k, 'same').max())


def write(name, x):
    x = np.concatenate([silence(0.02), x, silence(0.05)])
    speed = SPEED.get(name, 1)
    x = np.interp(np.arange(0, len(x) - 1, speed), np.arange(len(x)), x)
    # Soft, and every voice made here equally loud.
    x *= 10 ** (-22.5 / 20) / loudness(x)
    x *= min(1, 0.5 / np.abs(x).max())
    subprocess.run(
        ['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-',
         '-af', 'lowpass=7000', '-b:a', '96k', str(OUT / f'{name}.mp3')],
        input=x.astype('f4').tobytes(), check=True,
    )


if __name__ == '__main__':
    for name, voice in VOICES.items():
        write(name, voice())
