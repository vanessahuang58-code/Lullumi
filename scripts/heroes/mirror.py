"""A book whose child looks left is worked on, as in a mirror: our hair is drawn for a head that
looks right. A book without writing or moving details can be shown that way too; in any other, name
the pages in MIRRORED and export.py turns them back."""

import os
import cv2


def mirrored(root, book, out, pages=None):
    """Mirrored copies of the pages in `out`; the path to read them from."""
    folder = f"{root}/assets/books/{book}"
    os.makedirs(out, exist_ok=True)
    for f in os.listdir(folder):
        to = f"{out}{f[:-4]}png"
        if f.startswith("page-") and not os.path.exists(to):
            a = cv2.imread(f"{folder}/{f}")
            flip = pages is None or int(f[5:7]) in pages
            cv2.imwrite(to, a[:, ::-1] if flip else a)
    return f"{out}page-%02d.png"
