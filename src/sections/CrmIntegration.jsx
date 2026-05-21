import React from "react";
import { Database, FileText, Users, RefreshCw, ArrowRight } from "lucide-react";
import PageShell from "../components/layout/PageShell.jsx";
import LatestConversation from "./LatestConversation.jsx";

const FEATURES = [
  {
    icon: FileText,
    title: "Service Ticket Tracking",
    desc: "Every guest request creates a structured ticket — service type, items, room number, priority, and timestamps.",
  },
  {
    icon: Users,
    title: "Guest Profiles",
    desc: "Build rich guest profiles over time with preferences, past requests, and interaction history.",
  },
  {
    icon: RefreshCw,
    title: "Action Trigger Point",
    desc: "All service dispatch and payment processing actions are triggered directly from CRM data updates.",
  },
];

const TICKETS = [
  { type: "Food",    typeCls: "bg-orange-500/20 text-orange-400", room: "Room 412 - Club Sandwich",    age: "Created 2m ago",  status: "Pending",    statusCls: "bg-yellow-500/20 text-yellow-400", dim: false },
  { type: "Laundry", typeCls: "bg-purple-500/20 text-purple-400", room: "Room 205 - Express Ironing",  age: "Created 15m ago", status: "Dispatched",  statusCls: "bg-blue-500/20 text-blue-400",   dim: false },
  { type: "Maint",   typeCls: "bg-red-500/20 text-red-400",       room: "Room 310 - AC Repair",        age: "Created 1h ago",  status: "Resolved",   statusCls: "bg-green-500/20 text-green-400", dim: true  },
];

export default function CrmIntegration({ navigate, pageMode }) {
  const content = (
    <section id="crm" className="border-t border-white/5 bg-dark py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-brand block mb-4">
              CRM Integration
            </span>
            <h2 className="text-3xl font-bold text-white md:text-4xl mb-6">
              HubSpot as the Central Brain
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Every interaction is synchronized. We don't just act on voice commands; we log them
              structurally to ensure full traceability, audit trails, and data-driven hospitality.
            </p>
            <div className="space-y-6">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">{title}</h3>
                    <p className="text-sm text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: live feed card */}
          <div className="bg-card border border-white/10 rounded-2xl p-8 shadow-xl">
            <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
              <div className="flex items-center gap-2 text-white font-bold">
                <Database className="w-5 h-5 text-brand" />
                CRM Live Feed
              </div>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
            </div>
            <div className="space-y-4">
              {TICKETS.map((t) => (
                <div key={t.room} className={`flex items-center justify-between bg-dark/50 p-3 rounded-lg border border-white/5 ${t.dim ? "opacity-60" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${t.typeCls}`}>{t.type}</span>
                    <div>
                      <p className="text-sm text-white">{t.room}</p>
                      <p className="text-xs text-gray-500">{t.age}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${t.statusCls}`}>{t.status}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs">
              <span className="rounded-lg bg-white/5 px-3 py-2 text-gray-400">Voice Data In</span>
              <ArrowRight className="w-4 h-4 text-brand" />
              <span className="rounded-lg bg-brand/10 px-3 py-2 text-brand font-bold border border-brand/20">HubSpot CRM</span>
              <ArrowRight className="w-4 h-4 text-brand" />
              <span className="rounded-lg bg-white/5 px-3 py-2 text-gray-400">Workers Read</span>
            </div>
          </div>
        </div>

        {/* Latest Conversation Widget */}
        <LatestConversation />
      </div>
    </section>
  );

  // if (pageMode) {
  //   return (
  //     <PageShell
  //       navigate={navigate}
  //       badge="Deep Dive"
  //       title="CRM Integration"
  //       subtitle="Every guest interaction captured, structured, and synced — powering real-time hospitality at scale."
  //       glowColor="brand"
  //     >
  //       {content}
  //     </PageShell>
  //   );
  // }
  return content;
}