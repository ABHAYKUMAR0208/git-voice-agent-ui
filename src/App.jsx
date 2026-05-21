import React, { useState, useEffect } from "react";

import Navbar  from "./components/layout/Navbar.jsx";
import Footer  from "./components/layout/Footer.jsx";

import Hero          from "./sections/Hero.jsx";
import Services      from "./sections/Services.jsx";
import HowItWorks    from "./sections/HowItWorks.jsx";
import Architecture  from "./sections/Architecture.jsx";
import CrmIntegration from "./sections/CrmIntegration.jsx";
// import Payments      from "./sections/Payments.jsx";
import Faq           from "./sections/Faq.jsx";
import LiveDemo      from "./sections/LiveDemo.jsx";

const PAGE_COMPONENTS = {
  services:     (nav) => <Services     navigate={nav} pageMode />,
  "how-it-works": (nav) => <HowItWorks navigate={nav} pageMode />,
  architecture: (nav) => <Architecture navigate={nav} pageMode />,
  crm:          (nav) => <CrmIntegration navigate={nav} pageMode />,
  // payments:     (nav) => <Payments     navigate={nav} pageMode />,
  faq:          (nav) => <Faq          navigate={nav} pageMode />,
  demo:         (nav) => <LiveDemo     navigate={nav} pageMode />,
};

export default function App() {
  const [page, setPage] = useState("home");
  const [animating, setAnimating] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark/light class to <html>
  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add("dark");
      html.classList.remove("light");
      document.body.style.backgroundColor = "#0d0e12";
      document.body.style.color = "#ffffff";
    } else {
      html.classList.add("light");
      html.classList.remove("dark");
      document.body.style.backgroundColor = "#f5f6fa";
      document.body.style.color = "#1a1d2e";
    }
  }, [darkMode]);

  function navigate(target) {
    if (target === page) return;
    setAnimating(true);
    setTimeout(() => {
      setPage(target);
      setAnimating(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 200);
  }

  return (
    <div
      className="min-h-screen font-sans selection:bg-brand/30 selection:text-brand"
      style={{
        backgroundColor: darkMode ? "#0d0e12" : "#f5f6fa",
        color: darkMode ? "#ffffff" : "#1a1d2e",
      }}
    >
      <div className="noise-overlay" />
      <Navbar currentPage={page} navigate={navigate} darkMode={darkMode} setDarkMode={setDarkMode} />

      <div
        style={{
          opacity: animating ? 0 : 1,
          transform: animating ? "translateY(10px)" : "translateY(0)",
          transition: "opacity 0.2s ease, transform 0.2s ease",
        }}
      >
        {page === "home" ? (
          <main>
            <Hero navigate={navigate} darkMode={darkMode} />
            <Services navigate={navigate} darkMode={darkMode} />
            <HowItWorks navigate={navigate} darkMode={darkMode} />
            <Architecture navigate={navigate} darkMode={darkMode} />
            <CrmIntegration navigate={navigate} darkMode={darkMode} />
            {/* <Payments navigate={navigate} darkMode={darkMode} /> */}
            <Faq navigate={navigate} darkMode={darkMode} />
            <LiveDemo navigate={navigate} darkMode={darkMode} />
          </main>
        ) : (
          <main className="pt-16">
            {PAGE_COMPONENTS[page]?.(navigate)}
          </main>
        )}
        <Footer navigate={navigate} darkMode={darkMode} />
      </div>
    </div>
  );
}
