"""Patterns for clothes and shoes: white shapes the app tints. pack.py lays them on each garment."""

import math

import numpy as np
from PIL import Image, ImageDraw

# In picker order: keep in step with clothPatterns and shoePatterns in src/avatar/options.ts.
CLOTH_PATTERNS = [
    'plain', 'stars', 'tiny-stars', 'sparkles', 'hearts', 'flowers', 'moons', 'stripes', 'dots',
    'plaid',
]
SHOE_PATTERNS = [
    'plain', 'stars', 'stripes', 'dots', 'hearts', 'sparkles', 'zigzag', 'moons', 'gingham',
    'flowers',
]


def star_points(cx, cy, r, inner=0.48, turn=0.0):
    pts = []
    for i in range(10):
        a = math.pi / 5 * i - math.pi / 2 + turn
        rr = r if i % 2 == 0 else r * inner
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    return pts


def heart(d, cx, cy, r):
    d.ellipse([cx - r, cy - r * 0.8, cx, cy + r * 0.2], fill=255)
    d.ellipse([cx, cy - r * 0.8, cx + r, cy + r * 0.2], fill=255)
    d.polygon([(cx - r * 0.97, cy - r * 0.15), (cx + r * 0.97, cy - r * 0.15), (cx, cy + r * 1.05)], fill=255)


def pattern(name, w, h, unit):
    """A white pattern on a see-through tile, drawn 4x large and shrunk smooth."""
    k = 4
    img = Image.new('L', (w * k, h * k), 0)
    d = ImageDraw.Draw(img)
    u = unit * k
    W, H = w * k, h * k
    if name == 'stripes':
        for y in range(0, H, int(u * 1.2)):
            d.rectangle([0, y, W, y + u * 0.45], fill=255)
    elif name == 'pinstripes':
        for x in range(0, W, int(u * 0.7)):
            d.rectangle([x, 0, x + u * 0.12, H], fill=255)
    elif name in ('dots', 'big-dots'):
        step = u * (1.0 if name == 'dots' else 1.8)
        r = u * (0.18 if name == 'dots' else 0.42)
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                d.ellipse([x - r, y - r, x + r, y + r], fill=255)
    elif name in ('stars', 'tiny-stars'):
        step = u * (1.7 if name == 'stars' else 0.95)
        r = u * (0.5 if name == 'stars' else 0.22)
        for j, y in enumerate(np.arange(0, H + step, step)):
            for i, x in enumerate(np.arange((j % 2) * step / 2, W + step, step)):
                d.polygon(star_points(x, y, r, turn=((i + j) % 3 - 1) * 0.25), fill=255)
    elif name == 'hearts':
        step = u * 1.5
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                heart(d, x, y, u * 0.38)
    elif name == 'moons':
        step = u * 1.7
        r = u * 0.42
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                d.ellipse([x - r, y - r, x + r, y + r], fill=255)
                d.ellipse([x - r * 0.45, y - r * 1.05, x + r * 1.25, y + r * 0.7], fill=0)
    elif name in ('gingham', 'plaid'):
        layer = Image.new('L', (W, H), 0)
        ld = ImageDraw.Draw(layer)
        band = u * (0.5 if name == 'gingham' else 0.3)
        step = u * (1.0 if name == 'gingham' else 1.6)
        for x in np.arange(0, W, step):
            ld.rectangle([x, 0, x + band, H], fill=110)
        cols = np.array(layer, np.float32)
        layer = Image.new('L', (W, H), 0)
        ld = ImageDraw.Draw(layer)
        for y in np.arange(0, H, step):
            ld.rectangle([0, y, W, y + band], fill=110)
        rows = np.array(layer, np.float32)
        both = np.clip(cols + rows, 0, 220)
        if name == 'plaid':
            fine = Image.new('L', (W, H), 0)
            fd = ImageDraw.Draw(fine)
            for x in np.arange(step / 2, W, step):
                fd.rectangle([x, 0, x + u * 0.06, H], fill=230)
            for y in np.arange(step / 2, H, step):
                fd.rectangle([0, y, W, y + u * 0.06], fill=230)
            both = np.maximum(both, np.array(fine, np.float32))
        img = Image.fromarray(both.astype(np.uint8))
    elif name == 'zigzag':
        amp, period = u * 0.35, u * 0.9
        for y in np.arange(0, H + u, u * 1.3):
            pts = [(x, y + (amp if (x // period) % 2 else -amp)) for x in np.arange(-period, W + period, period)]
            d.line(pts, fill=255, width=int(u * 0.22), joint='curve')
    elif name == 'clouds':
        step = u * 2.2
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                r = u * 0.32
                for dx, dy, s in ((-0.55, 0.1, 0.8), (0, -0.2, 1.0), (0.55, 0.1, 0.8)):
                    rr = r * s
                    d.ellipse([x + dx * u - rr, y + dy * u - rr, x + dx * u + rr, y + dy * u + rr], fill=255)
                d.rectangle([x - u * 0.55, y, x + u * 0.55, y + r * 0.8], fill=255)
    elif name == 'flowers':
        step = u * 1.7
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                for p in range(5):
                    a = p * 2 * math.pi / 5
                    px, py = x + math.cos(a) * u * 0.3, y + math.sin(a) * u * 0.3
                    r = u * 0.2
                    d.ellipse([px - r, py - r, px + r, py + r], fill=255)
                r = u * 0.12
                d.ellipse([x - r, y - r, x + r, y + r], fill=0)
    elif name == 'sparkles':
        step = u * 1.5
        rng = np.random.default_rng(7)
        for j, y in enumerate(np.arange(0, H + step, step)):
            for x in np.arange((j % 2) * step / 2, W + step, step):
                ox, oy = rng.uniform(-0.3, 0.3, 2) * u
                r = u * rng.uniform(0.2, 0.42)
                cx, cy = x + ox, y + oy
                t = r * 0.22
                d.polygon([(cx, cy - r), (cx + t, cy - t), (cx + r, cy), (cx + t, cy + t), (cx, cy + r),
                           (cx - t, cy + t), (cx - r, cy), (cx - t, cy - t)], fill=255)
    return np.array(img.resize((w, h), Image.LANCZOS)).astype(np.float32) / 255
