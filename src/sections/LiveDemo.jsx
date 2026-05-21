import React, { useState, useEffect, useRef, useCallback } from "react";
import { Plug, Activity, MessageSquare, Terminal } from "lucide-react";
import StatusPill from "../components/ui/StatusPill.jsx";
import PageShell from "../components/layout/PageShell.jsx";

// ── Constants ─────────────────────────────────────────────
const BAR_COUNT = 20;
const DEFAULT_TOKEN_URL  = "https://api.gitsoftwaretech.in/api/token";
const DEFAULT_SERVER_URL = "wss://livekit.gitsoftwaretech.in";
const DEFAULT_ROOM       = "personaplex-test";

// ── Helpers ───────────────────────────────────────────────
function timestamp() {
  return new Date().toLocaleTimeString("en-GB", { hour12: false });
}

// ── Sub-components ────────────────────────────────────────

/** Single log line */
function LogLine({ type, text }) {
  return (
    <div className={`log-line ${type}`}>
      {text}
    </div>
  );
}

/** The 20-bar audio visualizer */
function DemoVisualizer({ bars }) {
  return (
    <div className="flex items-end justify-center gap-1 h-12 my-8">
      {bars.map((bar, i) => (
        <div
          key={i}
          className={`viz-bar-demo ${bar.cls}`}
          style={{ height: `${bar.h}px` }}
        />
      ))}
    </div>
  );
}

/** Level meter row */
function LevelMeter({ label, value, color }) {
  return (
    <div className="flex items-center gap-4 text-xs text-gray-400">
      <span className="w-20 font-medium">{label}</span>
      <div className="flex-1 h-1.5 bg-dark border border-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-75 ${color}`}
          style={{ width: `${Math.min(100, value * 1.2)}%` }}
        />
      </div>
      <span className="w-8 text-right font-mono text-gray-500 log-console">
        {Math.round(value)}
      </span>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────
export default function LiveDemo({ navigate, pageMode }) {
  // Form state
  const [tokenApiUrl, setTokenApiUrl] = useState(DEFAULT_TOKEN_URL);
  const [serverUrl, setServerUrl]     = useState(DEFAULT_SERVER_URL);
  const [roomName, setRoomName]       = useState(DEFAULT_ROOM);
  const [token, setToken]             = useState("");
  const [tokenStatus, setTokenStatus] = useState({ text: "", cls: "" });

  // Connection state
  const [connStatus, setConnStatus]   = useState("idle"); // idle | connecting | connected | error
  const [connText, setConnText]       = useState("Disconnected");
  const [phase, setPhase]             = useState("idle"); // idle | connected

  // Audio levels
  const [micLevel, setMicLevel]       = useState(0);
  const [agentLevel, setAgentLevel]   = useState(0);

  // Visualizer bars
  const [bars, setBars] = useState(
    Array.from({ length: BAR_COUNT }, () => ({ h: 4, cls: "" }))
  );

  // Transcript & logs
  const [transcript, setTranscript]   = useState("");
  const [logs, setLogs]               = useState([
    { type: "info", text: `${timestamp()}  Ready — click 'Get Token' then 'Connect'` },
  ]);

  // Mic toggle
  const [micEnabled, setMicEnabled]   = useState(true);

  // Refs for live values inside animation loop
  const roomRef        = useRef(null);
  const micAnalyserRef = useRef(null);
  const agentAnalyserRef = useRef(null);
  const animFrameRef   = useRef(null);
  const transcriptRef  = useRef(null);
  const logRef         = useRef(null);

  // Auto-scroll transcript & log
  useEffect(() => { if (transcriptRef.current) transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight; }, [transcript]);
  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [logs]);

  const addLog = useCallback((msg, type = "info") => {
    setLogs((prev) => [...prev, { type, text: `${timestamp()}  ${msg}` }]);
  }, []);

  // ── Token fetch ──────────────────────────────────────────
  async function getToken() {
    if (!tokenApiUrl) { addLog("Enter a Token API URL first", "error"); return; }
    setTokenStatus({ text: "(fetching...)", cls: "text-yellow-500" });
    try {
      const url = new URL(tokenApiUrl);
      url.searchParams.set("room", roomName);
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setToken(data.token);
      setServerUrl(data.url);
      setTokenStatus({ text: `(${data.identity})`, cls: "text-green-400" });
      addLog(`Token issued for ${data.identity} → room "${data.room}"`, "success");
    } catch (e) {
      addLog(`Token fetch failed: ${e.message}`, "error");
      setTokenStatus({ text: "(failed)", cls: "text-red-400" });
    }
  }

  // ── Mic analyser setup ───────────────────────────────────
  async function setupMicAnalyser() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      micAnalyserRef.current = analyser;
    } catch {
      addLog("Could not set up mic analyser (optional)", "warn");
    }
  }

  // ── Visualizer loop ──────────────────────────────────────
  function startVisualizerLoop() {
    function tick() {
      const micData = micAnalyserRef.current
        ? new Uint8Array(micAnalyserRef.current.frequencyBinCount)
        : null;
      const agentData = agentAnalyserRef.current
        ? new Uint8Array(agentAnalyserRef.current.frequencyBinCount)
        : null;

      let micAvg = 0;
      if (micAnalyserRef.current && micData) {
        micAnalyserRef.current.getByteFrequencyData(micData);
        micAvg = micData.reduce((a, b) => a + b, 0) / micData.length;
      }
      let agentAvg = 0;
      if (agentAnalyserRef.current && agentData) {
        agentAnalyserRef.current.getByteFrequencyData(agentData);
        agentAvg = agentData.reduce((a, b) => a + b, 0) / agentData.length;
      }

      setMicLevel(micAvg);
      setAgentLevel(agentAvg);

      setBars(
        Array.from({ length: BAR_COUNT }, (_, i) => {
          const isMic = i < BAR_COUNT / 2;
          const base  = isMic ? micAvg : agentAvg;
          const noise = Math.random() * base * 0.5;
          const h     = Math.min(48, Math.max(4, (base + noise) * 0.5));
          const cls   = isMic
            ? micAvg > 5 ? "mic-active" : ""
            : agentAvg > 5 ? "agent-active" : "";
          return { h, cls };
        })
      );

      animFrameRef.current = requestAnimationFrame(tick);
    }
    animFrameRef.current = requestAnimationFrame(tick);
  }

  function stopVisualizerLoop() {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setBars(Array.from({ length: BAR_COUNT }, () => ({ h: 4, cls: "" })));
    setMicLevel(0);
    setAgentLevel(0);
  }

  // ── Connect ──────────────────────────────────────────────
  async function connect() {
    if (!token) { addLog("Get a token first", "error"); return; }

    // LiveKit must be loaded from CDN (UMD global)
    const LivekitClient = window.LivekitClient;
    if (!LivekitClient) {
      addLog("LiveKit SDK not loaded. Add the CDN script to index.html", "error");
      return;
    }

    setConnStatus("connecting");
    setConnText("Connecting...");
    addLog("Connecting to LiveKit...");

    try {
      const room = new LivekitClient.Room({ adaptiveStream: true, dynacast: true });
      roomRef.current = room;

      room.on(LivekitClient.RoomEvent.Connected, async () => {
        setConnStatus("connected");
        setConnText("Connected — speak now");
        setPhase("connected");
        addLog("LiveKit room connected", "success");
        startVisualizerLoop();
      });

      room.on(LivekitClient.RoomEvent.Disconnected, () => {
        setConnStatus("idle");
        setConnText("Disconnected");
        setPhase("idle");
        addLog("Disconnected from room");
        stopVisualizerLoop();
        roomRef.current = null;
      });

      room.on(LivekitClient.RoomEvent.ParticipantConnected, (p) => {
        addLog(`Participant joined: ${p.identity}`, "success");
      });

      room.on(LivekitClient.RoomEvent.TrackSubscribed, (track, _pub, participant) => {
        addLog(`Track subscribed: ${track.kind} from ${participant.identity}`);
        if (track.kind === "audio") {
          const audioEl = track.attach();
          audioEl.autoplay = true;
          document.body.appendChild(audioEl);
          addLog("Agent audio attached — you should hear it!", "success");

          try {
            const ctx = new AudioContext();
            const tracks = audioEl.srcObject?.getAudioTracks?.() ?? [];
            if (tracks.length) {
              const src = ctx.createMediaStreamSource(new MediaStream([tracks[0]]));
              const analyser = ctx.createAnalyser();
              analyser.fftSize = 64;
              src.connect(analyser);
              agentAnalyserRef.current = analyser;
            }
          } catch { /* optional */ }
        }
      });

      room.on(LivekitClient.RoomEvent.DataReceived, (payload) => {
        try {
          const text = new TextDecoder().decode(payload);
          if (text.trim()) {
            addLog(`🧠 Agent: ${text}`, "info");
            setTranscript((prev) => (prev ? prev + " " + text : text));
          }
        } catch { /* ignore */ }
      });

      await room.connect(serverUrl, token);
      await room.localParticipant.setMicrophoneEnabled(true);
      addLog("Microphone enabled", "success");
      await setupMicAnalyser();

    } catch (err) {
      setConnStatus("error");
      setConnText("Connection failed");
      addLog(`Connection error: ${err.message}`, "error");
    }
  }

  // ── Disconnect ───────────────────────────────────────────
  async function disconnect() {
    if (!roomRef.current) { addLog("Not connected", "warn"); return; }
    addLog("Disconnecting...", "warn");
    try { await roomRef.current.disconnect(); } catch (e) { addLog(`Error: ${e.message}`, "error"); }
    roomRef.current = null;
    setMicEnabled(true);
    addLog("Disconnected successfully", "success");
  }

  // ── Mic toggle ───────────────────────────────────────────
  async function toggleMic() {
    if (!roomRef.current) return;
    const next = !micEnabled;
    setMicEnabled(next);
    await roomRef.current.localParticipant.setMicrophoneEnabled(next);
    addLog(`Microphone ${next ? "enabled" : "muted"}`, next ? "success" : "warn");
  }

  // ── Render ───────────────────────────────────────────────
  const content = (
    <section id="live-demo" className="border-t border-white/5 bg-dark relative py-24 px-4">
      {/* Background glow */}
      <div className="absolute inset-0 flex justify-center pointer-events-none opacity-50">
        <div className="h-[400px] w-[600px] rounded-full bg-brand/5 blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Status pill */}
        <div className="flex justify-center mb-10">
          <StatusPill status={connStatus} text={connText} />
        </div>

        {/* Dashboard grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* ── Left column ── */}
          <div className="space-y-8">
            {/* Config card */}
            <div className="bg-card border border-white/5 rounded-2xl p-7 shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <Plug className="w-4 h-4 text-gray-500" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Connection Details
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Token API URL",    value: tokenApiUrl, set: setTokenApiUrl },
                  { label: "LiveKit Server URL",value: serverUrl,   set: setServerUrl },
                  { label: "Room Name",         value: roomName,    set: setRoomName },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">
                      {f.label}
                    </label>
                    <input
                      type="text"
                      value={f.value}
                      onChange={(e) => f.set(e.target.value)}
                      className="w-full bg-dark border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:border-brand outline-none transition"
                    />
                  </div>
                ))}

                <div>
                  <label className="flex justify-between items-center text-xs font-medium text-gray-500 mb-1.5">
                    Access Token
                    <span className={`font-normal ${tokenStatus.cls}`}>{tokenStatus.text}</span>
                  </label>
                  <input
                    type="text"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Click 'Get Token' or paste manually..."
                    className="w-full bg-dark border border-white/10 rounded-lg px-4 py-2.5 text-sm text-gray-400 focus:border-brand outline-none transition"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 mt-6">
                {phase === "idle" ? (
                  <>
                    <button
                      onClick={getToken}
                      className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl text-sm font-semibold transition"
                    >
                      Get Token
                    </button>
                    <button
                      onClick={connect}
                      className="flex-1 bg-brand hover:bg-brand-light text-dark py-3 rounded-xl text-sm font-bold transition shadow-lg shadow-brand/20"
                    >
                      Connect
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={disconnect}
                      className="flex-1 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-400 py-3 rounded-xl text-sm font-bold transition"
                    >
                      Disconnect
                    </button>
                    <button
                      onClick={toggleMic}
                      className={`w-14 py-3 rounded-xl text-lg flex items-center justify-center transition ${
                        micEnabled
                          ? "bg-white/10 hover:bg-white/20 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {micEnabled ? "🎤" : "🔇"}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Audio visualizer card */}
            <div className="bg-card border border-white/5 rounded-2xl p-7 shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-4 h-4 text-gray-500" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Audio Stream
                </h3>
              </div>

              <DemoVisualizer bars={bars} />

              <div className="space-y-4">
                <LevelMeter label="Your Mic" value={micLevel}   color="bg-blue-500" />
                <LevelMeter label="AI Agent" value={agentLevel} color="bg-brand" />
              </div>
            </div>
          </div>

          {/* ── Right column ── */}
          <div className="space-y-8 flex flex-col h-full">
            {/* Transcript card */}
            <div className="bg-card border border-white/5 rounded-2xl p-7 shadow-xl flex-1 flex flex-col min-h-[200px]">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-4 h-4 text-gray-500" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Agent Monologue
                </h3>
              </div>
              <div
                ref={transcriptRef}
                className="flex-1 bg-dark/50 border border-white/5 rounded-xl p-5 text-sm text-gray-300 italic leading-relaxed overflow-y-auto"
              >
                {transcript || (
                  <span className="text-gray-600 not-italic">Awaiting monologue...</span>
                )}
              </div>
            </div>

            {/* System log card */}
            <div className="bg-card border border-white/5 rounded-2xl p-7 shadow-xl h-[280px] flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-4 h-4 text-gray-500" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  System Log
                </h3>
              </div>
              <div
                ref={logRef}
                className="log-console flex-1 bg-[#0a0a0a] border border-white/5 rounded-xl p-4 overflow-y-auto shadow-inner"
              >
                {logs.map((l, i) => (
                  <LogLine key={i} type={l.type} text={l.text} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // if (pageMode) {
  //   return (
  //     <PageShell
  //       navigate={navigate}
  //       badge="Interactive Test"
  //       title="Live AI Agent Demo"
  //       subtitle={<>Audio In → GIT Agent → Audio Out.<br />Connect in seconds and talk to GIT Voice Agent directly.</>}
  //       glowColor="brand"
  //     >
  //       {content}
  //     </PageShell>
  //   );
  // }
  return content;
}
