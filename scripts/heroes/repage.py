"""Writes the pieces of a few repainted pages, and leaves the rest of the book as it is:
repage.py clouds 6, or repage.py dino 4 5. Make the pages first (step 4 in README.md).

LaMa's rooms (bg*, legs*, room*-*) and mirrored pages are kept in the work folder by page, not by
painting: delete those of a repainted page, or the old picture shows behind the child."""

import json
import re
import sys
from pathlib import Path
import deepen

name, pages = sys.argv[1], [int(p) for p in sys.argv[2:]]
if name == "dino":
    import export_dino as export
else:
    sys.argv = ["export.py", name]
    import export

if __name__ == "__main__":
    file = Path(export.R) / f"src/heroes/books/{export.ID}.json"
    book = json.loads(file.read_text())
    for p in pages:
        for old in Path(export.D).iterdir():
            if re.match(rf"\w+-{p:02d}[-.]", old.name):
                old.unlink()
        # glasses of its own do not change with the painting
        if "glasses" in book["pages"][p - 1]:
            raise SystemExit(f"page {p} has glasses of its own: run export.py")
        book["pages"][p - 1] = export.page(p)
    deepen.book(export.ID, [q if i + 1 in pages else {} for i, q in enumerate(book["pages"])])
    book["pieces"] = deepen.prints(export.ID)
    file.write_text(json.dumps(book))
