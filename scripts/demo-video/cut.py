"""Puts the demo video together: the filmed clips, captions, the storyteller and soft music.

Usage: python3 scripts/demo-video/cut.py <work dir> <out.mp4> [scene ...]
With scenes named, only those are drawn, as <work dir>/part-NN.mp4, to look at.
Needs what voice.py and film.mjs left in the work dir. Also writes <out>.jpg, the picture to show
before the video plays, and <out>.vtt, the words for a video player's own captions.
Python: numpy, opencv-python-headless, pillow, soundfile. Also ffmpeg and Node.
"""
import json, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
from pathlib import Path

import cv2
import numpy as np
import soundfile as sf
from PIL import Image, ImageDraw, ImageFilter, ImageFont

here = Path(__file__).parent
repo = here.parent.parent
music = repo / 'assets/music/day-beat.mp3'
work, out, only = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:]
scenes = json.loads((here / 'scenes.json').read_text())
voice = json.loads((work / 'voice.json').read_text())
# film.mjs and this share the timing, so read it from the same file.
timing = json.loads(subprocess.check_output(
    ['node', '--input-type=module', '-e',
     f"import * as t from '{here}/timing.mjs';"
     "const voice=JSON.parse(process.argv[1]);"
     "console.log(JSON.stringify({fps:t.fps,quiet:t.quiet,"
     "lengths:Object.fromEntries(Object.keys(voice).map((s)=>[s,t.sceneLength(voice,s)]))}))",
     json.dumps(voice)], text=True))
FPS, QUIET = timing['fps'], timing['quiet']
W, H = 1920, 1080
RATE = 48000
# The app's window, and where its caption sits below.
WINDOW = (136, 28, 1648, 927)
FADE = 9  # frames that melt from one scene into the next


def font(name, size):
    return ImageFont.truetype(str(repo / 'public/fonts' / f'{name}.ttf'), size)


@lru_cache
def sky():
    picture = Image.open(repo / 'assets/brand/sky/night.webp').convert('RGB')
    scale = max(W / picture.width, H / picture.height)
    picture = picture.resize((round(picture.width * scale), round(picture.height * scale)), Image.LANCZOS)
    left, top = (picture.width - W) // 2, (picture.height - H) // 2
    return picture.crop((left, top, left + W, top + H))


@lru_cache
def rounded(w, h, radius):
    """How much of each pixel a rounded window covers, 0 to 1."""
    big = Image.new('L', (w * 2, h * 2))
    ImageDraw.Draw(big).rounded_rectangle((0, 0, w * 2 - 1, h * 2 - 1), radius * 2, fill=255)
    return np.asarray(big.resize((w, h), Image.LANCZOS), np.float32)[..., None] / 255


@lru_cache(maxsize=8)
def ground(boxes, radius):
    """The night sky with a soft glow and a thin light line around each window."""
    picture = sky().copy()
    glow = Image.new('RGB', (W, H))
    draw = ImageDraw.Draw(glow)
    for x, y, w, h in boxes:
        draw.rounded_rectangle((x - 8, y - 8, x + w + 7, y + h + 7), radius + 8, fill=(120, 100, 235))
    glow = glow.filter(ImageFilter.GaussianBlur(22))
    picture = Image.fromarray(np.clip(np.asarray(picture, np.int16) + np.asarray(glow) * 0.75, 0, 255).astype(np.uint8))
    draw = ImageDraw.Draw(picture)
    for x, y, w, h in boxes:
        draw.rounded_rectangle((x - 3, y - 3, x + w + 2, y + h + 2), radius + 3, fill=(226, 222, 255))
    return np.asarray(picture)


@lru_cache
def caption(text, beside):
    """A line of words: below the window, or large beside a phone."""
    if beside:
        face, width, middle = font('Fredoka_600SemiBold', 88), 860, (560, H // 2)
    else:
        face, width, middle = font('Fredoka_600SemiBold', 54), 1800, (W // 2, 1016)
    lines = ['']
    for word in text.split():
        longer = f'{lines[-1]} {word}'.strip()
        if face.getlength(longer) > width:
            lines.append(word)
        else:
            lines[-1] = longer
    layer = Image.new('RGBA', (W, H))
    shade = Image.new('RGBA', (W, H))
    step = face.size * 1.18
    for i, line in enumerate(lines):
        at = (middle[0], middle[1] + (i - (len(lines) - 1) / 2) * step)
        ImageDraw.Draw(shade).text(at, line, (12, 8, 50, 255), face, 'mm', stroke_width=5, stroke_fill=(12, 8, 50, 255))
        ImageDraw.Draw(layer).text(at, line, (255, 250, 236, 255), face, 'mm')
    whole = np.asarray(Image.alpha_composite(shade.filter(ImageFilter.GaussianBlur(5)), layer), np.float32)
    rows = np.flatnonzero(whole[..., 3].any(1))
    top, bottom = rows[0], rows[-1] + 1
    return top, bottom, whole[top:bottom, :, :3], whole[top:bottom, :, 3:] / 255


def ease(part):
    part = min(1, max(0, part))
    return part * part * (3 - 2 * part)


def camera(keys, t):
    """The middle and closeness of the camera at a time, from [time, x, y, zoom] keys."""
    for a, b in zip(keys, keys[1:]):
        if t < b[0]:
            part = ease((t - a[0]) / (b[0] - a[0]))
            return [p + (q - p) * part for p, q in zip(a[1:], b[1:])]
    return keys[-1][1:]


@lru_cache
def arrow():
    picture = Image.open(repo / 'public/cursors/arrow@2x.png').convert('RGBA')
    return np.asarray(picture, np.float32)


def stamp(frame, picture, x, y):
    """Lays a picture with see-through parts on a frame, cut at the frame's edges."""
    h, w = picture.shape[:2]
    x, y = round(x), round(y)
    left, top, right, bottom = max(0, x), max(0, y), min(frame.shape[1], x + w), min(frame.shape[0], y + h)
    if left >= right or top >= bottom:
        return
    part = picture[top - y:bottom - y, left - x:right - x]
    see = part[..., 3:] / 255
    frame[top:bottom, left:right] = frame[top:bottom, left:right] * (1 - see) + part[..., :3] * see


def finger(frame, x, y, down):
    """A soft round touch, for the phone."""
    radius = 26 if down else 32
    over = frame.copy()
    cv2.circle(over, (round(x), round(y)), radius, (255, 255, 255), -1, cv2.LINE_AA)
    cv2.circle(over, (round(x), round(y)), radius, (120, 100, 235), 4, cv2.LINE_AA)
    cv2.addWeighted(over, 0.72 if down else 0.5, frame, 0.28 if down else 0.5, 0, frame)


@lru_cache(maxsize=8)
def track(clip):
    return json.loads((work / 'frames' / f'{clip}.json').read_text())


def shot(clip, at):
    steps = track(clip)
    at = min(at, len(steps) - 1)
    picture = cv2.imread(str(work / 'frames' / clip / f'{at:05d}.jpg'))
    return cv2.cvtColor(picture, cv2.COLOR_BGR2RGB), steps[at]


def wide(scene, at):
    """The app in its window, seen by a camera that can move closer."""
    x, y, w, h = WINDOW
    frame = ground((WINDOW,), 26).copy()
    picture, hand = shot(scene['scene'], at)
    dots = picture.shape[1] / 1280
    cx, cy, zoom = camera(scene.get('camera', [[0, 640, 360, 1]]), at / FPS)
    seen_w, seen_h = 1280 / zoom, 720 / zoom
    left = min(max(cx - seen_w / 2, 0), 1280 - seen_w)
    top = min(max(cy - seen_h / 2, 0), 720 - seen_h)
    scale = w / seen_w
    view = cv2.warpAffine(picture, np.float32([[scale / dots, 0, -left * scale], [0, scale / dots, -top * scale]]),
                          (w, h), flags=cv2.INTER_AREA if scale < dots else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    if hand['shown']:
        stamp(view, arrow(), (hand['x'] - left) * scale - 4, (hand['y'] - top) * scale - 4)
    cover = rounded(w, h, 26)
    frame[y:y + h, x:x + w] = frame[y:y + h, x:x + w] * (1 - cover) + view * cover
    return frame


def phones(scene, at):
    """One phone beside its words, or several in a row above them."""
    clips = scene['phones']
    h, top = (984, 48) if len(clips) == 1 else (860, 64)
    w = h // 2
    if len(clips) == 1:
        xs = [1210]
    else:
        gap = 52
        # Each rises into place a moment after the one before.
        start = (W - len(clips) * w - (len(clips) - 1) * gap) // 2
        xs = [start + i * (w + gap) for i in range(len(clips))]
    boxes = []
    for i, x in enumerate(xs):
        late = 0 if len(clips) == 1 else (1 - ease((at / FPS - i * 0.28) / 0.55)) * H
        boxes.append((x, round(top + late), w, h))
    frame = ground(tuple(b for b in boxes if b[1] < H), 42).copy()
    cover = rounded(w, h, 42)
    for clip, (x, y, _, _) in zip(clips, boxes):
        if y >= H:
            continue
        picture, hand = shot(clip, at)
        view = cv2.resize(picture, (w, h), interpolation=cv2.INTER_AREA if h < picture.shape[0] else cv2.INTER_CUBIC)
        if hand['shown']:
            finger(view, hand['x'] * w / 390, hand['y'] * h / 780, hand['down'])
        tall = min(h, H - y)
        frame[y:y + tall, x:x + w] = frame[y:y + tall, x:x + w] * (1 - cover[:tall]) + view[:tall] * cover[:tall]
    return frame


@lru_cache
def friends():
    """The four main friends for the last scene, each as tall as the others."""
    drawn = []
    for name in ('luna', 'lumi', 'dream', 'nova'):
        picture = Image.open(repo / 'assets/crew/cutout' / f'{name}.webp').convert('RGBA')
        picture = picture.crop(picture.getbbox())
        drawn.append(np.asarray(picture.resize((round(picture.width * 380 / picture.height), 380), Image.LANCZOS), np.float32))
    return drawn


@lru_cache
def last_words():
    glow, words = Image.new('RGBA', (W, H)), Image.new('RGBA', (W, H))
    for text, name, size, y in (('Lullumi', 'MacondoSwashCaps_400Regular', 250, 235),
                                ('Screen time you can feel good about.', 'Fredoka_600SemiBold', 62, 440),
                                ('lullumi.app', 'Fredoka_500Medium', 50, 1010)):
        face = font(name, size)
        ImageDraw.Draw(glow).text((W // 2, y), text, (190, 170, 255, 255), face, 'mm', stroke_width=size // 30)
        ImageDraw.Draw(words).text((W // 2, y), text, (255, 252, 243, 255), face, 'mm')
    return np.asarray(Image.alpha_composite(glow.filter(ImageFilter.GaussianBlur(16)), words), np.float32)


def goodbye(at):
    frame = np.asarray(sky(), np.float32).copy()
    words = last_words().copy()
    words[..., 3] *= ease(at / FPS / 0.5)
    stamp(frame, words, 0, 0)
    gap = 40
    x = (W - sum(f.shape[1] for f in friends()) - gap * 3) / 2
    for i, friend in enumerate(friends()):
        t = at / FPS - 0.25 - i * 0.14
        hop = abs(np.sin(max(0, t - 0.6) * 4)) * 16 * max(0, 1 - max(0, t - 0.6) / 2.2)
        stamp(frame, friend, x, 560 + (1 - ease(t / 0.6)) * 540 - hop)
        x += friend.shape[1] + gap
    return frame.astype(np.uint8)


def said_at(scene):
    """When each line of a scene starts and ends, in seconds from the scene's start."""
    start = QUIET['before']
    for length in voice[scene['scene']]:
        yield start, start + length
        start += length + QUIET['between']


def draw(number, at):
    """One finished frame of a scene, before it melts into the next."""
    scene = scenes[number]
    if scene['scene'] == 'end':
        return goodbye(at)
    frame = phones(scene, at) if 'phones' in scene else wide(scene, at)
    t = at / FPS
    for i, (line, (start, end)) in enumerate(zip(scene['lines'], said_at(scene), strict=True)):
        last = i == len(scene['lines']) - 1
        end = 99 if last else end + QUIET['between'] / 2
        shown = ease((t - start + 0.2) / 0.2) * ease((end - t) / 0.12)
        if shown > 0:
            top, bottom, color, see = caption(line, len(scene.get('phones', [])) == 1)
            see = see * shown
            frame[top:bottom] = frame[top:bottom] * (1 - see) + color * see
    return frame


def frames_of(number):
    return round(timing['lengths'][scenes[number]['scene']] * FPS)


def encoder(path):
    return subprocess.Popen(
        ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
         '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-threads', '2',
         '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709',
         str(path)], stdin=subprocess.PIPE)


def render(number):
    cv2.setNumThreads(1)
    path = work / f'part-{number:02d}.mp4'
    # A scene drawn alone fades in from black: the one before it may not have been filmed.
    before = draw(number - 1, frames_of(number - 1) - 1).astype(np.float32) if number and not only else None
    pipe = encoder(path)
    for at in range(frames_of(number)):
        frame = draw(number, at)
        if at < FADE:
            part = ease((at + 1) / (FADE + 1))
            frame = (frame * part + (before if before is not None else 0) * (1 - part)).astype(np.uint8)
        pipe.stdin.write(frame.tobytes())
    pipe.stdin.close()
    if pipe.wait():
        raise RuntimeError(f'Could not write {path}')
    return path


def sound(total):
    """The storyteller over the music, which goes quiet at the end."""
    mix = np.zeros(int(total * RATE) + RATE, np.float32)
    captions, start = ['WEBVTT', ''], 0.0
    clock = lambda t: f'{int(t // 60):02d}:{t % 60:06.3f}'
    for number, scene in enumerate(scenes):
        for i, (line, (begins, ends)) in enumerate(zip(scene['lines'], said_at(scene), strict=True)):
            wav = work / 'voice' / f"{scene['scene']}-{i}.wav"
            said = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', wav, '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-'])
            said = np.frombuffer(said, np.float32)
            at = int((start + begins) * RATE)
            mix[at:at + len(said)] += said
            captions += [f'{clock(start + begins)} --> {clock(start + ends)}', line, '']
        start += frames_of(number) / FPS
    out.with_suffix('.vtt').write_text('\n'.join(captions))
    sf.write(work / 'words.wav', mix[:int(total * RATE)], RATE)


if __name__ == '__main__':
    total = sum(frames_of(n) for n in range(len(scenes))) / FPS
    wanted = [n for n, s in enumerate(scenes) if not only or s['scene'] in only]
    if len(wanted) < len(set(only)):
        sys.exit(f"No such scene. They are: {', '.join(s['scene'] for s in scenes)}")
    with ProcessPoolExecutor(4) as pool:
        parts = list(pool.map(render, wanted))
    if only:
        print(*parts)
        sys.exit()
    sound(total)
    (work / 'parts.txt').write_text(''.join(f"file '{part.resolve()}'\n" for part in parts))
    subprocess.check_call(
        ['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', work / 'parts.txt',
         '-i', work / 'words.wav', '-stream_loop', '-1', '-i', music, '-filter_complex',
         # The music steps back while the storyteller talks.
         '[1:a]loudnorm=I=-17:TP=-2:LRA=9,aresample=48000,asplit[say][duck];'
         f'[2:a]aresample=48000,loudnorm=I=-27:TP=-6,aresample=48000,atrim=0:{total},afade=t=in:d=0.6,afade=t=out:st={total - 2.2}:d=2.2[tune];'
         '[tune][duck]sidechaincompress=threshold=0.03:ratio=3:attack=60:release=500[low];'
         '[say]aformat=channel_layouts=stereo[say2];[say2][low]amix=inputs=2:normalize=0[a]',
         '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-t', str(total),
         '-movflags', '+faststart', out])
    hair = next(n for n, s in enumerate(scenes) if s['scene'] == 'hair')
    Image.fromarray(draw(hair, 100)).save(out.with_suffix('.jpg'), quality=88)
    print(f'{out}: {total:.1f} s, {out.stat().st_size / 1e6:.1f} MB')
