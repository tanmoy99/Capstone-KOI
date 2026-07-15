/*
 * IIM Chatbot (LLM/RAG model) — Retrieval Corpus
 * Chunks of IIM knowledge used for retrieval-augmented generation.
 * Global window.IIM_RAG.
 */
window.IIM_RAG = (function () {
  const corpus = [
    {
      id: "org",
      title: "Organisation background",
      text:
        "The Institute of Information Management (IIM) is an Australian NGO and global certification " +
        "body for data and information management, based in Greenbank, Australia. Vision: to be the global " +
        "authority and certification body for data and information management, driving trust, governance, and " +
        "value creation through standards, certification, and capacity development. Website: " +
        "http://www.iim-africa.org/au  Email: info@iim-africa.org  Phone: +61 451 109 163. " +
        "Contact person: Dr. Ayodeji Oyedokun.",
    },
    {
      id: "cdpo",
      title: "CDPO certification",
      text:
        "The Certified Data Protection Officer (CDPO) is IIM's credential for professionals who govern privacy " +
        "and data protection programs. Typical candidates: DPOs, compliance officers, risk and legal " +
        "professionals. It covers data protection principles, regulatory obligations, breach response, and " +
        "governance. Requirements and exam details are confirmed by the IIM team.",
    },
    {
      id: "cim",
      title: "CIM certification",
      text:
        "The Certified Information Manager (CIM) is IIM's credential (post-nominal CIM) for leading information, " +
        "records, and data governance across an organisation. Typical candidates: information managers, records " +
        "officers, data governance leads. It covers the information lifecycle, records management, governance " +
        "frameworks, and value creation.",
    },
    {
      id: "how_to_certify",
      title: "How to get certified",
      text:
        "General path to IIM certification: 1) Choose your program (CDPO or CIM). 2) Meet eligibility " +
        "(professional experience / training). 3) Complete IIM training or recognised preparation. 4) Pass the " +
        "certification exam. 5) Maintain certification through CPD and renewal. Exact requirements vary by program.",
    },
    {
      id: "exam",
      title: "Exams, fees and schedule",
      text:
        "Certification exams are administered by IIM with scheduled sittings. Fees, formats, and schedules are " +
        "confirmed at booking. IIM does not publish fixed fees in this assistant; the team provides exact, " +
        "up-to-date figures on request.",
    },
    {
      id: "membership",
      title: "Membership",
      text:
        "IIM membership connects professionals to a global community with access to standards, events, and " +
        "continuing development. Benefits include member pricing on exams/training, event access, professional " +
        "affiliation, and the member directory. Tiers and fees are confirmed by the IIM team.",
    },
    {
      id: "training",
      title: "Training and capacity development",
      text:
        "IIM delivers training and capacity-development programs aligned to its certifications, including exam " +
        "preparation, workshops, and corporate/group training. IIM also supports institutional and NGO capacity " +
        "building.",
    },
    {
      id: "events",
      title: "Events and conferences",
      text:
        "IIM runs conferences, workshops, and global professional events throughout the year covering data " +
        "governance, privacy, and information management trends. Members often get preferential access. The " +
        "current calendar is shared by the IIM team.",
    },
    {
      id: "advisory",
      title: "Advisory and consulting",
      text:
        "IIM provides policy advisory and consulting services to organisations building data and information " +
        "governance capability, from strategy to implementation. IIM works with government, corporate, academic, " +
        "and NGO partners.",
    },
    {
      id: "affiliation",
      title: "Professional affiliation",
      text:
        "Through certification and membership, professionals gain IIM affiliation and may use recognised " +
        "designations (CDPO, CIM) that signal verified competence and support career progression and " +
        "organisational trust.",
    },
    {
      id: "competitors",
      title: "Comparators",
      text:
        "IIM's comparator organisations include ISACA, the International Association of Privacy Professionals " +
        "(IAPP), PECB, and (ISC)2. These operate globally in certification, governance, and compliance.",
    },
    {
      id: "business_model",
      title: "Business model",
      text:
        "IIM's revenue comes from certification exams and training programs, membership subscriptions and renewals, " +
        "corporate sponsorships and partnerships, conferences and professional events, and institutional " +
        "collaborations and advisory services.",
    },
    {
      id: "contact",
      title: "Contact and escalation",
      text:
        "For official confirmation (fees, dates, eligibility), contact IIM: email info@iim-africa.org, phone " +
        "+61 451 109 163, web http://www.iim-africa.org/au. This assistant does not give legal or compliance " +
        "advice and escalates complex or sensitive enquiries to IIM staff.",
    },
  ];

  function retrieve(query, k) {
    k = k || 3;
    const q = (query || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    const scored = corpus.map((doc) => {
      const text = doc.text.toLowerCase();
      let score = 0;
      for (const t of q) {
        if (text.includes(t)) score += 1;
      }
      return { doc, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, k).map((s) => s.doc).filter((d) => d.text);
  }

  return { corpus, retrieve };
})();
