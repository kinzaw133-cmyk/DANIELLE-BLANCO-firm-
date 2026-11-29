import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  Globe,
  Landmark,
  Mail,
} from "lucide-react";
import Avatar from "@/components/Avatar";
import InquiryForm from "@/components/InquiryForm";
import AnimatedCounter from "@/components/AnimatedCounter";
import DivisionCardList from "@/components/DivisionCardList";
import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import { firm, heroStats, partners, areas, awards, posts } from "@/lib/data";

export default function Home() {
  const lead = partners[0];

  return (
    <>
      {/* ── Hero Section: Clean White Surface + Glassmorphism ── */}
      <section className="hero">
        <div className="hero-ambient" aria-hidden="true" />

        <div className="wrap hero-showcase-grid">
          <Reveal className="hero-content">
            <div className="hero-pill">
              <span className="pill-dot" />
              <span>SUPERIOR COURT &amp; APPELLATE CHAMBERS</span>
            </div>

            <h1>
              Strategic Litigation &amp; <span>Uncompromising</span> Advocacy.
            </h1>

            <p className="hero-lead">
              Led by {lead.role} <strong>{lead.name}</strong>. Elite courtroom
              representation in high-stakes constitutional writs, corporate &amp;
              banking disputes, and complex trial defence.
            </p>

            <div className="row">
              <a className="btn-gold" href="#inquiry">
                <span>REQUEST CASE REVIEW</span>
                <ArrowRight size={15} strokeWidth={2.3} aria-hidden="true" />
              </a>
              <Link className="btn-glass" href="/firm">
                EXPLORE THE FIRM
              </Link>
            </div>
          </Reveal>

          <Reveal as="aside" className="hero-glass-card" delay={140}>
            <div className="hero-glass-top">
              <Logo size={50} variant="auto" />
              <div>
                <span className="hero-glass-kicker">{firm.short}</span>
                <small>
                  {firm.tagline} · {firm.city}
                </small>
              </div>
            </div>

            <div className="hero-glass-divider" />

            <div className="hero-glass-points">
              <div>
                <span>STANDING</span>
                <strong>{firm.standing.jurisdiction}</strong>
              </div>
              <div>
                <span>LEAD COUNSEL</span>
                <strong>{lead.name}</strong>
              </div>
            </div>

            <a href="#lead-counsel" className="hero-glass-link">
              <span>VIEW ADVOCATE PROFILE</span>
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <a
          href="#inquiry"
          className="hero-scroll-cue"
          aria-label="Scroll to priority inquiry section"
        >
          <span>PRIORITY DESK &amp; CREDENTIALS</span>
          <ArrowDown
            size={13}
            strokeWidth={2.4}
            className="scroll-arrow"
            aria-hidden="true"
          />
        </a>
      </section>

      {/* ── Priority Desk & Animated Standing Counters Section (Below Hero) ── */}
      <section className="priority-band" id="inquiry">
        <div className="wrap priority-grid">
          <Reveal className="priority-left">
            <div className="glass-credentials">
              <div className="glass-eyebrow">
                <Landmark size={15} strokeWidth={2} aria-hidden="true" />
                <span>HIGH COURT STANDING &amp; PROVEN CREDENTIALS</span>
              </div>
              <h2 className="glass-title">
                Dedicated Trial &amp; Appellate Representation
              </h2>
              <p>
                Providing dedicated trial and appellate representation across primary
                benches, specialised commercial tribunals, and appellate forums. Every
                matter receives direct strategic oversight from chambers leadership.
              </p>

              <ul className="glass-highlights">
                <li>
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                  <span>
                    Superior Court Constitutional Writs &amp; Emergency Stay Motions
                  </span>
                </li>
                <li>
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                  <span>
                    Corporate, Banking &amp; High-Value Commercial Dispute Advocacy
                  </span>
                </li>
                <li>
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                  <span>Direct Founding Partner Counsel with Strict Confidentiality</span>
                </li>
              </ul>

              <div className="hero-metrics">
                {heroStats.map((s) => (
                  <div className="metric-item" key={s.label}>
                    <b>
                      <AnimatedCounter
                        from={s.from}
                        to={s.to}
                        suffix={s.suffix}
                      />
                    </b>
                    <span className="metric-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="priority-right" delay={120}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>

      {/* ── Practice Areas Header + Flagship Dark Hub Banner ── */}
      <section className="section-light">
        <div className="wrap">
          <Reveal className="section-head center">
            <span className="eyebrow-pill">PRACTICE DIVISIONS</span>
            <h2>Strategic Practice Areas &amp; International Divisions</h2>
            <p>
              Delivering commanding courtroom litigation, appellate mastery, and
              tailored advisory for domestic clients, executives, and international
              corporate entities.
            </p>
          </Reveal>

          {/* Flagship Cross-Border / Private Client Banner */}
          <Reveal className="flagship-card">
            <div
              className="flagship-photo"
              style={{ backgroundImage: "url('/images/firm-chambers.jpg')" }}
              aria-hidden="true"
            />
            <div className="flagship-scrim" aria-hidden="true" />
            <div className="flagship-content">
              <div className="flagship-left">
                <span className="flagship-pill">
                  <Globe size={14} strokeWidth={2} aria-hidden="true" />
                  <span>FLAGSHIP CROSS-BORDER PRACTICE · ADVISORY · LITIGATION</span>
                </span>
                <h3>International &amp; Private Client Legal Hub</h3>
                <p>
                  Dedicated appellate, corporate, and asset-protection representation
                  for domestic and international clients—handling cross-border disputes,
                  property safeguards, and complex negotiations seamlessly.
                </p>
              </div>
              <div className="flagship-actions">
                <Link href="/practiceareas" className="btn-gold">
                  <span>OPEN PRACTICE HUB</span>
                  <ArrowRight size={15} strokeWidth={2.3} aria-hidden="true" />
                </Link>
                <Link href="/contact" className="btn-emerald-solid">
                  <Mail size={15} strokeWidth={2} aria-hidden="true" />
                  <span>SEND EMAIL / LEGAL INQUIRY</span>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* 3-Column Practice Divisions Grid with SweetAlert2 Division Popup */}
          <DivisionCardList areas={areas} actionLabel="EXPLORE PRACTICE" />
        </div>
      </section>

      {/* ── The Firm & Chambers Photography + Standing Card ── */}
      <section className="section-white">
        <div className="wrap firm-split">
          <Reveal>
            <span className="eyebrow-dark">FIRM HERITAGE &amp; FOOTPRINT</span>
            <h2>Resolute Legal Advocacy, Distinguished Chambers</h2>
            <p className="body-muted">
              {firm.name} stands as a distinguished chambers in constitutional,
              commercial, and high-stakes trial litigation. Strategically positioned
              within the central legal district, our chambers manage urgent appellate
              filings and executive advisory with complete discretion.
            </p>

            <div className="firm-photo-card">
              <img
                src="/images/firm-chambers.jpg"
                alt="Danielle Blanco Advocacia conference chambers and legal library"
              />
              <div className="photo-glass-caption">
                <strong>Chambers &amp; Executive Conference Suite</strong>
                <span>{firm.address}</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="standing-card" delay={120}>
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
          </Reveal>
        </div>
      </section>

      {/* ── Lead Advocate & Partner (Danielle Blanco Realistic Portrait) ── */}
      <section className="section-soft" id="lead-counsel">
        <div className="wrap">
          <Reveal className="section-head">
            <span className="eyebrow-dark">CHAMBERS LEADERSHIP</span>
            <h2>Lead Advocate &amp; Founding Partner</h2>
          </Reveal>

          {partners.map((p) => (
            <Reveal as="article" className="partner-feature-card" key={p.slug}>
              <Avatar
                src={p.photo}
                initials={p.initials}
                alt={p.name}
                size={210}
              />
              <div className="partner-feature-body">
                <span className="eyebrow-pill">{p.role}</span>
                <h3>{p.name}</h3>
                <p className="partner-creds">{p.creds}</p>
                <p className="body-muted">{p.bio}</p>
                <div className="partner-meta-row">
                  <span className="recipient-badge">{p.badge}</span>
                  <Link href="/contact" className="explore-link">
                    <span>REQUEST CASE REVIEW</span>
                    <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Latest Legal Insights & Updates ── */}
      <section className="section-white">
        <div className="wrap">
          <Reveal className="section-head-row">
            <div>
              <span className="eyebrow-dark">CHAMBERS INTELLIGENCE</span>
              <h2>Latest Legal Insights &amp; Updates</h2>
            </div>
            <Link href="/updates" className="explore-link">
              <span>VIEW ALL INSIGHTS</span>
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="insights-grid">
            {posts.map((p, idx) => (
              <Reveal
                as="article"
                className="insight-card"
                key={p.title}
                delay={idx * 80}
              >
                <div className="insight-top">
                  <span className="insight-tag">{p.tag}</span>
                  <small>{p.read}</small>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="insight-foot">
                  <span>By {p.by}</span>
                  <small>{p.date}</small>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recent Highlights & Achievements Vertical Gold Timeline (Right Before Footer) ── */}
      <section className="dark-band">
        <div className="wrap">
          <Reveal className="section-head center light">
            <span className="gold-outline-pill">
              <Award size={14} strokeWidth={2} aria-hidden="true" />
              <span>NATIONAL &amp; GLOBAL LEGAL HONORS</span>
            </span>
            <h2>Recent Highlights &amp; Achievements</h2>
            <p>
              {firm.name} is consistently recognized for strategic excellence in
              high-stakes litigation, corporate dispute resolution, and dedicated
              advocacy.
            </p>
          </Reveal>

          <div className="timeline">
            {awards.map((a, idx) => (
              <Reveal
                className="timeline-row"
                key={`${a.y}-${a.title}`}
                delay={idx * 90}
              >
                <div className="timeline-year">
                  <span>{a.y}</span>
                  <small className="year-badge">{a.org}</small>
                </div>

                <div className="timeline-axis" aria-hidden="true">
                  <span className="timeline-dot" />
                </div>

                <article className="timeline-glass-card">
                  <span className="timeline-pill">{a.org.toUpperCase()}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <blockquote className="timeline-quote">
                    <span>“</span>
                    <em>{a.quote}</em>
                  </blockquote>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
