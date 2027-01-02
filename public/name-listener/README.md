Hears the speech sounds in a child's name, on the family's own device, for `src/nameSound/`.

- `encoder.onnx`, `decoder.onnx`, `joiner.onnx`, `tokens.txt`: the free (Apache 2.0) model
  `sherpa-onnx-kws-zipformer-zh-en-3M-2025-12-20` from the `kws-models` release of
  github.com/k2-fsa/sherpa-onnx.
- `ort.wasm.min.js`, `ort-wasm.*` (its `ort-wasm-simd-threaded`): onnxruntime-web 1.31.1
  (MIT), which runs it.
