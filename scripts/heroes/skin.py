import cv2, numpy as np, sys
from scipy import ndimage as ni
from dino import AT, TEACHER, put, poly, SK, smooth

# points inside each patch of the hero's skin, beside the head
SEEDS = {
    1: [(462, 726), (481, 822), (651, 705), (439, 1016), (581, 980)],
    2: [(462, 730), (461, 879), (592, 795), (648, 752)],
    3: [(391, 724), (357, 826), (555, 747), (341, 1013)],
    4: [(462, 728), (466, 837), (355, 1028), (520, 1023)],
    5: [(462, 730), (411, 876), (567, 852)],
    6: [(429, 727), (418, 811), (561, 778), (281, 969), (435, 986)],
    7: [(462, 728), (488, 814), (616, 754), (426, 1014), (508, 1011)],
    8: [(452, 738), (416, 838), (640, 811), (430, 1010), (502, 1008)],
}
BOX = {
    2: [(200, 620), (700, 620), (700, 935), (560, 960), (530, 945), (200, 945)]
}  # keep the table and chair out
# Skin that color alone gets wrong, traced: beside warm wood and pink straps.
ADD = {
    2: [
        [
            (444, 1059),
            (522, 1083),
            (522, 1136),
            (512, 1143),
            (495, 1148),
            (475, 1149),
            (462, 1145),
            (457, 1123),
            (452, 1100),
            (448, 1080),
        ],
        [
            (573, 1101),
            (632, 1121),
            (632, 1122),
            (622, 1123),
            (608, 1125),
            (592, 1123),
            (580, 1115),
            (574, 1110),
        ],
    ],
    3: [[(454, 973), (468, 968), (466, 985), (462, 1000), (459, 998), (455, 985)]],
}
OUT = {
    2: [[(400, 1040), (720, 1040), (720, 1200), (400, 1200)]],
    5: [[(545, 733), (650, 733), (665, 802), (563, 799), (556, 789), (553, 765)]],  # the sandbox
    3: [
        [
            (550, 700),
            (585, 700),
            (583, 726),
            (576, 729),
            (569, 735),
            (571, 728),
            (572, 721),
            (567, 718),
            (562, 719),
            (556, 724),
            (549, 731),
        ],
        [
            (440, 972),
            (433, 985),
            (433, 998),
            (440, 1004),
            (440, 1022),
            (430, 1040),
            (470, 1040),
            (470, 960),
        ],
    ],
}
MOUTH = [
    (459, 652),
    (498, 650),
    (535, 645),
    (530, 668),
    (518, 684),
    (497, 692),
    (478, 686),
    (466, 670),
]
TONES = ["fcdeca", "f4cbaa", "e6b282", "d99871", "a46848", "74482f"]


def inside(a, near, reach):
    """The open mouth: all that differs from the skin around it, ink line included."""
    L = cv2.cvtColor(a.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    far = ni.binary_dilation(near, iterations=reach)
    ring = far & ~ni.binary_dilation(near, iterations=reach // 2)
    d = np.linalg.norm(L - np.median(L[ring], 0), axis=-1)
    lab, _ = ni.label((d > 20) & far)
    n = np.bincount(lab[near & (lab > 0)]).argmax()
    return ni.binary_erosion(ni.binary_fill_holes(lab == n))


def skinmask(p, a):
    h, s, v = [c.astype(int) for c in cv2.split(cv2.cvtColor(a, cv2.COLOR_BGR2HSV))]
    m = ni.binary_opening(((h <= 15) | (h >= 172)) & (s > 85) & (s < 200) & (v > 115))
    wide = ((h <= 16) | (h >= 168)) & (s > 60) & (s < 225) & (v > 95)
    if p in BOX:
        m &= poly(np.array(BOX[p], float), m.shape) | poly(
            np.array([(150, 200), (780, 200), (780, 740), (150, 740)], float), m.shape
        )
    mouth = inside(a, poly(put(np.array(MOUTH, float), AT[p]), m.shape), int(16 * AT[p][0]))
    m &= ~mouth
    wide &= ~mouth
    past = (
        poly(
            put(
                np.array(
                    [
                        (650, 470),
                        (1000, 470),
                        (1000, 690),
                        (600, 690),
                        (628, 648),
                        (642, 622),
                        (650, 590),
                    ],
                    float,
                ),
                AT[p],
            ),
            m.shape,
        )
        if p not in (1, 2)
        else np.zeros(m.shape, bool)
    )
    past |= poly(
        np.array(
            {
                3: [
                    (586, 540),
                    (700, 540),
                    (700, 700),
                    (600, 700),
                    (585, 712),
                    (566, 717),
                    (548, 700),
                    (562, 640),
                ],
                8: TEACHER,
            }.get(p, [(0, 0), (1, 0), (0, 1)]),
            float,
        ),
        m.shape,
    )
    m &= ~past
    wide &= ~past
    lab, n = ni.label(m)
    keep = set()
    for q in [(470, 430), (272, 640), (632, 600), (640, 585)]:
        x, y = put(np.array(q, float), AT[p]).astype(int)
        keep |= set(np.unique(lab[y - 6 : y + 7, x - 6 : x + 7]))
    for x, y in SEEDS[p]:
        keep |= set(np.unique(lab[y - 7 : y + 8, x - 7 : x + 8]))
    keep.discard(0)
    k = np.isin(lab, list(keep))
    f = ni.binary_dilation(k, iterations=2) & wide | k  # out to the ink line
    f = ni.binary_closing(f)
    shape = lambda d: np.any(
        [poly(np.array(q, float), m.shape) for q in d.get(p, [[(0, 0), (1, 0), (0, 1)]])], 0
    )
    f = f & ~shape(OUT) | shape(ADD)
    return cv2.GaussianBlur(f.astype(np.float32), (0, 0), 0.9)


def recolor(a, m, tone, base, warm=0):
    L = cv2.cvtColor(a.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    t = np.float32([[[int(tone[i : i + 2], 16) / 255 for i in (4, 2, 0)]]])
    T = cv2.cvtColor(t, cv2.COLOR_BGR2LAB)[0, 0]
    B = cv2.cvtColor(np.float32([[base / 255]]), cv2.COLOR_BGR2LAB)[0, 0]
    d = L - B
    k = np.interp(T[0], [35, B[0], 90], [0.85, 1, 0.72]).astype(np.float32)
    N = T + d * [k, 0.85, 0.7 if T[0] > B[0] else 0.9]
    if warm and T[0] > B[0]:
        # brown shade would turn gray on fair skin: there it is rosier than the light
        low = np.clip(-d[..., 0], 0, 14)
        N[..., 1] = np.maximum(N[..., 1], T[1]) + low * warm * 0.7
        N[..., 2] = np.maximum(N[..., 2], T[2]) + low * warm
    o = cv2.cvtColor(
        (L + (N.astype(np.float32) - L) * m[..., None]).astype(np.float32), cv2.COLOR_LAB2BGR
    )
    return (o * 255).clip(0, 255)


if __name__ == "__main__":
    t = []
    for p in range(1, 9):
        a = cv2.imread(f"out/bald{p}.png")
        m = skinmask(p, a)
        cv2.imwrite(f"out/skin{p}.png", (m * 255).astype(np.uint8))
        x, y = put(np.array((490.0, 430.0)), AT[p]).astype(int)
        base = np.median(a[y - 15 : y + 15, x - 15 : x + 15].reshape(-1, 3), 0)
        t.append(recolor(a, m, TONES[[0, 5, 1, 2, 4, 0, 5, 1][p - 1]], base).astype(np.uint8))
    g = np.vstack([np.hstack(t[:4]), np.hstack(t[4:])])
    cv2.imwrite("o.png", cv2.resize(g, None, fx=0.41, fy=0.41, interpolation=cv2.INTER_AREA))
