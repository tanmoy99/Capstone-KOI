# IIM AI Chatbot MVP

A self-contained, browser-based AI chatbot prototype for the **Institute of Information Management (IIM)**,
built for the capstone consulting project (Objective 1–3: analyse → design → build/test).

## What's in this repo

| Path | Purpose |
|------|---------|
| `PLAN.md` | **Total project plan** — objectives, scope, personas, phases, timeline, tech eval, risks, governance |
| `chatbot/` | Original working prototype (intent-based; optional cloud/local LLM) |
| `models/intent-based/` | **Model A** — offline rule/intent chatbot (copy) |
| `models/llm-based/` | **Model B** — LLM + RAG chatbot (local Llama via Ollama) |
| `models/README.md` | Side-by-side comparison of both models + run steps |
| `chatbot/test-scenarios.md` | 15 test scripts + evaluation scorecard |
| `docs/draft-report.md` | Draft/final report skeleton |

## How to run

1. Open `chatbot/index.html` in any modern browser (double-click it).
2. Try a persona from the sidebar, or type a question like:
   - "What certifications do you offer?"
   - "Tell me about CDPO"
   - "How do I get certified?"
   - "How do I become a member?"
   - "Speak to a person"
3. Rate answers with 👍/👎; the bot escalates uncertain cases to IIM staff.

### Optional: LLM-enhanced answers
Open **⚙ Settings** and pick a provider:
- **Local (Ollama / llama.cpp)** — run a Llama model on your own machine, no API key. See `docs/local-llm.md`.
- **OpenAI (cloud)** — paste an API key + model.

Answers route through the LLM with the IIM knowledge context; the offline engine is the fallback.
For production, put the key behind a server-side proxy (see report §5.5). To actually *train* a model
(fine-tune Llama) vs just ground it (RAG), read `docs/local-llm.md`.

## Two models (for comparison)

You have **Model A (intent/rule-based)** at `models/intent-based/` and **Model B (LLM + RAG)** at
`models/llm-based/`. Both share the same UI, personas, feedback, and escalation. See
`models/README.md` for how to run and compare them on the 15 test scenarios.

## Plan summary

- **Phase 1 (Design & Prototype):** stakeholder/persona analysis, touchpoint map, competitor scan,
  use-case & conversation design, tech evaluation.
- **Phase 2 (Implement & Test):** build the MVP, configure KB/fallback/escalation, run 15 scenarios,
  document testing, limitations, governance, and a recommended rollout path.

See `PLAN.md` for the full 8-week timeline and success criteria (accuracy ≥ 85%, containment ≥ 80%,
usability ≥ 90%).

## Notes
- The MVP is intentionally **knowledge-grounded** (no invented fees/dates) and defers official
  figures to a human, reducing hallucination risk.
- No personal data is stored client-side; escalations are logged to `localStorage` for demo only.
