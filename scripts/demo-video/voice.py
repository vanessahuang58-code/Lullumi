"""Records the demo video's words in Lullumi's storyteller, with scripts/narration/record.py.

Usage: python3 scripts/demo-video/voice.py <work dir>
Writes <work dir>/voice/<scene>-<line>.wav and <work dir>/voice.json with each line's length.
Every line is played to the speech recognizer, and one it hears differently is printed.
record.py says what to install.
"""
import json, sys
from pathlib import Path

import soundfile as sf

here = Path(__file__).parent
sys.path.append(str(here.parent / 'narration'))
from record import SR, hear, same, speak

# The pace Vanessa picked for every book on 2026-12-26.
SPEED = 0.84

work = Path(sys.argv[1])
(work / 'voice').mkdir(parents=True, exist_ok=True)
lengths = {}
for scene in json.loads((here / 'scenes.json').read_text()):
    lengths[scene['scene']] = []
    for at, line in enumerate(scene['lines']):
        sound = speak(line, SPEED)
        sf.write(work / 'voice' / f"{scene['scene']}-{at}.wav", sound, SR)
        lengths[scene['scene']].append(round(len(sound) / SR, 2))
        heard = hear(sound)
        if not same(heard, line):
            print(f"{line}\n  heard as: {' '.join(word for word, _ in heard)}")
(work / 'voice.json').write_text(json.dumps(lengths, indent=1))
print(round(sum(map(sum, lengths.values())), 1), 'seconds of voice')
