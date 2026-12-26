"""Records the poem versions of books, and adds them to the recordings already made.

Usage: python3 scripts/narration/poems.py [day|night ...]
Needs what record.py needs, and `yarn install`. Clips that exist are kept, so after
writing a new poem in src/stories/poems/ just run it again.

Verse is said a whole sentence at a time, with a short rest after it: record.py's
pause at every comma and lift on every exclamation would break the rhythm. The
questions and answer lines of the same books are recorded the way stories are.
"""
import json, os, re, subprocess, sys

import numpy as np

from record import NAME, VOICES, clip_id, level, piece_audio, pieces, pitched, sil, split, write_mp3

OUT = 'public/narration'

# Prints {poems, asks}: every poem page, and every question and answer line of those books.
READ = r"""
const fs = require('fs'), ts = require('typescript');
const load = (file) => {
  const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: 'CommonJS' } }).outputText;
  const module = { exports: {} };
  new Function('module', 'exports', 'require', js)(module, module.exports, () => ({}));
  return module.exports.default;
};
const ids = fs.readdirSync('src/stories/poems').filter((f) => /^[a-z0-9-]+\.ts$/.test(f) && f !== 'index.ts');
const folders = ['src/stories/starter', 'src/stories/starter/friends', 'src/stories/fables'];
const story = (f) => load(folders.map((d) => `${d}/${f}`).find((p) => fs.existsSync(p)));
console.log(JSON.stringify({
  poems: ids.flatMap((f) => load(`src/stories/poems/${f}`)),
  asks: ids.flatMap((f) => (story(f).choices ?? []).flatMap((c) => [c.ask, ...c.options.map((o) => o.line)])),
}));
"""


def sentences(texts):
    return sorted({s for text in texts for s in split(re.sub(r'\s+', ' ', text))})


def verse_audio(text, voice, end):
    v = VOICES[voice]
    said = re.sub('[“”]', '', text).strip()
    return np.concatenate([pitched(said, v['style'], v['speed'] * 1.04), sil(0.42 if end else 0.02)])


def plan():
    """The manifest with the new sentences in it, and the clips they need by id."""
    words = json.loads(subprocess.run(['node', '-e', READ], capture_output=True, text=True, check=True).stdout)
    manifest = json.load(open(f'{OUT}/manifest.json'))
    clips = {}
    for texts, say, mark in ((words['poems'], verse_audio, '|verse'), (words['asks'], piece_audio, '')):
        for sentence in sentences(texts):
            if sentence in manifest['sentences']:
                continue
            ids, parts = [], pieces(sentence)
            for i, part in enumerate(parts):
                if part.startswith(NAME):
                    ids.append(part)
                    continue
                end = i == len(parts) - 1
                cid = clip_id(part + ('|end' if end else '') + mark)
                clips[cid] = (say, part, end)
                ids.append(cid)
            manifest['sentences'][sentence] = ids
    manifest['sentences'] = dict(sorted(manifest['sentences'].items()))
    return manifest, clips


def record(clips, voice):
    """Records the clips that don't exist yet."""
    for cid, (say, text, end) in clips.items():
        file = f'{OUT}/{voice}/{cid}.mp3'
        if not os.path.exists(file):
            write_mp3(level(say(text, voice, end), VOICES[voice]['rms_db']), file)


def main():
    manifest, clips = plan()
    for voice in sys.argv[1:] or VOICES:
        record(clips, voice)
    # Last, so the app never looks for a clip that isn't there.
    json.dump(manifest, open(f'{OUT}/manifest.json', 'w'), ensure_ascii=False, indent=0)


if __name__ == '__main__':
    main()
