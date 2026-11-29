import { Landmark } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import { firm, partners } from "@/lib/data";

export const metadata = { title: `Contact Chambers | ${firm.name}` };

export default function Contact() {
  return (
    <>
      <section className="subpage-banner">
        <div
          className="hero-bg-photo"
          style={{ backgroundImage: "url('/images/firm-chambers.jpg')" }}
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <Reveal className="wrap subpage-banner-inner">
          <span className="gold-outline-pill">CONFIDENTIAL INQUIRY DESK</span>
          <h1>Contact Chambers</h1>
          <p>Direct chambers scheduling, confidential consultations, and priority case review.</p>
        </Reveal>
      </section>

      <section className="section-soft">
        <div className="wrap firm-split">
          <Reveal>
            <div className="standing-card">
              <div className="standing-head">
                <Landmark size={21} strokeWidth={2} className="accent-icon" aria-hidden="true" />
                <h3>Chambers Information</h3>
              </div>
              <div className="standing-rows">
                <div>
                  <span>CHAMBERS ADDRESS</span>
                  <strong>{firm.address}</strong>
                </div>
                <div>
                  <span>EMAIL DESK</span>
                  <strong>{firm.email}</strong>
                </div>
                {partners.map((p) => (
                  <div key={p.slug}>
                    <span>DIRECT COUNSEL ({p.name.toUpperCase()})</span>
                    <strong>{p.phone}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="firm-photo-card" style={{ marginTop: "1.5rem" }}>
              <img
                src="/images/firm-chambers.jpg"
                alt="Danielle Blanco Advocacia meeting suite"
              />
              <div className="photo-glass-caption">
                <strong>Private Client Consultation Room</strong>
                <span>{firm.city}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <InquiryForm title="Email Legal Inquiry Desk" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
