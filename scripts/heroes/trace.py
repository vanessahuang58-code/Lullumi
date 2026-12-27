"""trace.py ID out p,x,y,size ... : zoomed grids of original pages, 2 a row, 1000px each"""

from pathlib import Path

ROOT = str(Path(__file__).parents[2])
import cv2, numpy as np, sys
from grid import g

ID, o = sys.argv[1:3]
t = []
for a in sys.argv[3:]:
    p, x, y, s = a.split(",")
    f = p if p.endswith(".png") else ROOT + f"/assets/books/{ID}/page-{int(p):02d}.webp"
    x, y, s = int(x), int(y), int(s)
    z = 1000 / s
    im = cv2.copyMakeBorder(cv2.imread(f), 0, s, 0, s, cv2.BORDER_CONSTANT)
    c = cv2.resize(im[y : y + s, x : x + s], (1000, 1000), interpolation=cv2.INTER_CUBIC)
    st = 20 if s <= 260 else 50
    for v in range((x // st + 1) * st, x + s, st):
        q = int((v - x) * z)
        cv2.line(c, (q, 0), (q, 1000), (255, 0, 255), 1)
        cv2.putText(c, str(v), (q + 2, 12), 0, 0.42, (0, 0, 200), 1)
    for v in range((y // st + 1) * st, y + s, st):
        q = int((v - y) * z)
        cv2.line(c, (0, q), (1000, q), (255, 0, 255), 1)
        cv2.putText(c, str(v), (2, q - 2), 0, 0.42, (0, 0, 200), 1)
    t.append(c)
while len(t) % 2:
    t.append(t[-1] * 0)
cv2.imwrite(o, np.vstack([np.hstack(t[i : i + 2]) for i in range(0, len(t), 2)]))
