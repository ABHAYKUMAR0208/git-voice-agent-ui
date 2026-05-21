import React from "react";
import PageShell from "../components/layout/PageShell.jsx";

const audioNodes = [
  { label: "LiveKit",  sub: "RTC / Routing" },
  { label: "Deepgram", sub: "Speech-to-Text" },
  { label: "Phi-3 Mini", sub: "LLM Processing" },
];

const actionNodes = [
  { label: "Background Workers", sub: "Task Execution",  border: "border-green-500/30", dot: "bg-green-400" },
  { label: "FastAPI Backend",    sub: "API Services",    border: "border-blue-500/30",  dot: "bg-blue-400"  },
  { label: "PayU Payments",      sub: "Payment Gateway", border: "border-cyan-500/30",  dot: "bg-cyan-400"  },
];

export default function Architecture({ navigate, pageMode }) {
  const content = (
    <section
      id="architecture"
      className="radial-glow-center relative border-t border-white/5 py-24 px-4"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-cyan block mb-4">
            System Architecture
          </span>
          <h2 className="text-3xl font-bold text-white">
            End-to-End Infrastructure
          </h2>
        </div>

        {/* Diagram card */}
        <div className="bg-card border border-white/10 rounded-3xl p-8 lg:p-12 shadow-2xl">
          {/* Guest node */}
          <div className="flex justify-center mb-6">
            <div className="text-center bg-dark border border-white/10 px-6 py-3 rounded-xl w-48 shadow-lg">
              <div className="w-2 h-2 rounded-full bg-white mx-auto mb-2" />
              <p className="text-sm font-bold text-white">Guest</p>
              <p className="text-xs text-gray-500">Voice Interface</p>
            </div>
          </div>

          {/* Connector */}
          <div className="flex justify-center -my-3">
            <div className="h-10 w-px bg-gradient-to-b from-white/20 to-purple-500/50" />
          </div>

          {/* Audio pipeline label */}
          <div className="mb-2 text-center">
            <span className="inline-block rounded-full bg-purple-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-purple-400">
              Audio Pipeline
            </span>
          </div>

          {/* Audio nodes */}
          <div className="flex justify-center mb-6">
            <div className="grid grid-cols-3 gap-4 w-full max-w-2xl">
              {audioNodes.map((n) => (
                <div
                  key={n.label}
                  className="text-center bg-dark border border-purple-500/20 px-4 py-4 rounded-xl shadow-lg"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">{n.label}</p>
                  <p className="text-xs text-gray-500">{n.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Connector */}
          <div className="flex justify-center -my-3">
            <div className="h-10 w-px bg-gradient-to-b from-purple-500/50 to-brand/50" />
          </div>

          {/* HubSpot CRM (central node) */}
          <div className="flex justify-center mb-6">
            <div className="text-center bg-dark border border-brand/40 px-8 py-5 rounded-2xl w-full max-w-md shadow-lg shadow-brand/5">
              <div className="w-3 h-3 rounded-full bg-brand mx-auto mb-2 animate-pulse" />
              <p className="text-base font-bold text-white">HubSpot CRM</p>
              <p className="text-xs text-gray-400 mt-1">Central State & Truth Source</p>
            </div>
          </div>

          {/* Branching connector (visual only) */}
          <div className="flex justify-center -mt-3 mb-6">
            <div className="w-full max-w-xs">
              <div className="h-6 w-px bg-brand/50 mx-auto" />
              <div className="border-t border-brand/30 relative">
                <div className="absolute left-0 top-0 h-6 w-px bg-gradient-to-b from-brand/30 to-green-500/40" />
                <div className="absolute right-0 top-0 h-6 w-px bg-gradient-to-b from-brand/30 to-green-500/40" />
                <div className="absolute left-1/2 top-0 h-6 w-px bg-gradient-to-b from-brand/30 to-blue-500/40 -translate-x-1/2" />
              </div>
            </div>
          </div>

          {/* Action layer label */}
          <div className="mb-3 text-center">
            <span className="inline-block rounded-full bg-green-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-green-400">
              Action Layer
            </span>
          </div>

          {/* Action nodes */}
          <div className="flex justify-center">
            <div className="grid grid-cols-3 gap-4 w-full max-w-2xl">
              {actionNodes.map((n) => (
                <div
                  key={n.label}
                  className={`text-center bg-dark border ${n.border} px-4 py-4 rounded-xl shadow-lg`}
                >
                  <div className={`w-2 h-2 rounded-full ${n.dot} mx-auto mb-2`} />
                  <p className="text-sm font-bold text-white">{n.label}</p>
                  <p className="text-xs text-gray-500">{n.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  if (pageMode) {
    return (
      <PageShell
        navigate={navigate}
        badge="System Architecture"
        title="End-to-End Infrastructure"
        subtitle="LiveKit, Deepgram, Phi-3, HubSpot and PayU — working together as one seamless pipeline."
        glowColor="purple"
      >
        {content}
      </PageShell>
    );
  }
  return content;
}
