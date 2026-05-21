import React from "react";
import gitLogo from "../../git-logo.png";

// const techStack = ["LiveKit", "Deepgram", "Phi-3", "HubSpot", "FastAPI"];

export default function Footer({ navigate, darkMode }) {
  const borderColor = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.07)";
  const bg = darkMode ? "#0d0e12" : "#f5f6fa";
  const textMuted = darkMode ? "#6b7280" : "#9ca3af";
  const textSub = darkMode ? "#4b5563" : "#d1d5db";
  // const pillBg = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";

  const columns = [
    {
      title: "Product",
      links: [
        { label: "Services",      page: "services" },
        { label: "How It Works",  page: "how-it-works" },
        { label: "Architecture",  page: "architecture" },
        { label: "CRM",           page: "crm" },
        { label: "Payments",      page: "payments" },
        { label: "Live Demo",     page: "demo" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", page: null },
        { label: "API Reference", page: null },
        { label: "Setup Guide",   page: null },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About GIT",        page: null, href: "https://gitsoftwaretech.com/#about" },
        { label: "Contact Us",       page: null, href: "https://gitsoftwaretech.com/#contact" },
        { label: "Privacy Policy",   page: null },
      ],
    },
  ];

  return (
    <footer style={{ borderTop: `1px solid ${borderColor}`, background: bg, paddingTop: "4rem", paddingBottom: "2rem" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 mb-16">
          <div className="lg:col-span-2">
            <button onClick={() => navigate?.("home")} className="mb-4 flex items-center gap-2.5 focus:outline-none">
              <img
                src={gitLogo}
                alt="GIT Software Technologies"
                className="h-10 w-auto object-contain"
                style={{ filter: darkMode ? "brightness(1)" : "brightness(0.85)" }}
              />
            </button>
            <p className="max-w-xs text-sm leading-relaxed mb-2" style={{ color: textMuted }}>
              GIT Voice Agent — 24/7 AI-powered voice assistant built by GIT Software Technologies.
            </p>
            <a
              href="https://gitsoftwaretech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold"
              style={{ color: "#f5a623" }}
            >
              gitsoftwaretech.com ↗
            </a>
            {/* <div className="flex flex-wrap gap-2 mt-4">
              {techStack.map((t) => (
                <span key={t} className="rounded-full px-2.5 py-1 text-[10px] font-medium" style={{ background: pillBg, color: textMuted }}>
                  {t}
                </span>
              ))}
            </div> */}
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4
                className="mb-4 text-xs font-bold uppercase tracking-widest"
                style={{ color: textSub, fontFamily: "'Rajdhani', sans-serif" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.page ? (
                      <button
                        onClick={() => navigate?.(link.page)}
                        className="text-sm transition focus:outline-none"
                        style={{ color: textMuted }}
                        onMouseEnter={e => e.currentTarget.style.color = darkMode ? "#ffffff" : "#1a1d2e"}
                        onMouseLeave={e => e.currentTarget.style.color = textMuted}
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href || "#"}
                        target={link.href ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm transition"
                        style={{ color: textMuted }}
                        onMouseEnter={e => e.currentTarget.style.color = darkMode ? "#ffffff" : "#1a1d2e"}
                        onMouseLeave={e => e.currentTarget.style.color = textMuted}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row text-xs"
          style={{ borderTop: `1px solid ${borderColor}`, color: textSub }}
        >
          <p>© 2025 GIT Software Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/company/git-software-technologies" },
              { label: "Website", href: "https://gitsoftwaretech.com" },
              { label: "Contact", href: "https://gitsoftwaretech.com/contact-us" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition"
                style={{ color: textSub }}
                onMouseEnter={e => e.currentTarget.style.color = darkMode ? "#ffffff" : "#1a1d2e"}
                onMouseLeave={e => e.currentTarget.style.color = textSub}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
