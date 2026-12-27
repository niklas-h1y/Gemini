import { pipeline, TextStreamer, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0-next.1';

const MODEL_ID = 'onnx-community/SmolLM2-360M-Instruct-ONNX';
let generator = null;
env.allowLocalModels = false;
env.useBrowserCache = true;
env.backends.onnx.wasm.numThreads = 1;

self.addEventListener('message', async (event) => {
  const data = event.data || {};
  try {
    if (data.type === 'init' || data.type === 'load') {
      if (generator) {
        self.postMessage({ type: 'ready' });
        return;
      }
      const progress_callback = (info) => {
        if (info.status === 'progress' && Number.isFinite(info.progress)) {
          const pct = Math.round(info.progress);
          self.postMessage({
            type: 'progress',
            value: 8 + pct * 0.88,
            title: 'Downloading SmolLM2…',
            detail: (info.file || 'Model files') + ' · ' + pct + '%'
          });
        } else if (info.status === 'done') {
          self.postMessage({ type: 'progress', value: 96, title: 'Preparing SmolLM2…', detail: info.file || 'Almost ready' });
        }
      };
      self.postMessage({ type: 'progress', value: 8, title: 'Downloading SmolLM2…', detail: 'CPU/WASM · 8-bit quantization' });
      generator = await pipeline('text-generation', MODEL_ID, {
        device: 'wasm',
        dtype: 'q8',
        progress_callback
      });
      self.postMessage({ type: 'ready' });
    } else if (data.type === 'generate') {
      if (!generator) throw new Error('The model is not loaded.');
      const messages = Array.isArray(data.messages) ? data.messages : [];
      const system = messages.find(message => message.role === 'system');
      const recent = messages.filter(message => message.role !== 'system').slice(-4);
      self.postMessage({ type: 'stream-start' });
      const streamer = new TextStreamer(generator.tokenizer, {
        skip_prompt: true,
        skip_special_tokens: true,
        callback_function: (text) => {
          if (text) self.postMessage({ type: 'token', text });
        }
      });
      const output = await generator([
        ...(system ? [system] : []),
        ...recent
      ], {
        max_new_tokens: 300,
        do_sample: false,
        repetition_penalty: 1.08,
        streamer
      });
      const generated = output?.[0]?.generated_text;
      const last = Array.isArray(generated) ? generated[generated.length - 1] : generated;
      const answer = (typeof last === 'string' ? last : last?.content || '').trim() || 'I couldn’t generate a response. Please try again.';
      self.postMessage({ type: 'response', text: answer });
    }
  } catch (error) {
    self.postMessage({ type: 'error', message: error?.message || String(error) });
  }
});
