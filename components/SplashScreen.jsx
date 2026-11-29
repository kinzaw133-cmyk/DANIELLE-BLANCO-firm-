"use client";
import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [phase, setPhase] = useState("show"); // "show" | "exit" | "done"

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const holdMs = reduced ? 150 : 1150;
    const exitMs = reduced ? 150 : 500;

    const t1 = setTimeout(() => setPhase("exit"), holdMs);
    const t2 = setTimeout(() => setPhase("done"), holdMs + exitMs);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`splash ${phase === "exit" ? "splash-exit" : ""}`}
      role="status"
      aria-label="Loading Danielle Blanco Advocacia"
      onClick={() => setPhase("exit")}
    >
      <div className="splash-card">
        <img
          src="/logo-full-dark.png"
          alt="Danielle Blanco Advocacia"
          width={220}
          height={211}
          className="splash-logo"
        />
        <div className="splash-bar">
          <span className="splash-progress" />
        </div>
        <p className="splash-sub">LITIGATION &amp; APPELLATE ADVOCACY</p>
      </div>
    </div>
  );
}
