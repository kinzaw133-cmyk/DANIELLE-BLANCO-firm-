import Link from "next/link";
import { Award } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import Reveal from "@/components/Reveal";
import { firm, heroStats, partners } from "@/lib/data";

export const metadata = {
  title: `The Firm & Chambers | ${firm.name}`,
};

export default function FirmPage() {
  const lead = partners[0];
  return (
    <>
      <section className="subpage-banner">
        <div
          className="hero-bg-photo"
          style={{ backgroundImage: "url('/images/hero-courthouse.jpg')" }}
          aria-hidden="true"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <Reveal className="wrap subpage-banner-inner">
          <span className="gold-outline-pill">THE FIRM &amp; CHAMBERS</span>
          <h1>Resolute Advocacy &amp; Modern Legal Precision</h1>
          <p>
            Inside {firm.name} — our chambers standing, courtroom discipline, and
            commitment to uncompromising client representation.
          </p>
        </Reveal>
      </section>

      <section className="section-white">
        <div className="wrap firm-split">
          <Reveal>
            <span className="eyebrow-dark">FIRM HERITAGE &amp; FOOTPRINT</span>
            <h2>Resolute Legal Advocacy, Distinguished Chambers</h2>
            <p className="body-muted">
              {firm.name} stands as a distinguished name in constitutional, commercial,
              and high-stakes trial litigation. Strategically situated near the Superior
              Court complex, our chambers manage urgent appellate filings, emergency stay
              motions, and immediate executive representation.
            </p>
            <p className="body-muted">
              Led by {lead.role} <strong>{lead.name}</strong>, the practice is
              structured as a focused litigation powerhouse—combining rigorous courtroom
              preparation with modern responsiveness so corporate and private clients
              receive clear, decisive counsel.
            </p>

            <div className="firm-photo-card">
              <img
                src="/images/firm-chambers.jpg"
                alt="Danielle Blanco Advocacia conference suite and legal library"
              />
              <div className="photo-glass-caption">
                <strong>Primary Chambers &amp; Boardroom</strong>
                <span>{firm.address}</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="standing-stack" delay={120}>
            <div className="standing-card">
              <div className="standing-head">
                <Award size={21} strokeWidth={2} className="accent-icon" aria-hidden="true" />
                <h3>Chambers Standing</h3>
              </div>
              <div className="standing-rows">
                <div>
                  <span>PRIMARY JURISDICTION</span>
                  <strong>{firm.standing.jurisdiction}</strong>
                </div>
                <div>
                  <span>ADVOCATE STANDING</span>
                  <strong>{firm.standing.enrollment}</strong>
                </div>
                <div>
                  <span>ACADEMIC PROFILE</span>
                  <strong>{firm.standing.academic}</strong>
                </div>
                <div>
                  <span>ACCOLADES</span>
                  <strong>{firm.standing.accolades}</strong>
                </div>
              </div>
              <Link href="/contact" className="btn-emerald">
                SCHEDULE CHAMBERS CONSULTATION
              </Link>
            </div>

            <div className="firm-stats-glass">
              {heroStats.map((s) => (
                <div className="metric-item-dark" key={s.label}>
                  <b>
                    <AnimatedCounter from={s.from} to={s.to} suffix={s.suffix} />
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
