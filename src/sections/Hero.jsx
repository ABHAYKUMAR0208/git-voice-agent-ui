import React from "react";
import { ArrowRight, Phone, User, Bot, PhoneOff } from "lucide-react";
import WaveformBars from "../components/ui/WaveformBars.jsx";

export default function Hero() {
  return (
    <header className="radial-glow-top relative flex min-h-screen items-center justify-center overflow-hidden pt-20 px-4">
      {/* Grid backdrop */}
      <div className="grid-bg absolute inset-0" />

      {/* Ambient blob */}
      <div className="absolute top-1/3 left-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/5 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 px-6">
        {/* ── Left: text ── */}
        <div className="flex-1 text-center lg:text-left mt-10 lg:mt-0">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-brand mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand" />
            </span>
            Live AI Voice Agents Available
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 text-white leading-tight">
            The Voice AI that <br />
            <span className="gradient-text-gold">Runs Your Hotel.</span>
          </h1>

          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Deploy a 24/7 AI agent that handles guest requests, dispatches
            services, and processes payments through natural conversation.
            Powered by LiveKit, Deepgram, and Phi-3. Built by GIT Software Technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#live-demo"
              className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-light px-8 py-4 text-sm font-semibold text-dark hover:shadow-xl hover:shadow-brand/20 transition"
            >
              Start Building
              <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#how-it-works"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white hover:border-white/20 hover:bg-white/10 transition"
            >
              View Documentation
            </a>
          </div>
        </div>

        {/* ── Right: phone mockup card ── */}
        <div className="flex-1 w-full max-w-md relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-white/10 to-transparent blur-sm" />
          <div className="relative rounded-3xl border border-white/10 bg-card p-6 shadow-2xl backdrop-blur-xl">
            {/* Top bar */}
            <div className="mb-6 flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/20 text-brand">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Room 412</p>
                  <p className="text-xs text-green-400 flex items-center gap-1">
                    <span className="block w-1.5 h-1.5 rounded-full bg-green-400" />
                    Connected
                  </p>
                </div>
              </div>
              <div className="text-xs text-gray-500">00:14</div>
            </div>

            {/* Transcript */}
            <div className="mb-6 space-y-4 rounded-xl bg-dark/50 p-5 border border-white/5">
              <div className="flex gap-3">
                <div className="mt-0.5 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <User className="w-3 h-3 text-gray-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 block mb-1">Guest</span>
                  <span className="text-sm text-gray-200">
                    "I'd like to order room service — a club sandwich and a coffee, please."
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-0.5 w-6 h-6 rounded-full bg-brand/20 flex items-center justify-center shrink-0">
                  <Bot className="w-3 h-3 text-brand" />
                </div>
                <div>
                  <span className="text-xs font-bold text-brand block mb-1">Agent</span>
                  <span className="text-sm text-white">
                    "Of course! One club sandwich and a coffee for Room 412. Shall I add anything else?"
                  </span>
                </div>
              </div>
            </div>

            {/* Waveform */}
            <div className="flex items-center justify-center py-4 h-16">
              <WaveformBars />
            </div>

            {/* End call */}
            <div className="mt-4 flex justify-center">
              <button className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500/20 text-red-500 hover:bg-red-500/30 transition">
                <PhoneOff className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
