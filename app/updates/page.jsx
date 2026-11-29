import { Clock, User } from "lucide-react";
import Reveal from "@/components/Reveal";
import { posts, firm } from "@/lib/data";

export const metadata = { title: `Legal Insights & Updates | ${firm.name}` };

export default function Updates() {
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
          <span className="gold-outline-pill">CHAMBERS INTELLIGENCE</span>
          <h1>Legal Insights &amp; Updates</h1>
          <p>Case notes, procedural guides, and commentaries authored by {firm.name}.</p>
        </Reveal>
      </section>

      <section className="section-white">
        <div className="wrap">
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
                  <small className="inline-meta">
                    <Clock size={12} strokeWidth={2} aria-hidden="true" />
                    <span>{p.read}</span>
                  </small>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="insight-foot">
                  <span className="inline-meta">
                    <User size={12} strokeWidth={2} aria-hidden="true" />
                    <span>{p.by}</span>
                  </span>
                  <small>{p.date}</small>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
