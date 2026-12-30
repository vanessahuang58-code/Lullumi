import cv2, numpy as np, sys
from pages import load, page

bk = load(sys.argv[1])
look = eval(sys.argv.pop(2))
for a in sys.argv[2:]:
    pass
t = []
for a in sys.argv[2:]:
    p, x, y, s = map(int, a.split(","))
    im = page(bk, p, *look)
    im = cv2.copyMakeBorder(im, 0, s, 0, s, cv2.BORDER_CONSTANT)
    t.append(cv2.resize(im[y : y + s, x : x + s], (900, 900), interpolation=cv2.INTER_CUBIC))
while len(t) % 2:
    t.append(t[-1] * 0)
cv2.imwrite("o.jpg", np.vstack([np.hstack(t[i : i + 2]) for i in range(0, len(t), 2)]))
