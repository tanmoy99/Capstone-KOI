# Using a Local LLM (Llama) with the IIM Chatbot

You asked: *"If I want to train an LLM and use it in this chatbot, like Llama — how?"*

There are two different things people mean by "train an LLM," and for this project you
almost certainly want the **first** one.

## Option A — Ground a base Llama with IIM's knowledge (RAG) — recommended

You do **not** retrain the model. You keep a normal Llama (e.g. `llama3`) and feed it IIM's
information at chat time. The prototype already does this: `knowledge.js` is the knowledge
source, and `SYSTEM_PROMPT` in `app.js` tells the model to answer only from that context.

This is the right call for a capstone MVP because:
- No GPU/Colab bill, no training data to label.
- Answers stay grounded in IIM's real policies (less hallucination).
- You can update knowledge by editing `knowledge.js` — no retraining.

### Run it locally with Ollama (free, open source)

1. Install Ollama from https://ollama.com and start it.
2. Pull a Llama model:
   ```
   ollama pull llama3
   ```
   (or `llama3.1`, `llama3.2`, `mistral`, etc.)
3. Ollama exposes an **OpenAI-compatible** API at `http://localhost:11434/v1`.
4. Open the chatbot (`chatbot/index.html`) → **⚙ Settings** →
   Provider: **Local (Ollama / llama.cpp)**, Base URL `http://localhost:11434/v1`,
   Model `llama3`, leave API Key blank → Save.
5. Chat. The bot now routes questions through your local Llama, grounded by the IIM prompt,
   and falls back to the offline engine if the model call fails.

### Going further: real RAG (documents, not just the prompt)

For a stronger demo, put IIM's docs (certification handbooks, FAQ, event pages) into a
vector store and retrieve the top chunks per question, then send them to Llama. Minimal stack:
- Embeddings: `nomic-embed-text` via Ollama, or OpenAI embeddings.
- Vector store: Chroma / FAISS / pgvector (needs Python or a small Node service).
- At query time: retrieve → inject into the prompt → call Llama.

This needs a small backend (Python/Node). For the MVP, the in-prompt knowledge base is enough.

## Option B — Fine-tune Llama on IIM data (actual "training")

Use this only if you need the model's *style/behaviour* to change (e.g., always reply as an
IIM officer in a specific tone). Fine-tuning teaches patterns; it does **not** reliably store
facts — RAG is still better for factual Q&A.

### What you need
- A dataset of input → ideal IIM answer pairs (20–500+ examples). Start from the
  `chatbot/test-scenarios.md` Q&A and expand.
- A training environment: Google Colab (free GPU) or a local GPU.
- A fine-tuning method: **LoRA / QLoRA** via [Unsloth](https://github.com/unslothai/unsloth)
  or Hugging Face `trl` (PEFT). Full fine-tunes are unnecessary for 7–8B models.

### Sketch (Unsloth + Llama-3-8B, Colab)
```python
from unsloth import FastLanguageModel
from trl import SFTTrainer
from datasets import load_dataset

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name = "unsloth/llama-3-8b-bnb-4bit",
    load_in_4bit = True, max_seq_length = 2048)
model = FastLanguageModel.get_peft_model(model, r = 16, lora_alpha = 16,
    target_modules = ["q_proj","k_proj","v_proj","o_proj"], lora_dropout = 0.05)

data = load_dataset("json", data_files="iim_qa.jsonl")["train"]
trainer = SFTTrainer(model = model, tokenizer = tokenizer, train_dataset = data,
    dataset_text_field = "text", max_seq_length = 2048,
    per_device_train_batch_size = 2, num_train_epochs = 3)
trainer.train()
model.save_pretrained("iim-llama-lora")

# then: ollama create iim-llama -f Modelfile   (FROM ./iim-llama-lora)
# and point the chatbot Settings at model "iim-llama"
```
`iim_qa.jsonl` format: one JSON per line with a `text` field like
`"<|user|>What is CDPO?<|assistant|>The Certified Data Protection Officer (CDPO) is IIM's credential for…"`.

### Governance caveats (put these in the report)
- A fine-tuned model can still invent fees/dates → keep a human-escort/disclaimer.
- Keep PII out of training data.
- LoRA adapters are small and swappable; keep the base model unchanged for safety.
- Track model version + dataset version for auditability.

## Recommendation for this capstone
Ship **Option A (local Llama via Ollama + in-prompt knowledge)** as the demonstrable MVP.
Mention **Option B** as the future enhancement with the LoRA recipe above. This satisfies the
brief's "open source AI tools" requirement and is fully runnable on a laptop.
