"""Turns Google's "magic touch" cutting model into the two files the app reads.

The model (Apache 2.0) finds the thing someone colored over in a photo. The app
runs it on the family's own device (src/toy/cutter.ts), because Google's own
runner reports its use to Google, and nothing about a child's photo may leave
the device. To make the files again:

    curl -o magic_touch.tflite https://storage.googleapis.com/mediapipe-models/interactive_segmenter/magic_touch/float32/1/magic_touch.tflite
    pip install tflite numpy
    python scripts/toy-cutter/convert.py magic_touch.tflite public/toy-cutter

steps.json lists the model's steps in order. weights.bin holds its numbers, as
16-bit floats, one array after another, in the order the steps name them.
"""

import json
import sys
from pathlib import Path

import tflite

ACTIVATIONS = {0: None, 1: "relu", 3: "relu6"}


def main(model_path: str, out: str) -> None:
    model = tflite.Model.GetRootAsModel(Path(model_path).read_bytes(), 0)
    graph = model.Subgraphs(0)
    names = {v: k for k, v in vars(tflite.BuiltinOperator).items() if isinstance(v, int)}
    shape = lambda t: [int(n) for n in graph.Tensors(t).ShapeAsNumpy()]
    stored = {}  # A weight's id once widened to 32 bits -> the 16-bit one it came from.
    weights, chunks, offset, steps = {}, [], 0, []

    def weight(t: int) -> int:
        nonlocal offset
        if t not in weights:
            data = model.Buffers(graph.Tensors(stored[t]).Buffer()).DataAsNumpy().tobytes()
            weights[t] = {"shape": shape(t), "from": offset}
            chunks.append(data)
            offset += len(data) // 2
        return t

    for i in range(graph.OperatorsLength()):
        op = graph.Operators(i)
        code = model.OperatorCodes(op.OpcodeIndex())
        kind = names[max(code.BuiltinCode(), code.DeprecatedBuiltinCode())]
        inputs = [op.Inputs(j) for j in range(op.InputsLength())]
        if kind == "DEQUANTIZE":
            stored[op.Outputs(0)] = inputs[0]
            continue
        step = {"do": kind, "in": inputs, "out": op.Outputs(0)}
        raw = op.BuiltinOptions()
        if kind in ("CONV_2D", "DEPTHWISE_CONV_2D"):
            options = tflite.Conv2DOptions() if kind == "CONV_2D" else tflite.DepthwiseConv2DOptions()
            options.Init(raw.Bytes, raw.Pos)
            step["in"] = [inputs[0], weight(inputs[1]), weight(inputs[2])]
            step["stride"] = options.StrideH()
            step["act"] = ACTIVATIONS[options.FusedActivationFunction()]
        elif kind == "RESIZE_BILINEAR":
            step["in"] = inputs[:1]
            step["size"] = shape(op.Outputs(0))[1:3]
        elif kind == "MEAN":
            step["in"] = inputs[:1]
        elif kind not in ("ADD", "MUL", "LOGISTIC", "CONCATENATION"):
            raise ValueError(f"{kind} is new: teach src/toy/cutter.ts to do it")
        steps.append(step)

    folder = Path(out)
    (folder / "weights.bin").write_bytes(b"".join(chunks))
    plan = {"input": graph.Inputs(0), "output": graph.Outputs(0), "weights": weights, "steps": steps}
    (folder / "steps.json").write_text(json.dumps(plan, separators=(",", ":")))


if __name__ == "__main__":
    main(*sys.argv[1:])
