"use client";
import { useEffect, useRef, useState } from "react";

export default function Reveal({
  as: Tag = "div",
  className = "",
  delay = 0,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => setVisible(true);

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const id = requestAnimationFrame(show);
      return () => cancelAnimationFrame(id);
    }

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh + 40) {
        show();
        return true;
      }
      return false;
    };

    const raf = requestAnimationFrame(() => {
      if (checkInView()) return;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
    );

    observer.observe(el);
    window.addEventListener("scroll", checkInView, { passive: true });
    window.addEventListener("hashchange", checkInView);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", checkInView);
      window.removeEventListener("hashchange", checkInView);
    };
  }, []);

  const mergedClass = [className, visible ? "is-visible" : ""]
    .filter(Boolean)
    .join(" ");

  const mergedStyle = delay
    ? { ...style, transitionDelay: `${delay}ms` }
    : style;

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={mergedClass || undefined}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}
