"""Heads up close, a row per hairstyle and a column per page: python -m rows colors out.jpg big,long dark,2,0

The last part is hair color, skin tone and glasses. Works before `export.py` has run.
"""

import importlib, sys
import cv2, numpy as np
import toon


def rows(name, styles, color, tone, glasses):
    B = importlib.import_module(name)
    x0, y0, half = getattr(B, "VIEW", (775, 590, 360))
    if hasattr(B, "FIT"):
        from looks import look

        B.H = toon.Hair(B)
        draw = lambda p, s: look(B, p, s, color, tone, glasses)
    else:
        from looks_flat import look

        draw = lambda p, s: look(p, s, color, tone, glasses)
    z = min(320, max(240, 1980 // len(B.PAGES)))
    sheet = []
    for style in styles:
        row = []
        for p in B.PAGES:
            s = int(half * 1.1 * np.hypot(*B.AT[p][:2]))
            x, y = toon.put(np.array((x0, y0), float), B.AT[p]).astype(int)
            im = cv2.copyMakeBorder(draw(p, style), s, s, s, s, cv2.BORDER_CONSTANT)
            im = im[y : y + 2 * s, x : x + 2 * s]
            im = cv2.resize(
                im, (z, z), interpolation=cv2.INTER_AREA if s * 2 > z else cv2.INTER_CUBIC
            )
            cv2.putText(im, str(p), (4, 22), 0, 0.7, (0, 0, 255), 2)
            row.append(im)
        sheet.append(np.hstack(row))
    return np.vstack(sheet)


if __name__ == "__main__":
    name, out, styles, look_of = sys.argv[1:5]
    color, tone, glasses = look_of.split(",")
    cv2.imwrite(out, rows(name, styles.split(","), color, int(tone), int(glasses)))
