# Qwen3

A browser-based chat UI powered by the Qwen3 0.6B model and Hugging Face Transformers.js. Inference runs locally in the browser using WebGPU where supported, with a WASM fallback.

## Run locally

Serve the repository over HTTP (opening `index.html` directly as a `file://` URL will prevent the system prompt from loading).

With Python installed:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

The app loads `systemprompt.txt` as-is and substitutes the current date, local time, and optional location in memory only. **The source system prompt is not modified.**

## Model and runtime

- **Runtime:** [Transformers.js](https://huggingface.co/docs/transformers.js)
- **Model:** [onnx-community/Qwen3-0.6B-ONNX](https://huggingface.co/onnx-community/Qwen3-0.6B-ONNX)
- **Quantization:** 4-bit
- **Execution:** WebGPU where supported; WASM otherwise
- **Model files:** downloaded from Hugging Face on first use and cached by the browser

The model is much smaller than the previous Gemma 3 1B model, but it is still a substantial download for a phone. Performance depends on your device's memory and browser support. An internet connection is required for the initial download.

Qwen3 0.6B is distributed under the Apache 2.0 license. See the model card for details.

## Notes

- The model and conversation run client-side; there is no inference server or API key.
- The system prompt is fetched from `systemprompt.txt`; runtime placeholder values are substituted in memory only.
- Any external tools described by the prompt are not automatically available: tool execution requires separate integrations.
