"""Teaches the app to read an art style from a photo (src/artStyles/photo/).

It writes two files in src/artStyles/photo/. network.json is a small picture network (the first
five stages of EfficientNet-Lite0 from timm's GitHub releases, Apache 2.0: see
EFFICIENTNET-LITE-LICENSE); it stays the same from run to run. library.json has a table that turns
what the network sees into a "look", and the look of every style sample and painted book. The app
reads a photo with it on the family's own device.

Pages of one book share a look, so the table learns from them what a style is and which parts of
a picture are only its story. Run it again after adding style samples or painted books:

    python3 -m venv /tmp/pm && /tmp/pm/bin/pip install torch torchvision timm pillow scikit-learn
    curl -sSL -o /tmp/lite0.pth https://github.com/huggingface/pytorch-image-models/releases/download/v0.1-weights/efficientnet_lite0_ra-37913777.pth
    /tmp/pm/bin/python scripts/art-match/photo-match/train.py /tmp/lite0.pth          # writes the model
    /tmp/pm/bin/python scripts/art-match/photo-match/train.py /tmp/lite0.pth --check  # how well it does on books it never saw

It takes about 3 minutes on 4 cores.
"""

import base64
import glob
import hashlib
import io
import json
import os
import random
import re
import sys
from concurrent.futures import ProcessPoolExecutor

import numpy as np
import timm
import torch
from PIL import Image, ImageFilter
from sklearn.decomposition import PCA
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.linear_model import LogisticRegression

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
OUT = f'{ROOT}/src/artStyles/photo'
SIDE = 224
LOOK = 64
STAGES = (0, 1, 2, 4)  # the blocks whose output is summed up
MEAN = np.array([0.485, 0.456, 0.406])
STD = np.array([0.229, 0.224, 0.225])


def photo(im, seed, part):
    """The picture as a phone might take it from a book: tilted, unevenly lit, a little soft."""
    r = random.Random(seed)
    w = 640
    if part:  # only some of the page is in the photo
        s = int(w * r.uniform(0.55, 0.9))
        x, y = r.randint(0, w - s), r.randint(0, w - s)
        im = im.crop((x, y, x + s, y + s)).resize((w, w), Image.BICUBIC)
    j = lambda: int(r.uniform(-0.01, 0.07) * w)
    corners = [(j(), j()), (j(), w - j()), (w - j(), w - j()), (w - j(), j())]
    im = im.transform(
        (w, w), Image.QUAD, [c for p in corners for c in p], Image.BICUBIC, fillcolor=(120, 100, 85)
    )
    a = np.asarray(im).astype('f4') / 255
    yy, xx = np.mgrid[0:w, 0:w] / w - 0.5
    light = 1 + r.uniform(-0.5, 0.5) * xx + r.uniform(-0.4, 0.4) * yy
    tint = np.array([r.uniform(0.92, 1.1), 1, r.uniform(0.8, 1.05)], 'f4')
    a = a * light[..., None] * tint * r.uniform(0.75, 1.1) * 0.93 + 0.03
    a += np.random.RandomState(seed).normal(0, 0.012, a.shape)
    im = Image.fromarray((a.clip(0, 1) * 255).astype('u1'))
    im = im.filter(ImageFilter.GaussianBlur(r.uniform(0.3, 1.1)))
    out = io.BytesIO()
    im.save(out, 'JPEG', quality=80)
    return Image.open(out).convert('RGB')


def square(path):
    """The middle square of a picture, as the app cuts it."""
    im = Image.open(path).convert('RGB')
    s = min(im.size)
    x, y = (im.width - s) // 2, (im.height - s) // 2
    return im.crop((x, y, x + s, y + s))


def pixels(im):
    # BOX averages the area under each new pixel, as middleSquare() in the app does.
    small = np.asarray(im.resize((SIDE, SIDE), Image.BOX)).astype('f4') / 255
    return torch.from_numpy(((small - MEAN) / STD).astype('f4')).permute(2, 0, 1)


def network(weights):
    data = open(weights, 'rb').read()
    # timm names the file after the start of its checksum.
    if not hashlib.sha256(data).hexdigest().startswith('37913777'):
        sys.exit(f'{weights} is not the file timm published')
    net = timm.create_model('efficientnet_lite0', features_only=True)
    net.load_state_dict(torch.load(weights, map_location='cpu', weights_only=False), strict=False)
    return net.eval()


def summary(net, batch):
    """The mean and spread of every channel at each stage: how it's painted, not where things are."""
    x = net.bn1(net.conv_stem(batch))
    parts = []
    for i, stage in enumerate(net.blocks[: STAGES[-1] + 1]):
        x = stage(x)
        if i in STAGES:
            parts += [x.mean((2, 3)), x.std((2, 3), correction=0)]
    return torch.cat(parts, 1).numpy()


def squash(x):
    return np.sign(x) * np.log1p(np.abs(x))


def read_some(job):
    weights, items = job
    torch.set_num_threads(1)
    net = network(weights)
    out = []
    with torch.no_grad():
        for i, path in items:
            im = square(path)
            small = im.resize((640, 640), Image.LANCZOS)
            views = [im, photo(small, i, False), photo(small, i + 100_000, True)]
            out.append((i, squash(summary(net, torch.stack([pixels(v) for v in views])))))
    return out


def pictures():
    items = []
    for path in sorted(glob.glob(f'{ROOT}/assets/style-samples/*.webp')):
        items.append(('style', re.sub(r'\D', '', os.path.basename(path)[:3]).lstrip('0'), path))
    for book in sorted(os.listdir(f'{ROOT}/assets/books')):
        for path in sorted(glob.glob(f'{ROOT}/assets/books/{book}/*.webp')):
            items.append(('book', book, path))
    return items


def standard(x):
    mean, spread = x.mean(0), x.std(0) + 1e-4
    return (x - mean) / spread, mean, spread


unit = lambda a: a / np.linalg.norm(a, axis=-1, keepdims=True)


def learn(seen, names):
    """The table from summaries to looks: (weights, offset). `seen` is pictures x views x numbers."""
    x = seen.reshape(-1, seen.shape[-1])
    y = np.repeat(names, seen.shape[1])
    scaled, mean, spread = standard(x)
    pca = PCA(200, svd_solver='randomized', random_state=0).fit(scaled)
    lda = LinearDiscriminantAnalysis(solver='eigen', shrinkage=0.2).fit(pca.transform(scaled), y)
    turn = pca.components_.T @ lda.scalings_[:, :LOOK]
    table = turn / spread[:, None]
    return table, -(mean @ table) - pca.mean_ @ turn


def check(seen, kinds, names):
    """A pretend photo of a page, from books the table never saw: does it find its own book?"""
    books = sorted(set(names[kinds == 'book']))
    fold = np.array([books.index(n) % 5 if k == 'book' else -1 for k, n in zip(kinds, names)])
    ranks, same, other = {1: [], 2: []}, [], []
    for f in range(5):
        table, offset = learn(seen[fold != f], names[fold != f])
        looks = unit(seen @ table + offset)
        for i in np.where(fold == f)[0]:
            library = {
                b: unit(looks[(names == b) & (np.arange(len(names)) != i), 0].mean(0)) for b in books
            }
            for view in (1, 2):
                fit = {b: float(v @ looks[i, view]) for b, v in library.items()}
                ranks[view].append(sorted(fit, key=fit.get, reverse=True).index(names[i]))
                same.append(fit.pop(names[i]))
                other.append(max(*fit.values(), (looks[kinds == 'style', 0] @ looks[i, view]).max()))
    for view, label in ((1, 'whole page'), (2, 'part of it')):
        r = np.array(ranks[view])
        print(f'photo of {label}: own book first {np.mean(r == 0):.1%}, in first five {np.mean(r < 5):.1%}')
    print('fit with own book, 5/10/25/50%:', np.percentile(same, [5, 10, 25, 50]).round(2))
    print('best fit elsewhere, 50/75/90%:', np.percentile(other, [50, 75, 90]).round(2))


def pack(a, kind):
    return base64.b64encode(np.ascontiguousarray(a, dtype=kind).tobytes()).decode()


def convolution(conv, norm):
    """One layer with its batch norm folded in, as int8 weights with a scale for each output."""
    gain = norm.weight / torch.sqrt(norm.running_var + norm.eps)
    w = (conv.weight * gain[:, None, None, None]).detach().numpy()
    offset = (norm.bias - norm.running_mean * gain).detach().numpy()
    scale = np.abs(w).reshape(len(w), -1).max(1) / 127 + 1e-12
    return {
        'out': conv.out_channels,
        'size': conv.kernel_size[0],
        'stride': conv.stride[0],
        'each': conv.groups > 1,
        'weights': pack(np.round(w / scale[:, None, None, None]), '<i1'),
        'scale': pack(scale, '<f4'),
        'offset': pack(offset, '<f4'),
    }


def layers(net):
    """The network as a flat list of steps: `cap` is ReLU6, `add` brings back the block's input."""
    steps = [{**convolution(net.conv_stem, net.bn1), 'cap': True}]
    for i, stage in enumerate(net.blocks[: STAGES[-1] + 1]):
        for block in stage:
            parts = []
            if hasattr(block, 'conv_pwl'):
                parts.append({**convolution(block.conv_pw, block.bn1), 'cap': True})
                parts.append({**convolution(block.conv_dw, block.bn2), 'cap': True})
                parts.append(convolution(block.conv_pwl, block.bn3))
            else:
                parts.append({**convolution(block.conv_dw, block.bn1), 'cap': True})
                parts.append(convolution(block.conv_pw, block.bn2))
            if block.has_skip:
                parts[0]['keep'] = True
                parts[-1]['add'] = True
            steps += parts
        if i in STAGES:
            steps[-1]['read'] = True
    return steps


def refuse_to_forget(items):
    """Stops when this checkout lacks pictures the library was made from: those would be lost."""
    now = json.load(open(f'{OUT}/library.json'))
    here = {name for _, name, _ in items}
    if lost := [x['name'] for x in now['styles'] + now['books'] if x['name'] not in here]:
        sys.exit(f'No pictures here of {len(lost)} the app knows, such as {lost[0]}: merge main first')


def write(name, values):
    with open(f'{OUT}/{name}.json', 'w') as f:
        json.dump(values, f, separators=(',', ':'))
        f.write('\n')


def main():
    weights = sys.argv[1]
    items = pictures()
    if '--check' not in sys.argv:
        refuse_to_forget(items)
    jobs = [(weights, [(i, items[i][2]) for i in range(k, len(items), 16)]) for k in range(16)]
    seen = [None] * len(items)
    with ProcessPoolExecutor() as pool:
        for part in pool.map(read_some, jobs):
            for i, views in part:
                seen[i] = views
    seen = np.stack(seen)
    kinds, names = np.array([k for k, _, _ in items]), np.array([n for _, n, _ in items])
    if '--check' in sys.argv:
        return check(seen, kinds, names)

    table, offset = learn(seen, names)
    looks = unit(seen[:, 0] @ table + offset)
    library = {'style': [], 'book': []}
    for kind, names_of in library.items():
        for name in dict.fromkeys(names[kinds == kind]):
            look = unit(looks[(kinds == kind) & (names == name)].mean(0))
            names_of.append({'name': str(name), 'look': pack(np.round(look * 127), '<i1')})

    # What each style is made with, from materials.json: a first guess for a new look.
    materials = json.load(open(os.path.join(os.path.dirname(__file__), 'materials.json')))
    made_with = {str(n): m for m, numbers in materials.items() for n in numbers}
    if missing := set(names[kinds == 'style']) - set(made_with):
        sys.exit(f'Say what these styles are made with in materials.json: {sorted(missing, key=int)}')
    known = np.array([k == 'style' and made_with[n] != 'none' for k, n in zip(kinds, names)])
    x = seen[known].reshape(-1, seen.shape[-1])
    y = np.repeat([made_with[n] for n in names[known]], seen.shape[1])
    scaled, mean, spread = standard(x)
    guess = LogisticRegression(C=0.01, max_iter=500, class_weight='balanced').fit(scaled, y)
    guess_table = (guess.coef_ / spread).T

    write('network', {
        'side': SIDE,
        'mean': MEAN.tolist(),
        'std': STD.tolist(),
        'steps': layers(network(weights)),
    })
    write('library', {
        'look': {'table': pack(table, '<f4'), 'offset': pack(offset, '<f4')},
        'materials': {
            'names': guess.classes_.tolist(),
            'table': pack(guess_table, '<f4'),
            'offset': pack(guess.intercept_ - mean @ guess_table, '<f4'),
        },
        'styles': library['style'],
        'books': library['book'],
    })
    print(f'{len(library["style"])} styles, {len(library["book"])} books')


if __name__ == '__main__':
    main()
