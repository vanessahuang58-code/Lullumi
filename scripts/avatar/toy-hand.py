#!/usr/bin/env python3
"""Makes the empty closed hand that holds the child's own toy, from the hand around the juice box.

Each held sheet stacks four frames: the hand and arm as a white shape, their ink,
the part past the cuff, and that part's ink with the thing. The toy's sheet has
the same, without a thing. Needs Pillow.
"""

from pathlib import Path

from PIL import Image, ImageChops, ImageFilter

kids = Path(__file__).resolve().parents[2] / 'assets/avatar/kids'
for kid in ('girl', 'boy'):
    sheet = Image.open(kids / kid / 'held-juiceBox.webp').convert('RGBA')
    w, h = sheet.width, sheet.height // 4
    frames = [sheet.crop((0, i * h, w, (i + 1) * h)) for i in range(4)]
    for frame in frames:
        # The girl's thumb shows past the juice box; a toy hides it.
        frame.paste((0, 0, 0, 0), (w // 2, h // 3, w, h))
    shape = frames[2].getchannel('A')
    # The ink runs along the shape's edge, so half of it is outside.
    reach = shape.filter(ImageFilter.MaxFilter(9))
    cuff = shape.getbbox()[1]
    reach.paste(0, (0, 0, w, cuff))
    ink = frames[1].copy()
    ink.putalpha(ImageChops.multiply(frames[1].getchannel('A'), reach))
    out = Image.new('RGBA', sheet.size)
    for i, frame in enumerate([frames[0], frames[1], frames[2], ink]):
        out.paste(frame, (0, i * h))
    out.save(kids / kid / 'held-toy.webp', quality=92, method=6)
