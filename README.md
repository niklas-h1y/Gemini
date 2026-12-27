# Gemini

A browser-based chat UI powered by Google's Gemma 3 1B Instruct model and Hugging Face Transformers.js. Inference runs locally in the browser using WebGPU when available, with a WASM fallback.

## Run locally

The app must be served over HTTP (opening `index.html` directly as a `file://` URL will prevent the system prompt from loading).

With Python installed:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

The app loads `systemprompt.txt` from the same directory and applies the current date, local time, and optional location at runtime. **The source system prompt is not modified.** The optional location field is stored in this browser's local storage.

## Model and runtime

- **Runtime:** [Transformers.js](https://huggingface.co/docs/transformers.js)
- **Model:** [onnx-community/gemma-3-1b-it-ONNX](https://huggingface.co/onnx-community/gemma-3-1b-it-ONNX)
- **Quantization:** 4-bit (q4)
- **Execution:** WebGPU where supported; WASM otherwise
- **Model files:** downloaded from Hugging Face on first use and cached by the browser

An internet connection is required to load the Transformers.js module and download model files. The first model download can be large and may take several minutes. Subsequent visits can use the browser cache.

Gemma is distributed under Google's Gemma terms. Review the model card and license before deploying or redistributing the app.

## Notes

- The model and conversation run client-side; there is no inference server or API key.
- The system prompt is fetched as-is from `systemprompt.txt`. Runtime placeholder values are substituted in memory only.
- Any external tools described by the prompt are not automatically available: tool execution requires separate integrations.
