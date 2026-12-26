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
# The order outlineModel.ts's `layers` reads them in: each layer's weight, then its bias.
order = ['block_1.conv1', 'block_1.conv2', 'block_2.conv1', 'block_2.conv2',
         'dblock_3.denselayer1.conv1', 'dblock_3.denselayer1.conv2', 'side_1.conv', 'pre_dense_3.conv',
         'up_block_1.features.0', 'up_block_1.features.2', 'up_block_2.features.0', 'up_block_2.features.2',
         'up_block_3.features.0', 'up_block_3.features.2', 'up_block_3.features.3', 'up_block_3.features.5',
         'block_cat.DWconv1', 'block_cat.DWconv2']
assert list(weights) == [f'{name}.{part}' for name in order for part in ('weight', 'bias')], list(weights)
numbers = np.concatenate([tensor.numpy().ravel() for tensor in weights.values()])
encoded = base64.b64encode(numbers.astype('<f2').tobytes()).decode()
out = Path(__file__).resolve().parents[2] / 'src/print/outlineWeights.ts'
license_text = (Path(__file__).parent / 'TEED-LICENSE').read_text().strip()
out.write_text(
    '// Made by scripts/outline-model/export.py from TEED (github.com/xavysp/TEED):\n'
    '// the outline finder\'s trained numbers, shared under this license:\n//\n'
    + ''.join(f'// {line}'.rstrip() + '\n' for line in license_text.splitlines())
    + f'export const outlineWeights =\n  \'{encoded}\';\n'
)
print(len(numbers), 'numbers,', len(encoded) // 1024, 'KB')
