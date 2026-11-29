"use client";
import { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({
  from = 0,
  to = 100,
  suffix = "",
  prefix = "",
  duration = 1300,
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(from);
  const rafRef = useRef(null);
  const timerRef = useRef(null);
  const currentRef = useRef(from);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      currentRef.current = to;
      setDisplay(to);
      return;
    }

    const animateTo = (goal) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const startVal = currentRef.current;
      const startTime = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const next = Math.round(startVal + (goal - startVal) * eased);
        currentRef.current = next;
        setDisplay(next);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          currentRef.current = goal;
          setDisplay(goal);
        }
      };
      rafRef.current = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (timerRef.current) clearTimeout(timerRef.current);
          if (entry.isIntersecting) {
            const elapsed = performance.now();
            // Wait for initial splash screen fade (~1.2s) only on fresh load above the fold
            const delay = elapsed < 1200 ? 1200 - elapsed : 0;
            if (delay > 0) {
              timerRef.current = setTimeout(() => animateTo(to), delay);
            } else {
              animateTo(to);
            }
          } else {
            animateTo(from);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [from, to, duration]);

  return (
    <span ref={ref} className="counter-val">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
