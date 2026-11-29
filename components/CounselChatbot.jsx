"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Scale,
  Send,
  Trash2,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { showClearChatConfirm } from "@/lib/swal";

const QUICK_PROMPTS = [
  "Consultation & scheduling",
  "Writ petitions & stay orders",
  "Corporate & banking disputes",
  "Criminal defence & bail",
  "Contact Danielle Blanco",
];

export default function CounselChatbot() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const bodyRef = useRef(null);

  const theme = useAppStore((s) => s.theme);
  const chatOpen = useAppStore((s) => s.chatOpen);
  const chatTyping = useAppStore((s) => s.chatTyping);
  const chatMessages = useAppStore((s) => s.chatMessages);
  const setChatOpen = useAppStore((s) => s.setChatOpen);
  const sendChatQuery = useAppStore((s) => s.sendChatQuery);
  const clearChat = useAppStore((s) => s.clearChat);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [chatMessages, chatTyping, chatOpen]);

  if (!chatOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendChatQuery(input);
    setInput("");
  };

  const handleClear = async () => {
    const res = await showClearChatConfirm(theme);
    if (res.isConfirmed) {
      clearChat();
    }
  };

  const goToReview = () => {
    setChatOpen(false);
    router.push("/contact");
  };

  return (
    <section
      className="counsel-chat"
      aria-label="Direct Counsel Client Assistant"
    >
      <header className="chat-header">
        <div className="chat-header-id">
          <span className="chat-avatar">
            <Scale size={18} strokeWidth={2} />
          </span>
          <div>
            <strong>Direct Counsel Assistant</strong>
            <small>
              <span className="chat-live-dot" /> Chambers Client Desk
            </small>
          </div>
        </div>
        <div className="chat-header-btns">
          <button
            type="button"
            className="chat-icon-btn"
            aria-label="Clear chat history"
            title="Clear chat"
            onClick={handleClear}
          >
            <Trash2 size={15} />
          </button>
          <button
            type="button"
            className="chat-icon-btn"
            aria-label="Close Direct Counsel chat"
            title="Close"
            onClick={() => setChatOpen(false)}
          >
            <X size={16} />
          </button>
        </div>
      </header>

      <div className="chat-body" ref={bodyRef}>
        {chatMessages.map((m) => (
          <div
            key={m.id}
            className={`chat-msg ${m.sender === "user" ? "is-user" : "is-bot"}`}
          >
            <p>{m.text}</p>
            {m.cta && (
              <button
                type="button"
                className="chat-cta-btn"
                onClick={goToReview}
              >
                <span>Open Case Review Form</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        ))}

        {chatTyping && (
          <div className="chat-msg is-bot chat-typing" aria-label="Typing">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      <div className="chat-prompts">
        <span className="chat-prompts-label">
          <Sparkles size={11} /> Quick Client Queries
        </span>
        <div className="chat-chips">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              className="chat-chip"
              onClick={() => sendChatQuery(q)}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <form className="chat-input-row" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about writs, bail, corporate, fees..."
          aria-label="Type your legal question"
        />
        <button
          type="submit"
          className="chat-send-btn"
          aria-label="Send message"
          disabled={!input.trim()}
        >
          <Send size={15} />
        </button>
      </form>
    </section>
  );
}
