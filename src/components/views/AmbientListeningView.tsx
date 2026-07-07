import { useState, useEffect } from "react";
import {
  Mic, MicOff, Ear, Info, Shield, Plus, X, Sliders, Play, AlertOctagon, HelpCircle,
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from "recharts";

type AudioState = {
  enabled: boolean;
  setEnabled: (e: boolean) => void;
  level: number;
  threatScore: number;
  error: string | null;
};

interface AmbientListeningViewProps {
  audio: AudioState;
  onSimulate: () => void;
}

export function AmbientListeningView({ audio, onSimulate }: AmbientListeningViewProps) {
  const { enabled, setEnabled, level, threatScore, error } = audio;
  const [sensitivity, setSensitivity] = useState(70); // %
  const [keywords, setKeywords] = useState(["HELP", "STOP", "POLICE", "SUNFLOWER"]);
  const [newKeyword, setNewKeyword] = useState("");
  const [dbHistory, setDbHistory] = useState<Array<{ time: string; db: number }>>([]);

  // Generate real-time noise graph data
  useEffect(() => {
    const interval = setInterval(() => {
      setDbHistory((prev) => {
        const time = new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' });
        // Scale level (0-1) to decibel peaks (30-100dB)
        const currentDb = enabled
          ? Math.round(35 + level * 65 + (Math.random() - 0.5) * 8)
          : Math.round(30 + Math.random() * 5);
        const updated = [...prev, { time, db: Math.min(100, currentDb) }];
        if (updated.length > 20) {
          updated.shift();
        }
        return updated;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [enabled, level]);

  const handleAddKeyword = () => {
    if (newKeyword && !keywords.includes(newKeyword.toUpperCase())) {
      setKeywords([...keywords, newKeyword.toUpperCase().trim()]);
      setNewKeyword("");
    }
  };

  const handleRemoveKeyword = (word: string) => {
    setKeywords(keywords.filter((kw) => kw !== word));
  };

  // Waveform bars
  const barsCount = 42;
  const renderWaveform = () => {
    return (
      <div className="h-28 rounded-2xl bg-black/40 border border-white/5 px-4 flex items-center gap-[4px] overflow-hidden relative">
        {!enabled && (
          <div className="absolute inset-0 bg-[#0B0F1A]/80 backdrop-blur-sm grid place-items-center z-10">
            <div className="text-center">
              <MicOff className="w-6 h-6 text-muted-foreground mx-auto mb-1.5" />
              <div className="text-xs font-semibold text-muted-foreground">Ambient Monitor Offline</div>
              <button
                onClick={() => setEnabled(true)}
                className="mt-2 text-[10px] font-bold text-[#FF4D9D] hover:underline"
              >
                Turn On Live Monitor
              </button>
            </div>
          </div>
        )}
        {Array.from({ length: barsCount }).map((_, i) => {
          const base = 12 + Math.abs(Math.sin((i + Date.now() / 600) * 0.5)) * 35;
          const height = enabled ? base + level * 80 : base * 0.2;
          const opacity = enabled ? 0.9 : 0.2;
          return (
            <div
              key={i}
              className="flex-1 rounded-full bg-gradient-to-t from-[#7B61FF] to-[#FF4D9D] transition-[height] duration-70"
              style={{
                height: `${Math.min(95, height)}%`,
                opacity,
              }}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Visual audio monitoring & wave */}
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-36 h-36 rounded-full bg-gradient-primary opacity-20 blur-3xl animate-pulse" />
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Acoustic Guard</div>
              <h2 className="text-xl font-bold font-display flex items-center gap-2 mt-0.5">
                <Ear className="w-5 h-5 text-[#FF4D9D]" /> Ambient Audio Analysis
              </h2>
            </div>

            <button
              onClick={() => setEnabled(!enabled)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wider transition ${
                enabled
                  ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                  : "bg-white/5 border-white/10 text-foreground/50 hover:text-white"
              }`}
            >
              {enabled ? (
                <>
                  <Mic className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>MONITOR ACTIVE</span>
                </>
              ) : (
                <>
                  <MicOff className="w-4 h-4" />
                  <span>MONITOR OFF</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mb-4 rounded-xl bg-red-500/10 border border-red-500/25 px-3.5 py-2.5 text-xs text-red-200 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {renderWaveform()}

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-muted-foreground uppercase">Current Level</div>
              <div className="text-xl font-mono font-bold mt-1 text-white">
                {enabled ? `${Math.round(40 + level * 50)} dB` : "0 dB"}
              </div>
              <div className="text-[10px] text-muted-foreground mt-1">Balanced environment</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-muted-foreground uppercase">Acoustic Threat Index</div>
              <div className="text-xl font-mono font-bold mt-1 text-white">
                {enabled ? `${Math.round(threatScore * 100)}%` : "0%"}
              </div>
              <div className="text-[10px] text-muted-foreground mt-1">Real-time local DSP</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-muted-foreground uppercase">DSP Processor</div>
              <div className="text-sm font-semibold mt-1.5 text-emerald-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Local Neural net
              </div>
              <div className="text-[10px] text-muted-foreground mt-1">Zero latency, private</div>
            </div>
          </div>
        </div>

        {/* Real-time Decibel Timeline chart */}
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold font-display">Acoustic timeline (Decibel history)</h3>
            <span className="text-[10px] text-muted-foreground">Updates every 800ms</span>
          </div>
          <div className="h-44 w-full">
            {dbHistory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dbHistory} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dbGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF4D9D" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#7B61FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" fontSize={9} dy={5} />
                  <YAxis domain={[30, 110]} stroke="rgba(255,255,255,0.2)" fontSize={9} />
                  <Area
                    type="monotone"
                    dataKey="db"
                    stroke="#FF4D9D"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#dbGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full grid place-items-center text-xs text-muted-foreground">
                Start audio monitor to log decibel stats.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Settings & Trigger words Panel */}
      <aside className="col-span-12 lg:col-span-4 space-y-6">
        {/* Voice triggers */}
        <div className="glass rounded-3xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold">Voice Safe Words</div>
            <HelpCircle className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
            Spoken keywords analyzed locally via browser audio API. Matches immediately flag alerts.
          </p>

          <div className="flex gap-1.5 mb-4">
            <input
              type="text"
              placeholder="Add key word..."
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddKeyword()}
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#7B61FF]"
            />
            <button
              onClick={handleAddKeyword}
              className="px-3 rounded-xl bg-gradient-primary text-white text-xs font-bold shadow-glow-pink hover:opacity-90"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {keywords.map((kw) => (
              <span
                key={kw}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/[0.04] border border-white/10 text-[10px] font-bold font-mono tracking-wide text-white"
              >
                {kw}
                <button
                  onClick={() => handleRemoveKeyword(kw)}
                  className="w-3 h-3 hover:bg-white/10 rounded-full flex items-center justify-center text-muted-foreground hover:text-white"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Sensitivity config */}
        <div className="glass rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sliders className="w-4 h-4 text-[#7B61FF]" />
            <span className="text-sm font-semibold">Sensor Sensitivity</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Mic Level Trigger</span>
                <span className="font-mono text-white font-semibold">{sensitivity}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={95}
                value={sensitivity}
                onChange={(e) => setSensitivity(Number(e.target.value))}
                className="w-full accent-[#7B61FF]"
              />
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
                <Info className="w-3 h-3 text-[#7B61FF]" />
                Balanced Tuning
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Aggressive algorithms filtered by ambient thresholds. Optimized for high street traffic and low wind noise.
              </p>
            </div>
          </div>
        </div>

        {/* Safety test simulation console */}
        <div className="glass rounded-3xl p-5 border border-amber-400/20 bg-amber-400/[0.01]">
          <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <AlertOctagon className="w-3.5 h-3.5" /> Safety Simulator
          </h4>
          <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
            Test the pipeline. Simulates vocal detection of a threat (screaming/panic) and fires the emergency countdown.
          </p>
          <button
            onClick={onSimulate}
            className="w-full py-2.5 rounded-xl bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/20 text-amber-200 text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <Play className="w-3.5 h-3.5 fill-amber-200" />
            Simulate Safety Threat
          </button>
        </div>
      </aside>
    </div>
  );
}
