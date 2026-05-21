import React, { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import gitLogo from "../../git-logo.png";

const NAV_LINKS = [
  { label: "Home",      page: "home"      },
  { label: "Services",      page: "services"      },
  { label: "How It Works",  page: "how-it-works"  },
  // { label: "Architecture",  page: "architecture"  },
  { label: "CRM",           page: "crm"           },
  // { label: "Payments",      page: "payments"      },
  // { label: "FAQ",           page: "faq"           },
  { label: "Live Demo",     page: "demo", accent: true },
];

export default function Navbar({ currentPage, navigate, darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);

  function handleLink(page) {
    setOpen(false);
    navigate(page);
  }

  const borderColor = darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.07)";
  const navBg = darkMode ? "rgba(13,14,18,0.85)" : "rgba(245,246,250,0.92)";
  const textMuted = darkMode ? "#9ca3af" : "#6b7280";
  const textMain = darkMode ? "#ffffff" : "#1a1d2e";

  return (
    <nav
      className="fixed w-full top-0 backdrop-blur-xl z-40"
      style={{
        background: navBg,
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center h-16 px-6">

        {/* Logo */}
        <button onClick={() => navigate("home")} className="flex items-center gap-2.5 focus:outline-none">
          <img
            src={gitLogo}
            alt="GIT Software Technologies"
            className="h-9 w-auto object-contain"
            style={{ filter: darkMode ? "brightness(1)" : "brightness(0.9)" }}
          />
        </button>

        {/* Desktop links */}
        <div className="hidden lg:flex gap-6 text-sm font-semibold" style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: "0.04em" }}>
          {NAV_LINKS.map((l) => {
            const isActive = currentPage === l.page;
            return (
              <button
                key={l.page}
                onClick={() => handleLink(l.page)}
                className="relative pb-0.5 focus:outline-none transition-colors duration-200"
                style={{
                  color: isActive ? "#f5a623" : l.accent ? "rgba(245,166,35,0.7)" : textMuted,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = textMain; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = l.accent ? "rgba(245,166,35,0.7)" : textMuted; }}
              >
                {l.label}
                <span
                  className="absolute -bottom-[1px] left-0 h-[2px] rounded-full bg-brand transition-all duration-200"
                  style={{ width: isActive ? "100%" : "0%", background: "#f5a623" }}
                />
              </button>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center justify-center w-9 h-9 rounded-xl transition focus:outline-none"
            style={{
              background: darkMode ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
              color: darkMode ? "#fbbf48" : "#6b7280",
            }}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* CTA */}
          <button
            onClick={() => navigate("demo")}
            className="flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-bold focus:outline-none transition"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              letterSpacing: "0.06em",
              background: currentPage === "demo"
                ? "#f5a623"
                : "linear-gradient(to right, #f5a623, #fbbf48)",
              color: "#0d0e12",
              boxShadow: "0 4px 15px rgba(245,166,35,0.25)",
            }}
          >
            Test Agent
          </button>
        </div>

        {/* Mobile: toggle + dark mode */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center justify-center w-9 h-9 rounded-xl focus:outline-none"
            style={{
              background: darkMode ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
              color: darkMode ? "#fbbf48" : "#6b7280",
            }}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="focus:outline-none"
            style={{ color: textMuted }}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          className="px-6 py-6 lg:hidden"
          style={{
            borderTop: `1px solid ${borderColor}`,
            background: darkMode ? "rgba(13,14,18,0.97)" : "rgba(245,246,250,0.97)",
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => {
              const isActive = currentPage === l.page;
              return (
                <button
                  key={l.page}
                  onClick={() => handleLink(l.page)}
                  className="flex items-center justify-between w-full text-sm text-left px-4 py-3 rounded-xl transition focus:outline-none"
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    background: isActive ? "rgba(245,166,35,0.1)" : "transparent",
                    color: isActive ? "#f5a623" : l.accent ? "rgba(245,166,35,0.7)" : textMuted,
                  }}
                >
                  {l.label}
                  {isActive && <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#f5a623" }} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
