"""
Writes src/print/outlineWeights.ts: the trained numbers of TEED, the free
outline finder (MIT license, Xavier Soria Poma, github.com/xavysp/TEED), that
turns a painting into coloring-page outlines. Stored as 16-bit numbers in
base64, about 160 KB, in the order src/print/outlineModel.ts reads them.

Run once with torch installed:
  git clone https://github.com/xavysp/TEED   (made from commit 40fa4b1)
  python scripts/outline-model/export.py TEED/checkpoints/BIPED/5/5_model.pth
"""
import base64, sys
from pathlib import Path

import numpy as np
import torch

weights = torch.load(sys.argv[1], map_location='cpu', weights_only=True)
numbers = np.concatenate([tensor.numpy().ravel() for tensor in weights.values()])
encoded = base64.b64encode(numbers.astype('<f2').tobytes()).decode()
out = Path(__file__).resolve().parents[2] / 'src/print/outlineWeights.ts'
out.write_text(
    '// Made by scripts/outline-model/export.py from TEED (MIT, Xavier Soria Poma,\n'
    '// github.com/xavysp/TEED): the outline finder\'s trained numbers.\n'
    f'export const outlineWeights =\n  \'{encoded}\';\n'
)
print(len(numbers), 'numbers,', len(encoded) // 1024, 'KB')
