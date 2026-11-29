import "./globals.css";
import Link from "next/link";
import Logo from "@/components/Logo";
import Navbar from "@/components/Navbar";
import SplashScreen from "@/components/SplashScreen";
import FloatingActions from "@/components/FloatingActions";
import { firm, partners, areas } from "@/lib/data";

export const metadata = {
  title: `${firm.name} | Litigation & Appellate Advocacy`,
  description: "Distinguished litigation and advisory chambers led by Danielle Blanco. Fictional placeholder template.",
  icons: { icon: "/favicon.svg" },
};

const footerNav = [
  ["Home", "/"],
  ["The Firm", "/firm"],
  ["Practice Areas", "/practiceareas"],
  ["Updates", "/updates"],
  ["Contact", "/contact"],
];

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem("db-theme");
    var next = (t === "dark" || t === "obsidian") ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <SplashScreen />

        <div className="topbar">
          <div className="topbar-inner">
            <span className="topbar-award">
              <span className="topbar-dot" />
              {firm.standing.accolades}
            </span>
            <span className="topbar-partners">
              <span>Direct Counsel Line:</span>
              {partners.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && <span className="topbar-sep">·</span>}
                  <strong>{p.name}</strong>
                  <em> {p.phone}</em>
                </span>
              ))}
            </span>
          </div>
        </div>

        <Navbar />

        <main>{children}</main>

        <footer className="footer">
          <div className="wrap footer-grid">
            <div>
              <div className="footer-brand">
                <Logo size={48} variant="dark" />
                <div>
                  <h4>{firm.short}</h4>
                  <small className="footer-tagline">{firm.tagline}</small>
                </div>
              </div>
              <p className="footer-city">{firm.city}</p>
              <p className="footer-desc">
                Distinguished trial and appellate advocacy delivering resolute courtroom counsel and strategic advisory.
              </p>
            </div>

            <div>
              <h4>Quick Navigation</h4>
              <div className="footer-links">
                {footerNav.map(([label, href]) => (
                  <Link key={href} href={href}>{label}</Link>
                ))}
              </div>
            </div>

            <div>
              <h4>Core Practice Divisions</h4>
              <div className="footer-links">
                {areas.map((a) => (
                  <Link key={a.n} href="/practiceareas">{a.title}</Link>
                ))}
              </div>
            </div>

            <div>
              <h4>Chambers</h4>
              <p className="footer-desc">{firm.address}</p>
              <p className="footer-desc">{firm.email}</p>
              <p className="footer-desc">{partners[0].phone}</p>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="wrap footer-bottom-inner">
              <p>© {firm.year} {firm.name}. All rights reserved. Fictional template placeholder content.</p>
              <p>General legal information only; does not establish an attorney-client relationship.</p>
            </div>
          </div>
        </footer>

        <FloatingActions />
      </body>
    </html>
  );
}
