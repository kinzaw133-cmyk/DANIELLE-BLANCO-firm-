"use client";
import { useState } from "react";
import { Scale, Send, ShieldCheck } from "lucide-react";
import { partners } from "@/lib/data";
import { useAppStore } from "@/store/useAppStore";
import { showInquirySuccess } from "@/lib/swal";

// Demo only: no network request is made. Wire to your own backend later.
export default function InquiryForm({
  title = "Request Case Review",
  eyebrow = "CONFIDENTIAL INQUIRY",
  showPriorityBadge = true,
}) {
  const theme = useAppStore((s) => s.theme);
  const selected = useAppStore((s) => s.selectedPartner);
  const setSelected = useAppStore((s) => s.setSelectedPartner);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [overview, setOverview] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const partnerName =
      partners.find((p) => p.slug === selected)?.name || "Danielle Blanco";

    await showInquirySuccess({
      theme,
      clientName: fullName.trim(),
      partnerName,
    });

    setFullName("");
    setPhone("");
    setOverview("");
  };

  return (
    <form className="inquiry-card" onSubmit={handleSubmit}>
      {showPriorityBadge && <span className="priority-tag">PRIORITY DESK</span>}

      <div className="inquiry-head">
        <div>
          <span className="inquiry-eyebrow">{eyebrow}</span>
          <h3>{title}</h3>
        </div>
        <span className="inquiry-icon" aria-hidden="true">
          <Scale size={21} strokeWidth={1.9} />
        </span>
      </div>

      <div className="recipient-box">
        <div className="recipient-top">
          <span className="recipient-label">SELECT PARTNER / RECIPIENT *</span>
          <span className="mandatory-pill">MANDATORY SELECTION</span>
        </div>
        <div className="recipient-grid">
          {partners.map((p) => {
            const active = selected === p.slug;
            return (
              <label
                key={p.slug}
                className={`recipient-option ${active ? "active" : ""}`}
              >
                <input
                  type="radio"
                  name="recipient"
                  value={p.slug}
                  checked={active}
                  onChange={() => setSelected(p.slug)}
                  required
                />
                <span className="recipient-radio" aria-hidden="true" />
                <span className="recipient-info">
                  <strong>{p.name}</strong>
                  <small>{p.creds}</small>
                  <span className="recipient-badge">{p.badge}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <label className="field-label">
        <span>FULL NAME / ENTITY NAME *</span>
        <input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="e.g. Jordan Mercer / Mercer Holdings"
        />
      </label>

      <label className="field-label">
        <span>
          PHONE / WHATSAPP <em className="opt">(OPTIONAL)</em>
        </span>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. +1 (555) 019-2834"
        />
      </label>

      <label className="field-label">
        <span>BRIEF OVERVIEW OF MATTER *</span>
        <textarea
          required
          rows={3}
          value={overview}
          onChange={(e) => setOverview(e.target.value)}
          placeholder="Provide a brief overview of your legal matter..."
        />
      </label>

      <button className="btn-emerald" type="submit">
        <Send size={15} strokeWidth={2.1} aria-hidden="true" />
        <span>SEND LEGAL INQUIRY VIA EMAIL</span>
      </button>
      <small className="inquiry-foot">
        <ShieldCheck size={13} strokeWidth={2} aria-hidden="true" />
        <span>Strict attorney-client confidentiality maintained.</span>
      </small>
    </form>
  );
}
