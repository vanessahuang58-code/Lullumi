"""Records the demo video's words in Lullumi's storyteller: plain Heart, a little slow.

Usage: python3 scripts/demo-video/voice.py <work dir>
Writes <work dir>/voice/<scene>-<line>.wav and <work dir>/voice.json with each line's length.

NARRATION_MODELS (default /tmp/voicetest) is the folder scripts/narration/record.py uses. Every
line is played to the speech recognizer, and one it hears differently is printed.
Python: kokoro-onnx, sherpa-onnx, soundfile.
"""
import json, os, re, sys
from pathlib import Path

import numpy as np
import sherpa_onnx
import soundfile as sf
from kokoro_onnx import Kokoro

MODELS = os.environ.get('NARRATION_MODELS', '/tmp/voicetest')
# The pace Vanessa picked for every book on 2026-12-26.
SPEED = 0.84
RATE = 24000

work = Path(sys.argv[1])
(work / 'voice').mkdir(parents=True, exist_ok=True)
scenes = json.loads((Path(__file__).parent / 'scenes.json').read_text())
kokoro = Kokoro(f'{MODELS}/kokoro.onnx', f'{MODELS}/voices.bin')
pk = f'{MODELS}/pk'
ear = sherpa_onnx.OfflineRecognizer.from_transducer(
    encoder=f'{pk}/encoder.int8.onnx', decoder=f'{pk}/decoder.int8.onnx',
    joiner=f'{pk}/joiner.int8.onnx', tokens=f'{pk}/tokens.txt', model_type='nemo_transducer')


def hear(sound):
    stream = ear.create_stream()
    quiet = np.zeros(RATE // 4, np.float32)
    stream.accept_waveform(RATE, np.concatenate([quiet, sound, quiet]).astype(np.float32))
    ear.decode_stream(stream)
    return stream.result.text.strip()


plain = lambda text: re.sub('[^a-z ]', '', text.lower())
lengths = {}
for scene in scenes:
    lengths[scene['scene']] = []
    for at, line in enumerate(scene['lines']):
        sound, _ = kokoro.create(line, voice='af_heart', speed=SPEED, trim=True)
        voiced = sound[np.abs(sound) > 1e-4]
        sound = np.clip(sound * 0.1 / np.sqrt(np.mean(voiced**2)), -0.97, 0.97)
        sf.write(work / 'voice' / f"{scene['scene']}-{at}.wav", sound, RATE)
        lengths[scene['scene']].append(round(len(sound) / RATE, 2))
        heard = hear(sound)
        if plain(heard) != plain(line):
            print(f'{line}\n  heard as: {heard}')
(work / 'voice.json').write_text(json.dumps(lengths, indent=1))
print(lengths, round(sum(map(sum, lengths.values())), 1), 'seconds of voice')
