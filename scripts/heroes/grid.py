import cv2, numpy as np, sys


def g(im, x, y, s, z=2, step=50):
    c = cv2.resize(im[y : y + s, x : x + s], None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
    for v in range((x // step + 1) * step, x + s, step):
        cv2.line(c, ((v - x) * z, 0), ((v - x) * z, s * z), (255, 0, 255), 1)
        cv2.putText(c, str(v), ((v - x) * z + 2, 12), 0, 0.42, (0, 0, 0), 1)
    for v in range((y // step + 1) * step, y + s, step):
        cv2.line(c, (0, (v - y) * z), (s * z, (v - y) * z), (255, 0, 255), 1)
        cv2.putText(c, str(v), (2, (v - y) * z - 2), 0, 0.42, (0, 0, 0), 1)
    return c


if __name__ == "__main__":
    t = []
    for a in sys.argv[1:]:
        p, x, y, s = map(int, a.split(","))
        t.append(
            cv2.resize(
                g(cv2.imread(f"out/bald{p}.png"), x, y, s, 2),
                (900, 900),
                interpolation=cv2.INTER_AREA,
            )
        )
    while len(t) % 2:
        t.append(t[-1] * 0)
    cv2.imwrite("o.jpg", np.vstack([np.hstack(t[i : i + 2]) for i in range(0, len(t), 2)]))
