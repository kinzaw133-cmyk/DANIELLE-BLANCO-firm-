import { create } from "zustand";
import { firm, partners, areas } from "@/lib/data";

export const INITIAL_CHAT_MESSAGES = [
  {
    id: "welcome",
    sender: "bot",
    text: `Welcome to ${firm.name} Direct Counsel. Ask me about our practice divisions, urgent court filings, scheduling a consultation with ${partners[0].name}, or chambers contact details.`,
    cta: false,
  },
];

function generateCounselReply(raw) {
  const q = raw.toLowerCase();
  const lead = partners[0];

  if (/(fee|cost|price|charge|consult|book|appoint|schedul|review|meeting)/.test(q)) {
    return {
      text: `Initial case reviews with ${lead.name} are scheduled directly through our Priority Desk (${firm.standing.jurisdiction}). Standard response time is within 2 hours during chambers hours. Share a brief overview in our Case Review form or call ${lead.phone}.`,
      cta: true,
    };
  }

  if (/(writ|constitut|stay|injunction|regulatory|appeal|superior|high court)/.test(q)) {
    const area = areas[0];
    return {
      text: `${area.title}: ${area.text} Key filings handled: ${area.tags.join(", ")}. ${lead.name} oversees urgent stay orders and appellate petitions personally.`,
      cta: true,
    };
  }

  if (/(corporate|bank|debt|shareholder|contract|commercial|business|arbitration)/.test(q)) {
    const area = areas[1];
    return {
      text: `${area.title}: ${area.text} Core scope includes ${area.tags.join(", ")}. We can arrange a confidential corporate counsel briefing via our Priority Desk.`,
      cta: true,
    };
  }

  if (/(bail|criminal|arrest|quash|trial|police|charge|fir)/.test(q)) {
    const area = areas[2];
    return {
      text: `${area.title}: ${area.text} Focus areas: ${area.tags.join(", ")}. For urgent bail or liberty matters, please call ${lead.phone} or submit an immediate Case Review request.`,
      cta: true,
    };
  }

  if (/(cyber|online|defam|digital|privacy|forgery|extort|hack)/.test(q)) {
    const area = areas[3];
    return {
      text: `${area.title}: ${area.text} Coverage: ${area.tags.join(", ")}. Keep copies of relevant communications ready for our confidential review.`,
      cta: true,
    };
  }

  if (/(property|land|real estate|title|partition|tenant|rent)/.test(q)) {
    const area = areas[4];
    return {
      text: `${area.title}: ${area.text} Matters covered: ${area.tags.join(", ")}. Submit your matter summary for preliminary document assessment.`,
      cta: true,
    };
  }

  if (/(family|custody|divorce|child|mainten|guardian|visitation|dissolution)/.test(q)) {
    const area = areas[5];
    return {
      text: `${area.title}: ${area.text} Focus areas: ${area.tags.join(", ")}. All family inquiries are handled under strict chambers confidentiality.`,
      cta: true,
    };
  }

  if (/(phone|call|number|email|address|where|location|office|chamber|danielle|blanco|contact)/.test(q)) {
    return {
      text: `Lead Counsel: ${lead.name} (${lead.creds}). Direct Counsel Line: ${lead.phone} • Email: ${firm.email} • Chambers: ${firm.address}.`,
      cta: true,
    };
  }

  return {
    text: `Thank you for reaching ${firm.name}. We handle ${areas.map((a) => a.title).join(", ")}. For a tailored legal assessment by ${lead.name}, please submit your brief overview in the Request Case Review desk or call ${lead.phone}.`,
    cta: true,
  };
}

export const useAppStore = create((set, get) => ({
  // ── Theme State (Light & Dark Only) ──
  theme: "light",
  initTheme: () => {
    try {
      const saved = localStorage.getItem("db-theme");
      const next = saved === "dark" || saved === "obsidian" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      set({ theme: next });
    } catch {
      document.documentElement.setAttribute("data-theme", "light");
    }
  },
  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("db-theme", next);
    } catch {
      // ignore storage errors
    }
    set({ theme: next });
    return next;
  },

  // ── Mobile Menu State ──
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),

  // ── Inquiry Form State ──
  selectedPartner: partners[0]?.slug || "",
  setSelectedPartner: (slug) => set({ selectedPartner: slug }),

  // ── Direct Counsel Chatbot State ──
  chatOpen: false,
  chatTyping: false,
  chatMessages: INITIAL_CHAT_MESSAGES,
  setChatOpen: (open) => set({ chatOpen: open }),
  toggleChat: () => set((s) => ({ chatOpen: !s.chatOpen })),
  sendChatQuery: (text) => {
    const clean = text.trim();
    if (!clean) return;
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: clean,
      cta: false,
    };
    set((s) => ({
      chatMessages: [...s.chatMessages, userMsg],
      chatTyping: true,
    }));

    setTimeout(() => {
      const reply = generateCounselReply(clean);
      const botMsg = {
        id: `b-${Date.now()}`,
        sender: "bot",
        text: reply.text,
        cta: reply.cta,
      };
      set((s) => ({
        chatMessages: [...s.chatMessages, botMsg],
        chatTyping: false,
      }));
    }, 420);
  },
  clearChat: () =>
    set({
      chatMessages: INITIAL_CHAT_MESSAGES,
      chatTyping: false,
    }),
}));
