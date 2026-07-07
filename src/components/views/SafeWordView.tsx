import { useState } from "react";
import {
  Lock, Key, ShieldCheck, Check, Sparkles, MessageSquareCode, PhoneCall,
  Flashlight, Volume2, ShieldAlert,
} from "lucide-react";

interface SafeWordViewProps {
  onSimulate: () => void;
}

export function SafeWordView({ onSimulate }: SafeWordViewProps) {
  const [word, setWord] = useState("SUNFLOWER");
  const [textTriggerWord, setTextTriggerWord] = useState("COFFEE RUN");
  const [testInput, setTestInput] = useState("");
  const [testResult, setTestResult] = useState<string | null>(null);

  // Dispatch preferences state
  const [dispatchSettings, setDispatchSettings] = useState({
    silentSMS: true,
    locationShare: true,
    fakeCall: false,
    strobeLight: false,
    playSiren: false,
  });

  const handleToggle = (key: keyof typeof dispatchSettings) => {
    setDispatchSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTestWord = () => {
    const cleanedInput = testInput.trim().toUpperCase();
    if (cleanedInput === word.toUpperCase() || cleanedInput === textTriggerWord.toUpperCase()) {
      setTestResult("MATCH FOUND! Alert dispatched silently.");
      setTestInput("");
      // Trigger actual simulator flow after short delay
      setTimeout(() => {
        onSimulate();
        setTestResult(null);
      }, 1500);
    } else {
      setTestResult("Word did not match active keys. No action taken.");
      setTimeout(() => setTestResult(null), 3000);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Safe Word Setup Column */}
      <section className="col-span-12 lg:col-span-7 space-y-6">
        {/* Core Setup Card */}
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-32 h-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
          <h2 className="text-xl font-bold font-display mb-2 flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#FF4D9D]" /> Safe Word Configuration
          </h2>
          <p className="text-xs text-muted-foreground mb-6">
            Configure phrase triggers that will execute your safety dispatch pipeline instantly. Make sure it is a word you can easily remember but won't occur in normal conversations.
          </p>

          <div className="space-y-5">
            {/* Vocal Safe Word */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block mb-2">
                1. Voice Trigger Safe Word
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-3.5 text-muted-foreground">
                  <Key className="w-4 h-4 text-[#FF4D9D]" />
                </div>
                <input
                  type="text"
                  value={word}
                  onChange={(e) => setWord(e.target.value.toUpperCase())}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/10 font-mono tracking-widest text-sm focus:outline-none focus:border-[#FF4D9D] focus:ring-2 focus:ring-[#FF4D9D]/20 transition"
                  placeholder="E.G. SUNFLOWER"
                />
              </div>
              <span className="text-[10px] text-muted-foreground mt-1.5 block">
                Saying this word aloud when Ambient Listening is active will fire the emergency dispatch.
              </span>
            </div>

            {/* Written Text Trigger */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block mb-2">
                2. Keyboard Text Trigger Phrase
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-3.5 text-muted-foreground">
                  <MessageSquareCode className="w-4 h-4 text-[#7B61FF]" />
                </div>
                <input
                  type="text"
                  value={textTriggerWord}
                  onChange={(e) => setTextTriggerWord(e.target.value.toUpperCase())}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/10 font-mono tracking-widest text-sm focus:outline-none focus:border-[#7B61FF] focus:ring-2 focus:ring-[#7B61FF]/20 transition"
                  placeholder="E.G. COFFEE RUN"
                />
              </div>
              <span className="text-[10px] text-muted-foreground mt-1.5 block">
                Typing this in the messaging console or the SafeWalk quick chat widget executes silent alerts.
              </span>
            </div>
          </div>
        </div>

        {/* Action Dispatch Settings */}
        <div className="glass rounded-3xl p-6">
          <h3 className="text-sm font-semibold font-display mb-1 flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-[#2ED2A8]" /> Silent Action Dispatch Preferences
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Select the safety procedures that execute automatically when any trigger is activated.
          </p>

          <ul className="space-y-2.5">
            {[
              {
                id: "silentSMS",
                label: "Broadcast Silent Emergency SMS",
                desc: "Send pre-configured text with map coordinates to primary contacts.",
                icon: MessageSquareCode,
                color: "#FF4D9D",
              },
              {
                id: "locationShare",
                label: "Share Live GPS coordinates",
                desc: "Send your moving location link with dynamic updates.",
                icon: ShieldCheck,
                color: "#2ED2A8",
              },
              {
                id: "fakeCall",
                label: "Trigger Fake Incoming Call",
                desc: "Generates a realistic inbound call with synthetic voices to give an excuse.",
                icon: PhoneCall,
                color: "#4DA3FF",
              },
              {
                id: "strobeLight",
                label: "Flash Device Camera Strobe",
                desc: "Strobes the camera light to attract attention or blind details.",
                icon: Flashlight,
                color: "#FFB547",
              },
              {
                id: "playSiren",
                label: "Sound Loud Security Alarm",
                desc: "Plays high-decibel siren sounds if you need immediate public attention.",
                icon: Volume2,
                color: "#EF4444",
              },
            ].map((pref) => {
              const checked = dispatchSettings[pref.id as keyof typeof dispatchSettings];
              return (
                <li
                  key={pref.id}
                  onClick={() => handleToggle(pref.id as keyof typeof dispatchSettings)}
                  className={`flex items-center gap-3 p-3 rounded-2xl border transition duration-200 cursor-pointer ${
                    checked
                      ? "bg-white/[0.03] border-white/20"
                      : "bg-white/[0.01] border-white/5 opacity-60 hover:opacity-85"
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
                    style={{ background: checked ? `${pref.color}22` : "rgba(255,255,255,0.03)" }}
                  >
                    <pref.icon className="w-4.5 h-4.5" style={{ color: checked ? pref.color : "#94A3B8" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-white">{pref.label}</div>
                    <div className="text-[10px] text-muted-foreground leading-normal mt-0.5">{pref.desc}</div>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                      checked ? "bg-gradient-primary border-transparent" : "border-white/10"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Simulator Column */}
      <aside className="col-span-12 lg:col-span-5 space-y-6">
        {/* Test Console */}
        <div className="glass rounded-3xl p-5 border border-[#FF4D9D]/20 bg-[#FF4D9D]/[0.01]">
          <h3 className="text-xs font-bold text-[#FF4D9D] uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" /> Interactive Test Console
          </h3>
          <p className="text-[11px] text-muted-foreground mb-4 leading-relaxed">
            Test your inputs below. Type either your voice safe word (`{word}`) or text trigger word (`{textTriggerWord}`) to verify activation.
          </p>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Type safe word..."
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTestWord()}
              className="w-full px-3.5 py-3 rounded-2xl bg-black/40 border border-white/10 font-mono tracking-widest text-xs focus:outline-none focus:border-[#FF4D9D]"
            />

            <button
              onClick={handleTestWord}
              className="w-full py-2.5 rounded-xl bg-gradient-primary text-white text-xs font-semibold shadow-glow-pink hover:opacity-90 transition"
            >
              Verify Active Phrase
            </button>

            {testResult && (
              <div
                className={`p-3 rounded-xl border text-xs text-center font-semibold animate-in fade-in duration-200 ${
                  testResult.includes("MATCH")
                    ? "bg-[#2ED2A8]/10 border-[#2ED2A8] text-emerald-300"
                    : "bg-white/5 border-white/10 text-muted-foreground"
                }`}
              >
                {testResult}
              </div>
            )}
          </div>
        </div>

        {/* Safety checklist */}
        <div className="glass rounded-3xl p-5 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-[#7B61FF]/10 blur-2xl" />
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-2.5">
            <Sparkles className="w-4 h-4 text-[#7B61FF]" /> Safe Word Best Practices
          </h3>
          <ul className="text-[11px] text-muted-foreground space-y-2 list-none">
            <li className="flex items-start gap-1.5">
              <span className="text-[#FF4D9D] font-bold">·</span>
              <span>Select an uncommon noun like "MARIGOLD" or "ECLIPSE" instead of basic greeting phrases.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#FF4D9D] font-bold">·</span>
              <span>Say the word in varying volumes (whisper vs scream) to ensure neural voice triggers calibrate.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#FF4D9D] font-bold">·</span>
              <span>Share these safety triggers with family circles so they know silent calls mean urgent check-ins.</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
