import React from "react";
import { ArrowLeft } from "lucide-react";

export default function PageShell({ navigate, badge, title, subtitle, glowColor = "brand", children }) {
  const glowMap = {
    brand:  "bg-brand/10",
    cyan:   "bg-cyan-500/10",
    purple: "bg-purple-500/10",
    orange: "bg-orange-500/10",
    green:  "bg-green-500/10",
    blue:   "bg-blue-500/10",
  };

  const borderMap = {
    brand:  "border-brand/20",
    cyan:   "border-cyan-500/20",
    purple: "border-purple-500/20",
    orange: "border-orange-500/20",
    green:  "border-green-500/20",
    blue:   "border-blue-500/20",
  };

  const badgeMap = {
    brand:  "text-brand",
    cyan:   "text-cyan-400",
    purple: "text-purple-400",
    orange: "text-orange-400",
    green:  "text-green-400",
    blue:   "text-blue-400",
  };

  return (
    <div className="bg-dark min-h-screen">
      <div className="max-w-6xl mx-auto px-4 pt-10 pb-4">
      

        {/* Hero banner */}
        <div className={`relative rounded-3xl overflow-hidden border ${borderMap[glowColor]} px-8 py-14 text-center mb-16`}>
          {/* Glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-56 w-[500px] ${glowMap[glowColor]} blur-[90px] rounded-full`} />
          </div>
          {/* Grid subtle backdrop */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} />

          <span className={`relative text-xs font-bold uppercase tracking-widest ${badgeMap[glowColor]} block mb-4`}>
            {badge}
          </span>
          <h1 className="relative text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="relative text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {children}
    </div>
  );
}
