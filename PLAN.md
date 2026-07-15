# IIM AI Chatbot MVP — Total Project Plan

**Client:** Institute of Information Management (IIM)
**Project Type:** Innovation Trends – Artificial Intelligence
**Focus Area:** Chatbot Development (Phase 1: Design & Prototype → Phase 2: Implement & Test)
**Team:** Student Consulting Team
**Date:** July 2026

---

## 1. Executive Summary

IIM is a certification and standards body for data and information management. This project
delivers a **feasibility study + working chatbot MVP** that answers common certification,
membership, training, events, and advisory enquiries, and escalates complex cases to IIM staff.
Deliverables are a Draft/Final Report and a demonstrable chatbot prototype built with open-source tools.

---

## 2. Project Objectives (mapped to the brief)

| # | Objective | Phase | Our Work |
|---|-----------|-------|----------|
| O1 | Analyse stakeholder needs, info processes, chatbot opportunities | 1 | Persona profiling, touchpoint mapping, secondary research, success criteria |
| O2 | Design a feasible conversational AI solution | 1 | Use cases, personas, conversation journeys, requirements, tech evaluation |
| O3 | Develop, test, recommend implementation pathways | 2 | Build MVP, configure KB/prompts/fallback/escalation, test, document recommendations |

---

## 3. Scope

**In scope**
- Organic, knowledge-driven chatbot for IIM's public website / member portal.
- Core domains: Certifications (CDPO, CIM®), Membership, Training, Events, Advisory, Professional Affiliation.
- Rule/intent-based MVP with an optional LLM upgrade path.
- Accessibility, privacy, governance, and escalation to humans.

**Out of scope** (per brief)
- B2C consumer social marketing, paid ads, TikTok, non-professional platforms.
- Full multi-jurisdiction global digital marketing rollout.
- Production-grade hosting/DevOps (recommendations only).

---

## 4. Stakeholder Personas (O1)

| Persona | Likely enquiries | Pain points | Accessibility needs |
|---------|------------------|-------------|---------------------|
| Professionals (data/IT/compliance) | Certification pathways, CPD, exam booking | Finding right cert fast | Clear, scannable answers |
| Students | Entry paths, affordability, careers | Unclear starting point | Plain language |
| Corporate clients | Bulk training, sponsorship | Procurement clarity | Formal tone, PDF-ready |
| Government / regulators | Standards alignment, assurance | Authority & credibility | Citations/sources |
| Academic partners | Curriculum alignment, MOUs | Integration info | Structured detail |
| NGO stakeholders | Capacity building, grants | Cost sensitivity | Multilingual-ready |
| Internal IIM staff | Handoff, FAQ coverage | Escalation load | Agent console (future) |

---

## 5. Phased Plan & Timeline (suggested 8-week)

| Week | Phase | Activities | Milestone |
|------|-------|------------|-----------|
| 1 | Discovery | Kickoff, read brief, extract doc, stakeholder map | Brief signed off |
| 2 | O1 Research | Persona profiling, touchpoint map, competitor scan (ISACA, IAPP, PECB, (ISC)²) | Stakeholder report |
| 3 | O1 Design | Success criteria, value cases, MVP scope | MVP scope doc |
| 4 | O2 Design | Intents/entities, conversation journeys, requirements, tech eval | Design spec |
| 5 | O3 Build | Knowledge base, intent engine, UI, fallback/escalation | MVP v0.1 |
| 6 | O3 Build | LLM upgrade path, feedback loop, accessibility pass | MVP v0.2 |
| 7 | O3 Test | Run 15+ scenarios, score accuracy/relevance/usability | Test report |
| 8 | Deliver | Draft report, demo video, final recommendations | Final submission |

---

## 6. Conversation Architecture (O2)

- **Intents:** greeting, certification_overview, cdp_certification, cim_certification,
  how_to_certify, exam_info, membership_info, training_programs, events_conferences,
  advisory_services, professional_affiliation, contact_human, fallback.
- **Entities:** certification_type, membership_tier, event_type, topic.
- **Response categories:** informational, navigational (guide to page), transactional (next step), escalation.
- **Fallback:** clarify → suggest top topics → offer human handoff.
- **Escalation pathway:** bot detects low confidence / sensitive topic → "Talk to IIM staff" → logs enquiry + email/contact card.
- **Feedback:** per-response 👍/👎 + free-text, stored locally for evaluation.

---

## 7. Technology Evaluation (O2)

| Option | Pros | Cons | MVP fit |
|--------|------|------|---------|
| Rule/intent engine (this prototype) | Zero cost, offline, private, transparent | Limited novelty, manual KB | ✅ MVP |
| Open-source LLM (e.g., via OpenAI sandbox) | Natural language, less tuning | Cost, data governance, hallucination | ⬆️ Phase 2 upgrade |
| Rasa / Botpress (OSS) | Robust dialogue mgmt | Hosting, setup overhead | Optional |
| Website embed (iframe/widget) | Easy integration | Styling alignment | ✅ |

**Recommendation:** Ship intent-based MVP now; wrap an LLM behind the same interface using
IIM's OpenAI sandbox for natural-language fallback, with a human-in-the-loop review queue.

---

## 8. Non-Functional Requirements

Privacy (no PII stored client-side), Security (no secrets in frontend; server-side proxy for LLM),
Accessibility (WCAG 2.1 AA: keyboard, ARIA live, contrast), Scalability (stateless, CDN-hostable),
Maintainability (separated KB/engine/UI), Ethical AI (transparency that it's a bot, no advice on legal matters).

---

## 9. Testing & Success Criteria (O3)

- **Accuracy** ≥ 85% on mapped intents.
- **Relevance / containment** ≥ 80% resolved without escalation.
- **Usability** task-completion ≥ 90% in moderated tests.
- **Accessibility** keyboard + screen-reader pass.
- **Consistency** identical inputs → identical answers.

See `chatbot/test-scenarios.md` for the 15+ test scripts.

---

## 10. Risks & Governance

| Risk | Likelihood | Mitigation |
|------|-----------|------------|
| Hallucinated certification rules | Med | KB-grounded answers; "confirm with staff" disclaimer |
| Data privacy breach | Low | No PII persist; server-side LLM proxy |
| Accessibility gaps | Med | WCAG checklist + audit |
| KB drift | High | Quarterly review owner + versioned KB |
| Low adoption | Med | Place on high-traffic pages; promote at events |

---

## 11. Deliverables

1. Draft Report + Final Report (`docs/draft-report.md` skeleton provided).
2. Working chatbot prototype (`chatbot/`) — open `index.html` in a browser.
3. Demo video / hosted link.
4. Implementation & governance recommendations (in report).

---

## 12. How to Run the Prototype

No build tools required. Open `chatbot/index.html` in any modern browser.
(Optional) Paste an OpenAI API key in the settings panel to enable LLM-enhanced answers;
otherwise the offline intent engine answers using the built-in knowledge base.
