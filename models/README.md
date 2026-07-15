# Two Chatbot Models — Comparison & How to Run

You now have **two models** of the IIM chatbot so you can compare approaches for the report.

| | Model A — Intent (rule-based) | Model B — LLM + RAG |
|---|-------------------------------|----------------------|
| Folder | `models/intent-based/` | `models/llm-based/` |
| Engine | Offline keyword/intent scorer (`engine.js`) | Local Llama via Ollama, grounded by retrieval (`rag.js`) |
| Needs internet/key? | No | Yes (local Ollama, no key) |
| Knowledge source | `knowledge.js` intents | `rag.js` passage corpus, retrieved per query |
| Strength | Deterministic, transparent, private, instant | Natural language, handles paraphrase, scalable KB |
| Weakness | Rigid phrasing, manual tuning | Needs local model running; can drift if mis-grounded |
| Fallback | Human escalation on low confidence | Same + offline engine fallback |

## Run Model A (Intent)
Open `models/intent-based/index.html`. Works fully offline.

## Run Model B (LLM + RAG)
1. Install Ollama (https://ollama.com) and pull a model:
   ```
   ollama pull llama3
   ```
2. Open `models/llm-based/index.html`.
3. It defaults to **Local (Ollama)** at `http://localhost:11434/v1`, model `llama3`.
   If Ollama isn't running, it transparently falls back to the offline engine.
4. Ask questions — the bot retrieves the top-3 IIM knowledge passages and sends them
   to Llama with the user question.

## Suggested comparison test (use `chatbot/test-scenarios.md`)
Run the same 15 scenarios through **both** models and score:
- Accuracy, relevance, containment, usability, consistency.
- Note where Model B handles phrasing Model A misses, and where Model A is more reliable.

## Recommendation for the report
Present Model A as the deployable MVP (zero cost, private, maintainable) and Model B as the
AI-upgraded pathway (natural language + easy KB growth via `rag.js`). Both share the same UI,
personas, feedback, and escalation logic, so the comparison is clean.
