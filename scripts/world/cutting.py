"""What both cut-out scripts here share. Pictures are arrays from 0 to 1."""

import cv2
import numpy as np


def blur(a, s):
    return cv2.GaussianBlur(a.astype(np.float32), (0, 0), s)


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def clean(color, alpha):
    """`color` with its edges repainted from just inside, so no old sky rides along."""
    solid = (cv2.erode((alpha > 0.97).astype(np.uint8), np.ones((3, 3))) > 0).astype(np.float32)
    weight = blur(solid, 1.5)
    near = blur(color * solid[..., None], 1.5) / np.maximum(weight, 1e-3)[..., None]
    return np.where(((solid == 0) & (weight > 0.02))[..., None], near, color)
