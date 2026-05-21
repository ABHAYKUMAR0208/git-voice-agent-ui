import React from "react";

/**
 * StatusPill
 * Props:
 *   status: "idle" | "connecting" | "connected" | "error"
 *   text:   string label
 */
export default function StatusPill({ status = "idle", text = "Disconnected" }) {
  const stateClass =
    status === "connected"
      ? "connected"
      : status === "connecting"
      ? "connecting"
      : status === "error"
      ? "error"
      : "";

  return (
    <div
      className={`status-pill inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-sm font-medium border border-white/10 bg-white/5 text-gray-400 ${stateClass}`}
    >
      <span className="status-dot w-2.5 h-2.5 rounded-full bg-gray-500" />
      <span>{text}</span>
    </div>
  );
}
