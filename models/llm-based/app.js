/* IIM Chatbot — UI, conversation flow, feedback, optional LLM */
(function () {
  const KB = window.IIM_KB;
  const Engine = window.IIM_Engine;

  const els = {
    messages: document.getElementById("messages"),
    form: document.getElementById("chat-form"),
    input: document.getElementById("chat-input"),
    typing: document.getElementById("typing"),
    persona: document.getElementById("persona-select"),
    personaHint: document.getElementById("persona-hint"),
    topicChips: document.getElementById("topic-chips"),
    about: document.getElementById("about-text"),
    feedbackStats: document.getElementById("feedback-stats"),
    settingsBtn: document.getElementById("settings-btn"),
    settingsDialog: document.getElementById("settings-dialog"),
    settingsClose: document.getElementById("settings-close"),
    settingsSave: document.getElementById("settings-save"),
    llmKey: document.getElementById("llm-key"),
    llmModel: document.getElementById("llm-model"),
    llmProvider: document.getElementById("llm-provider"),
    llmBase: document.getElementById("llm-base"),
    providerHint: document.getElementById("provider-hint"),
  };

  const PROVIDER_DEFAULTS = {
    openai: { base: "https://api.openai.com/v1", model: "gpt-4o-mini", hint: "Cloud LLM. Needs an API key." },
    local: { base: "http://localhost:11434/v1", model: "llama3", hint: "Runs on your machine via Ollama. No key needed. Start with: ollama run llama3" },
  };

  const state = {
    llm: { enabled: true, key: "", model: "llama3", provider: "local", base: "http://localhost:11434/v1" },
    feedback: { up: 0, down: 0 },
  };

  const SYSTEM_PROMPT =
    "You are the IIM (Institute of Information Management) AI assistant, powered by retrieval-augmented generation. " +
    "IIM is an Australian NGO and certification body for data and information management. " +
    "It offers CDPO (Certified Data Protection Officer) and CIM® (Certified Information Manager) certifications, " +
    "membership, training, events, and advisory services. " +
    "Below are retrieved IIM knowledge passages. Answer concisely and accurately using ONLY these passages and the " +
    "user's question. If the passages do not contain the answer, say you are unsure and direct the user to contact " +
    "IIM at info@iim-africa.org or +61 451 109 163. Do NOT give legal or compliance advice and do NOT invent fees or dates.";

  function init() {
    els.about.textContent =
      KB.org.name + " — " + KB.org.city + ", " + KB.org.country + ". " +
      "A global authority and certification body for data and information management.";

    KB.personas.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.label;
      els.persona.appendChild(opt);
    });

    KB.suggestedTopics.forEach((t) => {
      const chip = document.createElement("button");
      chip.className = "chip";
      chip.type = "button";
      chip.textContent = t;
      chip.addEventListener("click", () => sendUserMessage(t));
      els.topicChips.appendChild(chip);
    });

    els.persona.addEventListener("change", onPersonaChange);
    els.form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendUserMessage(els.input.value);
    });

    els.settingsBtn.addEventListener("click", openSettings);
    els.settingsClose.addEventListener("click", closeSettings);
    els.settingsSave.addEventListener("click", saveSettings);
    els.settingsDialog.addEventListener("click", (e) => {
      if (e.target === els.settingsDialog) closeSettings();
    });
    els.llmProvider.addEventListener("change", applyProviderDefaults);

    updateFeedbackStats();
    const greeting =
      "Hello! I'm the IIM AI assistant (LLM + RAG model). I retrieve IIM's knowledge and answer using a " +
      "local language model, with a built-in fallback. Ask about certifications (CDPO, CIM®), membership, " +
      "training, events, or advisory services.";
    botSay(greeting, KB.suggestedTopics);
  }

  function onPersonaChange() {
    const p = KB.personas.find((x) => x.id === els.persona.value);
    if (!p) { els.personaHint.textContent = ""; return; }
    els.personaHint.textContent = "Suggested for you: " + p.needs;
    sendUserMessage(p.starter);
  }

  function sendUserMessage(text) {
    text = (text || "").trim();
    if (!text) return;
    els.input.value = "";
    userSay(text);
    showTyping(true);
    setTimeout(() => {
      showTyping(false);
      handleResponse(text);
    }, 450);
  }

  function userSay(text) {
    addMessage("user", text);
  }

  function botSay(text, quickReplies, meta) {
    const node = addMessage("bot", text, meta);
    if (quickReplies && quickReplies.length) {
      const wrap = document.createElement("div");
      wrap.className = "quick";
      quickReplies.forEach((q) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = q;
        b.addEventListener("click", () => sendUserMessage(q));
        wrap.appendChild(b);
      });
      node.querySelector(".bubble").appendChild(wrap);
    }
    if (meta && meta.escalate) {
      const card = document.createElement("div");
      card.className = "escalation";
      card.textContent = "⚠ Enquiry logged for IIM follow-up.";
      node.querySelector(".bubble").appendChild(card);
      logEscalation(meta.intentId);
    }
    return node;
  }

  function addMessage(role, text, meta) {
    const msg = document.createElement("div");
    msg.className = "msg " + role;
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;
    msg.appendChild(bubble);

    if (role === "bot") {
      const fb = document.createElement("div");
      fb.className = "feedback";
      const up = document.createElement("button");
      up.type = "button"; up.textContent = "👍"; up.setAttribute("aria-label", "Good answer");
      const down = document.createElement("button");
      down.type = "button"; down.textContent = "👎"; down.setAttribute("aria-label", "Bad answer");
      up.addEventListener("click", () => rate(up, down, true, fb));
      down.addEventListener("click", () => rate(down, up, false, fb));
      fb.appendChild(up); fb.appendChild(down);
      if (meta && meta.intentId) fb.dataset.intent = meta.intentId;
      bubble.appendChild(fb);
    }

    els.messages.appendChild(msg);
    els.messages.scrollTop = els.messages.scrollHeight;
    return msg;
  }

  function rate(btn, other, good, fb) {
    if (fb.dataset.rated) return;
    fb.dataset.rated = "1";
    if (good) state.feedback.up++; else state.feedback.down++;
    btn.classList.add("rated");
    other.disabled = true;
    btn.disabled = true;
    updateFeedbackStats();
  }

  function updateFeedbackStats() {
    const total = state.feedback.up + state.feedback.down;
    els.feedbackStats.textContent = total
      ? `Rated: ${state.feedback.up} 👍 / ${state.feedback.down} 👎`
      : "No responses rated yet.";
  }

  function logEscalation(intentId) {
    try {
      const list = JSON.parse(localStorage.getItem("iim_escalations") || "[]");
      list.push({ intent: intentId, at: new Date().toISOString() });
      localStorage.setItem("iim_escalations", JSON.stringify(list));
    } catch (e) { /* storage may be unavailable */ }
  }

  async function handleResponse(text) {
    if (state.llm.enabled) {
      try {
        const llmText = await callLLM(text);
        if (llmText) {
          botSay(llmText + "\n\n" + KB.org.disclaimer, [], { intentId: "llm-rag" });
          return;
        }
      } catch (e) { /* fall back to offline engine */ }
    }
    const r = Engine.respond(text);
    botSay(r.text, r.quickReplies, { intentId: r.intentId, escalate: r.escalate });
  }

  async function callLLM(userText) {
    const base = (state.llm.base || "https://api.openai.com/v1").replace(/\/+$/, "");
    const url = base + "/chat/completions";
    const headers = { "Content-Type": "application/json" };
    if (state.llm.key) headers.Authorization = "Bearer " + state.llm.key;

    const chunks = window.IIM_RAG.retrieve(userText, 3);
    const context = chunks.length
      ? "RETRIEVED IIM KNOWLEDGE:\n" + chunks.map((c) => "- (" + c.title + ") " + c.text).join("\n\n") + "\n"
      : "RETRIEVED IIM KNOWLEDGE: (none found)\n";

    const body = {
      model: state.llm.model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: context + "\nUSER QUESTION: " + userText },
      ],
      temperature: 0.2,
    };
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + state.llm.key,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("LLM request failed: " + res.status);
    const data = await res.json();
    return data.choices && data.choices[0] && data.choices[0].message.content;
  }

  function showTyping(on) {
    els.typing.classList.toggle("hidden", !on);
    if (on) els.messages.scrollTop = els.messages.scrollHeight;
  }

  function applyProviderDefaults() {
    const d = PROVIDER_DEFAULTS[els.llmProvider.value] || PROVIDER_DEFAULTS.openai;
    els.llmBase.value = d.base;
    els.llmModel.value = d.model;
    els.providerHint.textContent = d.hint;
  }

  function openSettings() {
    applyProviderDefaults();
    els.settingsDialog.classList.remove("hidden");
    els.settingsBtn.setAttribute("aria-expanded", "true");
    els.llmKey.focus();
  }
  function closeSettings() {
    els.settingsDialog.classList.add("hidden");
    els.settingsBtn.setAttribute("aria-expanded", "false");
  }
  function saveSettings() {
    state.llm.provider = els.llmProvider.value;
    state.llm.base = els.llmBase.value.trim() || PROVIDER_DEFAULTS[state.llm.provider].base;
    state.llm.model = els.llmModel.value.trim() || PROVIDER_DEFAULTS[state.llm.provider].model;
    state.llm.key = els.llmKey.value.trim();
    state.llm.enabled = true;
    closeSettings();
    const where = state.llm.provider === "local" ? "local Llama (" + state.llm.model + ")" : "cloud LLM";
    botSay("LLM mode enabled → " + where + ". The offline knowledge base stays as fallback.", []);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
