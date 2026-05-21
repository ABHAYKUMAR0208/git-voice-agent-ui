import React, { useEffect, useRef, useState } from "react";
import PageShell from "../components/layout/PageShell.jsx";
import { Mic, FileText, Brain, Database, Settings, CheckCircle } from "lucide-react";

/* ─── Step data ─────────────────────────────────────────────────────────── */
const STEPS = [
  {
    num: "01", icon: Mic,
    accent: "#2563eb",
    iconBg: "bg-blue-500/10",   iconColor: "text-blue-500",
    hoverBorder: "hover:border-blue-500/40",
    title: "Voice Capture",
    desc: "The guest simply picks up the phone or speaks to the in-room device — no app, no typing, no waiting. The AI agent listens instantly with ultra-low latency, capturing every word in full fidelity.",
    bars: [6, 10, 14, 8, 16, 10, 6, 12, 8, 14],
    tag: "LiveKit",
  },
  {
    num: "02", icon: FileText,
    accent: "#0891b2",
    iconBg: "bg-cyan-500/10",   iconColor: "text-cyan-500",
    hoverBorder: "hover:border-cyan-500/40",
    title: "Speech-to-Text",
    desc: "Every spoken word is transcribed into clean, structured text within milliseconds. Fine-tuned for hospitality — understanding room-service terminology, menu items, and multi-language requests.",
    bars: [14, 8, 12, 16, 6, 10, 14, 8, 10, 12],
    tag: "Deepgram STT",
  },
  {
    num: "03", icon: Brain,
    accent: "#7c3aed",
    iconBg: "bg-purple-500/10", iconColor: "text-purple-500",
    hoverBorder: "hover:border-purple-500/40",
    title: "AI Extraction",
    desc: "The AI reads the full transcript and extracts every key detail — service category, items, room number, delivery time, and urgency. It understands context, not just keywords.",
    bars: [10, 16, 8, 14, 12, 6, 16, 8, 10, 14],
    tag: "Phi-3 Mini",
  },
  {
    num: "04", icon: Database,
    accent: "#d97706",
    iconBg: "bg-orange-500/10", iconColor: "text-orange-500",
    hoverBorder: "hover:border-orange-500/40",
    title: "CRM Storage",
    desc: "All extracted data is instantly written into the CRM as a structured, searchable record linked to the guest's profile — a permanent, auditable log for managers.",
    bars: [8, 12, 16, 6, 14, 10, 8, 16, 12, 6],
    tag: "HubSpot CRM",
  },
  {
    num: "05", icon: Settings,
    accent: "#16a34a",
    iconBg: "bg-green-500/10",  iconColor: "text-green-500",
    hoverBorder: "hover:border-green-500/40",
    title: "Smart Routing",
    desc: "The routing engine determines which department handles the request — housekeeping, room service, front desk, or maintenance — based on type, priority, and staff availability.",
    bars: [12, 6, 14, 10, 16, 8, 12, 14, 6, 10],
    tag: "Workers",
  },
  {
    num: "06", icon: CheckCircle,
    accent: "#e11d48",
    iconBg: "bg-rose-500/10",   iconColor: "text-rose-500",
    hoverBorder: "hover:border-rose-500/40",
    title: "Action Delivered",
    desc: "The assigned team fulfils the request and every action is timestamped and logged back into the CRM, closing the loop completely — zero manual entry required.",
    bars: [16, 10, 8, 14, 6, 12, 16, 8, 14, 10],
    tag: "Delivered",
  },
];

const FLOW = [
  { icon: Mic,         label: "Voice"      },
  { icon: FileText,    label: "Text"       },
  { icon: Brain,       label: "Understand" },
  { icon: Database,    label: "Store"      },
  { icon: Settings,    label: "Route"      },
  { icon: CheckCircle, label: "Action", isLast: true },
];

/* ─── Waveform bars ─────────────────────────────────────────────────────── */
function WaveformBars({ bars, color, animate }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 20, marginTop: 10 }}>
      {bars.map((h, i) => (
        <span key={i} style={{
          display: "block", width: 3, borderRadius: 2,
          background: color,
          height: animate ? h : Math.round(h * 0.38),
          opacity: animate ? 0.85 : 0.28,
          transition: `height 0.22s ease ${i * 0.035}s, opacity 0.22s ease ${i * 0.035}s`,
        }} />
      ))}
    </div>
  );
}

/* ─── Step card ─────────────────────────────────────────────────────────── */
function StepCard({ step, delay }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const Icon = step.icon;

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative rounded-2xl border border-white/5 bg-card p-6
        cursor-default overflow-hidden
        transition-all duration-200
        ${step.hoverBorder}
      `}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
        transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s, border-color 0.2s, box-shadow 0.25s`,
        boxShadow: hovered
          ? `0 8px 28px rgba(0,0,0,0.15), 0 0 0 1px ${step.accent}33`
          : "none",
      }}
    >
      {/* Top accent sweep line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: step.accent,
        borderRadius: "16px 16px 0 0",
        opacity: hovered ? 1 : 0,
        transform: hovered ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left",
        transition: "opacity 0.25s, transform 0.4s ease",
      }} />

      {/* Radial glow */}
      <div style={{
        position: "absolute", inset: 0, borderRadius: 16, pointerEvents: "none",
        background: `radial-gradient(ellipse at 50% -10%, ${step.accent}18 0%, transparent 65%)`,
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.3s",
      }} />

      {/* Number + Icon */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[28px] font-black leading-none tracking-tight text-white/[0.06]">
          {step.num}
        </span>
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${step.iconBg} ${step.iconColor} relative`}
          style={{
            transition: "transform 0.22s ease",
            transform: hovered ? "rotate(-6deg) scale(1.1)" : "rotate(0deg) scale(1)",
          }}
        >
          {hovered && (
            <div style={{
              position: "absolute", inset: -5, borderRadius: 14,
              border: `1.5px solid ${step.accent}`,
              animation: "hiwPulse 1.2s ease-out infinite",
            }} />
          )}
          <Icon size={18} />
        </div>
      </div>

      <h3 className="text-white mb-2 text-[15px] font-bold">{step.title}</h3>
      <p className="text-gray-400 text-[12.5px] leading-relaxed mb-3">{step.desc}</p>

      {/* Tag pill */}
      <div className="inline-flex rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium text-gray-400">
        {step.tag}
      </div>

      <WaveformBars bars={step.bars} color={step.accent} animate={hovered} />
    </div>
  );
}

/* ─── Row connector ─────────────────────────────────────────────────────── */
function RowConnector() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "4px 0" }}>
    </div>
  );
}

/* ─── Flow bar ──────────────────────────────────────────────────────────── */
function FlowBar() {
  return (
    <div className="hiw-flowbar mt-6 rounded-2xl border border-white/5 bg-card/50 p-4 flex flex-wrap items-center justify-center gap-1 relative overflow-hidden">
      {/* Shimmer */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundSize: "200% 100%", animation: "hiwShimmer 3s linear infinite",
        background: "linear-gradient(90deg,transparent,rgba(245,166,35,0.06),transparent)",
      }} />

      {FLOW.map((item, i) => {
        const Icon = item.icon;
        return (
          <React.Fragment key={item.label}>
            <span className={`inline-flex items-center gap-1.5 text-[13px] font-semibold tracking-wide px-2 py-1 rounded-lg whitespace-nowrap ${item.isLast ? "text-brand" : "text-gray-400"}`}>
              <Icon size={13} className={item.isLast ? "text-brand" : "text-gray-600"} />
              {item.label}
            </span>
            {i < FLOW.length - 1 && (
              <div style={{
                position: "relative", width: 30, height: 1, margin: "0 2px", flexShrink: 0,
                background: "linear-gradient(90deg,rgba(245,166,35,0.12),rgba(245,166,35,0.55),rgba(245,166,35,0.12))",
              }}>
                {[0, 0.7, 1.4].map((d) => (
                  <span key={d} style={{
                    position: "absolute", top: "50%", left: 0,
                    width: 5, height: 5, borderRadius: "50%",
                    background: "#f5a623",
                    transform: "translateY(-50%)",
                    animation: `hiwDot 2s ease-in-out ${d}s infinite`,
                  }} />
                ))}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ─── Main export ───────────────────────────────────────────────────────── */
export default function HowItWorks({ navigate, pageMode }) {
  const content = (
    <>
      <style>{`
        @keyframes hiwPulse {
          0%   { transform: scale(1);   opacity: 0.75; }
          70%  { transform: scale(1.6); opacity: 0; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes hiwDot {
          0%   { transform: translateX(0px)  translateY(-50%); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateX(30px) translateY(-50%); opacity: 0; }
        }
        @keyframes hiwShimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes hiwFadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section id="how-it-works" className="border-t border-white/5 py-24 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14" style={{ animation: "hiwFadeUp 0.55s ease 0.1s both" }}>
            <span className="text-sm font-bold uppercase tracking-widest text-brand block mb-4">
              Pipeline
            </span>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Voice-to-Action Flow
            </h2>
            <p className="mt-3 text-sm text-gray-500 max-w-xl mx-auto">
              From the moment a guest speaks to the moment service is delivered — every step automated and logged.
            </p>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-3 gap-3.5">
            {STEPS.slice(0, 3).map((s, i) => (
              <StepCard key={s.num} step={s} delay={i * 0.09} />
            ))}
          </div>

          {/* Animated S-curve connector */}
          <RowConnector />

          {/* Row 2 */}
          <div className="grid grid-cols-3 gap-3.5">
            {STEPS.slice(3).map((s, i) => (
              <StepCard key={s.num} step={s} delay={0.27 + i * 0.09} />
            ))}
          </div>

          {/* Flow bar */}
          <FlowBar />

        </div>
      </section>
    </>
  );

  // if (pageMode) {
  //   return (
  //     <PageShell
  //       navigate={navigate}
  //       badge="Pipeline"
  //       title="Voice-to-Action Flow"
  //       subtitle="From the moment a guest speaks to the moment service is delivered — every step automated and logged."
  //       glowColor="blue"
  //     >
  //       {content}
  //     </PageShell>
  //   );
  // }
  return content;
}