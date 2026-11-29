import DivisionCardList from "@/components/DivisionCardList";
import Reveal from "@/components/Reveal";
import { areas, firm } from "@/lib/data";

export const metadata = { title: `Practice Areas | ${firm.name}` };

export default function Areas() {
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
          <span className="gold-outline-pill">STRATEGIC DIVISIONS</span>
          <h1>Practice Areas</h1>
          <p>Focused litigation, constitutional writs, corporate counsel, and private client defence.</p>
        </Reveal>
      </section>

      <section className="section-light">
        <div className="wrap">
          <DivisionCardList areas={areas} actionLabel="CONSULT ON THIS DIVISION" />
        </div>
      </section>
    </>
  );
}
