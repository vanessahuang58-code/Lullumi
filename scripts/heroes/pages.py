"""Pages as the app lays them over each other, from the exported pieces."""

from pathlib import Path
import json, sys, cv2, numpy as np, math
from skin import TONES

ROOT = str(Path(__file__).parents[2])
R = ROOT
HC = ["black", "dark", "light", "red", "blonde"]


def load(ID):
    return json.load(open(f"{R}/src/heroes/books/{ID}.json")), f"{R}/assets/heroes/{ID}"


def page(bk, p, hair, color, skin, outfit, specs):
    J, D = bk
    P = J["pages"][p - 1]
    n = f"{p:02d}"
    a = cv2.imread(f"{D}/page-{n}.webp").astype(np.float32)

    def lay(name, b, head=None):
        nonlocal a
        k = cv2.imread(f"{D}/{name}.webp", -1).astype(np.float32)
        if k.shape[2] == 3:
            k = np.dstack([k, np.full(k.shape[:2], 255, np.float32)])
        k[..., :3] *= k[..., 3:] / 255
        A, B, X, Y = head or (1, 0, 0, 0)
        M = np.float32([[A, B, A * b[0] + B * b[1] + X], [-B, A, A * b[1] - B * b[0] + Y]])
        w = cv2.warpAffine(k, M, a.shape[1::-1], flags=cv2.INTER_LINEAR)
        if head and P.get("mirrored"):
            w = w[:, ::-1]
        a = a * (1 - w[..., 3:] / 255) + w[..., :3]

    lay(f"skin-{n}-{skin}", P["skin"])
    two = outfit and "outfit" in P
    if two:
        lay(f"outfit-{n}", P["outfit"])
        if "bare" in P:
            lay(f"bare-{n}-{skin}", P["bare"])
    bk_ = P["back"].get(hair)
    c = HC[color]
    if bk_:
        i = 1 if two and len(bk_) > 1 else 0
        lay(f"back-{n}-{i}-{hair}-{c}", bk_[i])
    if specs:
        lay("glasses", J["glasses"], P["head"])
    if hair in J["hair"]:
        lay(f"hair-{hair}-{c}", J["hair"][hair], P["head"])
    if "near" in P:
        lay(f"near-{n}", P["near"])
    if "hand" in P:
        lay(f"hand-{n}-{skin}", P["hand"])
    return a.clip(0, 255).astype(np.uint8)


if __name__ == "__main__":
    bk = load(sys.argv[1])
    N = len(bk[0]["pages"])
    looks = eval(sys.argv[2])
    S = int(sys.argv[3]) if len(sys.argv) > 3 else 480
    ps = eval(sys.argv[4]) if len(sys.argv) > 4 else range(1, N + 1)
    cells = [
        cv2.resize(page(bk, p, *l), (S, S), interpolation=cv2.INTER_AREA) for l in looks for p in ps
    ]
    w = 4
    while len(cells) % w:
        cells.append(np.zeros((S, S, 3), np.uint8))
    cv2.imwrite("o.jpg", np.vstack([np.hstack(cells[i : i + w]) for i in range(0, len(cells), w)]))
