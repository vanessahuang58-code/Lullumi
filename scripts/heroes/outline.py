"""Skin mask outlines on the bald pages: outline.py p,x,y,size ..."""

import cv2, numpy as np, sys

t = []
pad = lambda i, s: cv2.copyMakeBorder(i, 0, s, 0, s, cv2.BORDER_CONSTANT)
for q in sys.argv[1:]:
    p, x, y, s = map(int, q.split(","))
    a = pad(cv2.imread(f"out/bald{p}.png"), s)
    m = pad(cv2.imread(f"out/skin{p}.png", 0), s)
    z = 900 / s
    c = cv2.resize(a[y : y + s, x : x + s], (900, 900), interpolation=cv2.INTER_CUBIC)
    k = cv2.resize(m[y : y + s, x : x + s], (900, 900), interpolation=cv2.INTER_CUBIC)
    cs, _ = cv2.findContours((k > 100).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
    cv2.drawContours(c, cs, -1, (255, 0, 255), 2)
    st = 20 if s <= 260 else 50
    for v in range((x // st + 1) * st, x + s, st):
        X = int((v - x) * z)
        cv2.line(c, (X, 0), (X, 900), (90, 90, 90), 1)
        cv2.putText(c, str(v), (X + 2, 12), 0, 0.42, (0, 0, 200), 1)
    for v in range((y // st + 1) * st, y + s, st):
        Y = int((v - y) * z)
        cv2.line(c, (0, Y), (900, Y), (90, 90, 90), 1)
        cv2.putText(c, str(v), (2, Y - 2), 0, 0.42, (0, 0, 200), 1)
    t.append(c)
while len(t) % 2:
    t.append(t[-1] * 0)
cv2.imwrite("o.jpg", np.vstack([np.hstack(t[i : i + 2]) for i in range(0, len(t), 2)]))
