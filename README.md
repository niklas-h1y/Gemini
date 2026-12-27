# Gemini

A mobile-friendly browser chat UI branded Gemini, powered by the SmolLM2 360M model and Hugging Face Transformers.js. Model loading and inference run in a dedicated Web Worker using CPU/WASM.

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
- **Model:** [onnx-community/SmolLM2-360M-Instruct-ONNX](https://huggingface.co/onnx-community/SmolLM2-360M-Instruct-ONNX)
- **Quantization:** 4-bit
- **Execution:** CPU/WASM only, in a dedicated Web Worker (no WebGPU)
- **Model files:** downloaded from Hugging Face on first use and cached by the browser

SmolLM2 360M has 360 million parameters, down from Qwen3's 600 million, and its 4-bit ONNX weights are approximately 386 MB. It is a smaller instruction-tuned model intended for lightweight on-device use. Generation is capped at 300 new tokens and receives only the system prompt plus the latest two user/assistant pairs to bound KV-cache growth. Performance depends on your device and browser memory limits. An internet connection is required for the initial download.

SmolLM2 360M is distributed under the Apache 2.0 license. See the model card for details.

## Notes

- The model and conversation run client-side; there is no inference server or API key.
- The system prompt is fetched from `systemprompt.txt`; runtime placeholder values are substituted in memory only.
- Any external tools described by the prompt are not automatically available: tool execution requires separate integrations.
