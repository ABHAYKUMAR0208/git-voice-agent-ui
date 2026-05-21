import React, { useState, useCallback } from "react";
import {
  MessageSquare,
  Search,
  RefreshCw,
  AlertCircle,
  ChevronRight,
  Clock,
  Hash,
  Utensils,
  BedDouble,
  Loader2,
  CheckCircle2,
  Info,
} from "lucide-react";

// ── Helpers ──────────────────────────────────────────────────────────────────

const BASE_URL = "https://api.gitsoftwaretech.in";

function serviceLabel(type) {
  const map = {
    food_order: "Food Order",
    laundry:    "Laundry",
    taxi:       "Taxi",
    maintenance:"Maintenance",
    payment:    "Payment",
  };
  return map[type] ?? type?.replace(/_/g, " ") ?? "—";
}

function serviceColors(type) {
  const map = {
    food_order:  { bg: "bg-orange-500/15", text: "text-orange-400", border: "border-orange-500/25" },
    laundry:     { bg: "bg-purple-500/15", text: "text-purple-400", border: "border-purple-500/25" },
    taxi:        { bg: "bg-cyan-500/15",   text: "text-cyan-400",   border: "border-cyan-500/25"   },
    maintenance: { bg: "bg-red-500/15",    text: "text-red-400",    border: "border-red-500/25"    },
    payment:     { bg: "bg-green-500/15",  text: "text-green-400",  border: "border-green-500/25"  },
  };
  return map[type] ?? { bg: "bg-brand/10", text: "text-brand", border: "border-brand/20" };
}

function statusColors(status) {
  const s = status?.toLowerCase();
  if (s === "pending")    return { bg: "bg-yellow-500/15", text: "text-yellow-400", dot: "bg-yellow-400" };
  if (s === "dispatched") return { bg: "bg-blue-500/15",   text: "text-blue-400",   dot: "bg-blue-400"   };
  if (s === "resolved")   return { bg: "bg-green-500/15",  text: "text-green-400",  dot: "bg-green-400"  };
  return                         { bg: "bg-gray-500/15",   text: "text-gray-400",   dot: "bg-gray-400"   };
}

function parseItems(raw) {
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
}

// ── Field row ────────────────────────────────────────────────────────────────

function FieldRow({ label, value, mono = false }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 border-b border-white/5 last:border-0">
      <span className="text-xs text-gray-500 font-medium shrink-0 w-36">{label}</span>
      <span className={`text-sm text-white text-right ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}

// ── Item chip ────────────────────────────────────────────────────────────────

function ItemChip({ name, quantity }) {
  return (
    <div className="flex items-center gap-2 bg-dark/60 border border-white/8 rounded-lg px-3 py-2">
      <Utensils className="w-3.5 h-3.5 text-brand shrink-0" />
      <span className="text-sm text-white">{name}</span>
      <span className="ml-auto text-xs font-bold text-brand bg-brand/10 rounded px-1.5 py-0.5">
        ×{quantity}
      </span>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function LatestConversation() {
  const [sessionId, setSessionId] = useState("");
  const [data,      setData]      = useState(null);
  const [status,    setStatus]    = useState("idle"); // idle | loading | success | error
  const [errMsg,    setErrMsg]    = useState("");

  const fetchConversation = useCallback(async (id) => {
    const sid = (id ?? sessionId).trim();
    if (!sid) { setErrMsg("Please enter a session ID."); setStatus("error"); return; }

    setStatus("loading");
    setErrMsg("");
    setData(null);

    try {
      const res = await fetch(`${BASE_URL}/api/crm/latest?session_id=${encodeURIComponent(sid)}`);
      if (!res.ok) throw new Error(`Server returned ${res.status} ${res.statusText}`);
      const raw = await res.json();
      // API may return a JSON string wrapper — unwrap if needed
      const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      setData(parsed);
      setStatus("success");
    } catch (e) {
      setErrMsg(e.message ?? "Unknown error");
      setStatus("error");
    }
  }, [sessionId]);

  // ── Derived display values ───────────────────────────────────────────────

  const svcColors  = data ? serviceColors(data.service_type)   : {};
  const stColors   = data ? statusColors(data.fields?.status)  : {};
  const items      = data ? parseItems(data.fields?.items)     : [];
  const urgencyMap = { normal: "🟢 Normal", high: "🔴 High", low: "⚪ Low" };

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="mt-12 bg-card border border-white/8 rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-7 py-5 border-b border-white/5 bg-dark/40">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="w-4 h-4 text-brand" />
          <span className="text-sm font-bold uppercase tracking-widest text-gray-300">
            Latest Conversation
          </span>
        </div>

        {/* Live dot */}
        <span className="flex items-center gap-1.5 text-xs text-gray-500">
          <span className="relative flex h-2 w-2">
            {status === "success" && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            )}
            <span className={`relative inline-flex rounded-full h-2 w-2 ${status === "success" ? "bg-green-500" : "bg-gray-600"}`} />
          </span>
          {status === "success" ? "Live" : "Waiting"}
        </span>
      </div>

      {/* Session ID input */}
      <div className="px-7 py-5 border-b border-white/5">
        <label className="block text-xs font-medium text-gray-500 mb-2">
          Session ID
        </label>
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
            <input
              type="text"
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchConversation()}
              placeholder="e.g. f5a4d95c-5f57-4649-b3b6-ab0bf88f9b2b"
              className="w-full bg-dark border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-brand outline-none transition font-mono"
            />
          </div>
          <button
            onClick={() => fetchConversation()}
            disabled={status === "loading"}
            className="flex items-center gap-2 bg-brand hover:bg-brand-light disabled:opacity-50 disabled:cursor-not-allowed text-dark px-5 py-2.5 rounded-xl text-sm font-bold transition shadow-lg shadow-brand/20"
          >
            {status === "loading" ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
            {status === "loading" ? "Fetching…" : "Fetch"}
          </button>

          {data && (
            <button
              onClick={() => fetchConversation()}
              title="Refresh"
              className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="px-7 py-6 min-h-[180px]">
        {/* Idle */}
        {status === "idle" && (
          <div className="flex flex-col items-center justify-center py-10 text-center gap-3">
            <Info className="w-8 h-8 text-gray-700" />
            <p className="text-sm text-gray-500">Enter a session ID above to view the latest conversation data.</p>
          </div>
        )}

        {/* Loading */}
        {status === "loading" && (
          <div className="flex flex-col items-center justify-center py-10 gap-3">
            <Loader2 className="w-7 h-7 text-brand animate-spin" />
            <p className="text-sm text-gray-500">Fetching conversation…</p>
          </div>
        )}

        {/* Error */}
        {status === "error" && (
          <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-5 py-4 mt-2">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-400 mb-0.5">Failed to fetch conversation</p>
              <p className="text-xs text-red-300/70">{errMsg}</p>
            </div>
          </div>
        )}

        {/* Success */}
        {status === "success" && data && (
          <div className="space-y-6 animate-[fadeSlideIn_0.3s_ease_forwards]">
            {/* Top summary row */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Service type pill */}
              <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg border ${svcColors.bg} ${svcColors.text} ${svcColors.border}`}>
                <BedDouble className="w-3.5 h-3.5" />
                {serviceLabel(data.service_type)}
              </span>

              {/* Status */}
              {data.fields?.status && (
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg ${stColors.bg} ${stColors.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${stColors.dot}`} />
                  {data.fields.status.charAt(0).toUpperCase() + data.fields.status.slice(1)}
                </span>
              )}

              {/* HubSpot ID */}
              {data.hubspot_record_id && (
                <span className="ml-auto flex items-center gap-1 text-xs text-gray-600 font-mono">
                  <ChevronRight className="w-3 h-3" />
                  HS&nbsp;#{data.hubspot_record_id}
                </span>
              )}
            </div>

            {/* Session meta */}
            <div className="bg-dark/50 rounded-xl border border-white/5 px-5 py-1">
              <FieldRow label="Session ID"    value={data.session_id}          mono />
              <FieldRow label="Room Number"   value={data.fields?.room_number} />
              <FieldRow label="Delivery By"   value={data.fields?.delivery_deadline} />
              <FieldRow label="Urgency"       value={urgencyMap[data.fields?.urgency] ?? data.fields?.urgency} />
              {data.fields?.special_notes && (
                <FieldRow label="Special Notes" value={data.fields.special_notes} />
              )}
            </div>

            {/* Ordered items */}
            {items.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                  <Utensils className="w-3.5 h-3.5" /> Items Ordered
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {items.map((item, i) => (
                    <ItemChip key={i} name={item.name} quantity={item.quantity} />
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center gap-2 text-xs text-gray-600 pt-2 border-t border-white/5">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
              Data fetched successfully
              <span className="ml-auto flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Keyframe */}
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}