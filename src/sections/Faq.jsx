import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import PageShell from "../components/layout/PageShell.jsx";

const FAQS = [
  { q: "What is Hotel Voice AI Agent?", a: "Hotel Voice AI Agent is a 24/7 AI-based voice assistant that allows hotel guests to request services like food, taxi, laundry, and maintenance through natural conversation. It captures voice input, processes it with AI, and triggers automated service delivery." },
  { q: "How does the voice-to-action pipeline work?", a: "The guest speaks naturally to the agent. LiveKit captures the real-time audio, Deepgram converts speech to text, and Phi-3 Mini (LLM) extracts structured data (service type, items, room number). This data is stored in HubSpot CRM, from which background workers dispatch services and process payments via PayU." },
  { q: "Why is HubSpot CRM the central data source?", a: "HubSpot CRM acts as the single source of truth for all guest interactions. Every voice request becomes a structured record. All downstream actions — food dispatch, taxi booking, maintenance assignment, payment processing — are triggered by reading CRM data. This ensures full traceability and audit trails." },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border border-white/5 bg-card transition-colors ${open ? "bg-white/[0.02]" : ""}`}>
      <button className="flex w-full cursor-pointer items-center justify-between px-6 py-5 outline-none text-left" onClick={() => setOpen(!open)}>
        <span className="text-sm font-semibold text-white">{q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ml-4 ${open ? "rotate-180 text-brand" : ""}`} />
      </button>
      {open && <div className="px-6 pb-5 text-sm leading-relaxed text-gray-400">{a}</div>}
    </div>
  );
}

export default function Faq({ navigate, pageMode }) {
  const content = (
    <section id="faq" className="border-t border-white/5 py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Your questions, <br /><span className="text-gray-500">answered.</span>
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );

  if (pageMode) {
    return (
      <PageShell
        navigate={navigate}
        badge="Support"
        title="FAQ"
        subtitle="Common questions about how GIT Voice Agent works, its architecture, and its data pipeline."
        glowColor="green"
      >
        {content}
      </PageShell>
    );
  }
  return content;
}
