"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { firm } from "@/lib/data";
import { useAppStore } from "@/store/useAppStore";

const nav = [
  ["HOME", "/"],
  ["THE FIRM", "/firm"],
  ["PRACTICE AREAS", "/practiceareas"],
  ["UPDATES", "/updates"],
  ["CONTACT", "/contact"],
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const open = useAppStore((s) => s.mobileMenuOpen);
  const setOpen = useAppStore((s) => s.setMobileMenuOpen);
  const toggleOpen = useAppStore((s) => s.toggleMobileMenu);

  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="header-inner">
        <Link href="/" className="brand">
          <Logo size={46} variant="auto" />
          <span className="brand-text">
            <span className="brand-name">
              <span className="brand-first">{firm.shortFirst}</span>{" "}
              <span className="brand-second">{firm.shortSecond}</span>
            </span>
            <span className="brand-sub">
              <span className="brand-line" />
              <span className="brand-tag">{firm.tagline}</span>
              <span className="brand-line" />
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-desktop" aria-label="Main navigation">
          {nav.map(([label, href]) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`nav-link ${active ? "active" : ""}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <ThemeSwitcher />

          <Link href="/contact" className="nav-cta">
            <Mail size={15} strokeWidth={2} aria-hidden="true" />
            <span>SEND EMAIL</span>
          </Link>

          <button
            type="button"
            className={`menu-btn ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={toggleOpen}
          >
            {open ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      <nav className={`mobile-drawer ${open ? "open" : ""}`} aria-label="Mobile navigation">
        {nav.map(([label, href]) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`mobile-link ${active ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          );
        })}
        <Link href="/contact" className="mobile-cta" onClick={() => setOpen(false)}>
          SEND EMAIL / REQUEST REVIEW
        </Link>
      </nav>
    </header>
  );
}
