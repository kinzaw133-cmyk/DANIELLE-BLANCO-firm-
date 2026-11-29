"use client";
import { useEffect, useState } from "react";
import { ArrowUp, MessageSquareText, X } from "lucide-react";
import CounselChatbot from "@/components/CounselChatbot";
import { useAppStore } from "@/store/useAppStore";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const chatOpen = useAppStore((s) => s.chatOpen);
  const toggleChat = useAppStore((s) => s.toggleChat);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating-actions" aria-label="Quick actions">
      <CounselChatbot />

      <div className="floating-row">
        <button
          type="button"
          className={`scroll-top-btn ${showTop ? "visible" : ""}`}
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <button
          type="button"
          className={`floating-counsel-pill ${chatOpen ? "is-active" : ""}`}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? "Close Direct Counsel chatbot" : "Open Direct Counsel chatbot"}
          onClick={toggleChat}
        >
          <span className="status-dot" />
          {chatOpen ? (
            <X size={16} strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <MessageSquareText size={16} strokeWidth={2} aria-hidden="true" />
          )}
          <span className="pill-copy">
            <strong>Direct Counsel</strong>
            <small>{chatOpen ? "Close Assistant" : "Ask Client Queries"}</small>
          </span>
        </button>
      </div>
    </div>
  );
}
