"use client";
import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    console.error("Application rendering error:", error);
  }, [error]);

  return (
    <section className="section-light">
      <div className="wrap">
        <div className="standing-card" style={{ maxWidth: "580px" }}>
          <span className="eyebrow-pill">RENDERING RECOVERY</span>
          <h2>Something went wrong</h2>
          <p className="body-muted">
            An unexpected error occurred while rendering this page. You can retry
            loading the view or return to the homepage.
          </p>
          <div className="row">
            <button type="button" className="btn-gold" onClick={() => reset()}>
              <RotateCcw size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>TRY AGAIN</span>
            </button>
            <Link href="/" className="btn-emerald-solid">
              RETURN HOME
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
