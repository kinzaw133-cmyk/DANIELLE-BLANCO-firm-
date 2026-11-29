import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <section className="subpage-banner">
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap subpage-banner-inner">
          <span className="gold-outline-pill">404 · CHAMBERS DIRECTORY</span>
          <h1>Page Not Found</h1>
          <p>The requested chambers page or document could not be located.</p>
        </div>
      </section>

      <section className="section-light">
        <div className="wrap">
          <div className="standing-card" style={{ maxWidth: "560px" }}>
            <h3>Return to Chambers</h3>
            <p className="body-muted">
              This route does not exist or may have been moved. You can return to
              the homepage or contact our inquiry desk directly.
            </p>
            <div className="row">
              <Link href="/" className="btn-gold">
                <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>BACK TO HOME</span>
              </Link>
              <Link href="/contact" className="btn-emerald-solid">
                CONTACT CHAMBERS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
