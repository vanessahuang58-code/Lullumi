import torch, numpy as np, cv2
import os

torch.set_num_threads(int(os.environ.get("OMP_NUM_THREADS", "4")))
_m = None


def lama(img, mask, pad=8):
    """img HxWx3 uint8 BGR, mask HxW bool; fills mask."""
    global _m
    if _m is None:
        _m = torch.jit.load(os.environ.get("LAMA", "big-lama.pt"), map_location="cpu").eval()
    ys, xs = np.where(mask)
    m = 180
    y0, y1, x0, x1 = (
        max(0, ys.min() - m),
        min(img.shape[0], ys.max() + m),
        max(0, xs.min() - m),
        min(img.shape[1], xs.max() + m),
    )
    c = img[y0:y1, x0:x1]
    k = mask[y0:y1, x0:x1]
    H, W = c.shape[:2]
    ph, pw = (-H) % 8, (-W) % 8
    c2 = cv2.copyMakeBorder(c, 0, ph, 0, pw, cv2.BORDER_REFLECT)
    k2 = cv2.copyMakeBorder(k.astype(np.uint8), 0, ph, 0, pw, cv2.BORDER_REFLECT)
    with torch.no_grad():
        o = _m(
            torch.from_numpy(c2[..., ::-1].copy()).float().permute(2, 0, 1)[None] / 255,
            torch.from_numpy(k2).float()[None, None],
        )
    o = (o[0].permute(1, 2, 0).numpy() * 255).clip(0, 255).astype(np.uint8)[:H, :W, ::-1]
    a = cv2.GaussianBlur(k.astype(np.float32), (0, 0), 1.2)[..., None]
    a = np.maximum(a, k[..., None])
    r = img.copy()
    r[y0:y1, x0:x1] = (o * a + c * (1 - a)).astype(np.uint8)
    return r
