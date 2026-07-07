import { useState } from "react";
import {
  Settings, User, Shield, Lock, Bell, HelpCircle, CheckCircle, AlertCircle, RefreshCw, Key,
} from "lucide-react";

export function SettingsView() {
  const [profileName, setProfileName] = useState("Ananya");
  const [profilePhone, setProfilePhone] = useState("+91 98765 12340");
  const [dispatchDelay, setDispatchDelay] = useState(5); // seconds
  const [audioTriggerSens, setAudioTriggerSens] = useState(75); // %
  
  // Permission statuses
  const [permissions, setPermissions] = useState({
    gps: "granted",
    mic: "granted",
    push: "prompt",
  });

  const requestPermission = (key: "gps" | "mic" | "push") => {
    setPermissions(prev => ({ ...prev, [key]: "granted" }));
  };

  const handleSave = () => {
    alert("Profile configurations saved locally on device.");
  };

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Configuration Column */}
      <section className="col-span-12 lg:col-span-8 space-y-6">
        {/* User Profile */}
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-32 h-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
          <h2 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-[#FF4D9D]" /> User Profile Customizer
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Display Name</label>
              <input
                type="text"
                value={profileName}
                onChange={e => setProfileName(e.target.value)}
                className="w-full mt-1.5 px-3 py-2.5 rounded-2xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#FF4D9D]"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Mobile Number</label>
              <input
                type="tel"
                value={profilePhone}
                onChange={e => setProfilePhone(e.target.value)}
                className="w-full mt-1.5 px-3 py-2.5 rounded-2xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#FF4D9D]"
              />
            </div>
            <div className="md:col-span-2 mt-2">
              <button
                onClick={handleSave}
                className="py-2.5 px-5 rounded-xl bg-gradient-primary text-white text-xs font-semibold shadow-glow-pink hover:opacity-90 transition"
              >
                Save Profile Details
              </button>
            </div>
          </div>
        </div>

        {/* SOS Threshold and Alert configurations */}
        <div className="glass rounded-3xl p-6 space-y-6">
          <h3 className="text-sm font-semibold font-display flex items-center gap-2">
            <Shield className="w-4.5 h-4.5 text-[#7B61FF]" /> Emergency Dispatch Settings
          </h3>

          <div className="space-y-5">
            {/* Dispatch delay */}
            <div>
              <div className="flex justify-between items-center text-xs text-muted-foreground mb-1">
                <span className="font-semibold text-white">Alert Dispatch Delay</span>
                <span className="font-mono font-bold text-[#FF4D9D]">{dispatchDelay}s</span>
              </div>
              <input
                type="range"
                min={0}
                max={15}
                value={dispatchDelay}
                onChange={e => setDispatchDelay(Number(e.target.value))}
                className="w-full accent-[#FF4D9D]"
              />
              <span className="text-[9px] text-muted-foreground mt-1.5 block leading-normal">
                Countdown timer before broadcasting emergency signals. Allows you to cancel accidental voice safe-word activations.
              </span>
            </div>

            {/* Vocal sensitivity */}
            <div>
              <div className="flex justify-between items-center text-xs text-muted-foreground mb-1">
                <span className="font-semibold text-white">Audio Pattern Matching Threshold</span>
                <span className="font-mono font-bold text-[#7B61FF]">{audioTriggerSens}%</span>
              </div>
              <input
                type="range"
                min={30}
                max={95}
                value={audioTriggerSens}
                onChange={e => setAudioTriggerSens(Number(e.target.value))}
                className="w-full accent-[#7B61FF]"
              />
              <span className="text-[9px] text-muted-foreground mt-1.5 block leading-normal">
                Adjusts the local DSP trigger matching score sensitivity. Higher parameters reduce false positives but require louder vocal commands.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Permissions and System Info */}
      <aside className="col-span-12 lg:col-span-4 space-y-6">
        {/* Permission status checklist */}
        <div className="glass rounded-3xl p-5">
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
            <Lock className="w-4 h-4 text-[#2ED2A8]" /> System Permissions
          </h3>
          <p className="text-[10px] text-muted-foreground mb-4 leading-normal">
            SafeWalk-AI requires the following device configurations to protect your walks.
          </p>

          <ul className="space-y-3">
            {[
              {
                id: "gps" as const,
                label: "Precise Geolocation",
                desc: "Real-time navigation & tracking",
                status: permissions.gps,
              },
              {
                id: "mic" as const,
                label: "Microphone Access",
                desc: "Analyze ambient noise spikes",
                status: permissions.mic,
              },
              {
                id: "push" as const,
                label: "Push Notifications",
                desc: "Send check-ins and alarm warnings",
                status: permissions.push,
              },
            ].map((perm) => (
              <li key={perm.id} className="p-2.5 rounded-xl border border-white/5 bg-white/[0.01] flex justify-between items-center text-xs">
                <div>
                  <div className="font-semibold text-white">{perm.label}</div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">{perm.desc}</div>
                </div>

                {perm.status === "granted" ? (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold bg-emerald-400/5 px-2 py-0.5 rounded-md border border-emerald-400/10">
                    <CheckCircle className="w-3 h-3" /> Enabled
                  </span>
                ) : (
                  <button
                    onClick={() => requestPermission(perm.id)}
                    className="flex items-center gap-1 text-[10px] text-amber-400 font-semibold bg-amber-400/5 px-2 py-0.5 rounded-md border border-amber-400/10 hover:bg-amber-400/10 transition"
                  >
                    <AlertCircle className="w-3 h-3" /> Enable
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Diagnostic console */}
        <div className="glass rounded-3xl p-5 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-[#7B61FF]/10 blur-2xl" />
          <h3 className="text-sm font-semibold mb-2">Device Diagnostics</h3>
          <div className="space-y-2 text-[10px] text-muted-foreground font-mono">
            <div className="flex justify-between">
              <span>App Version</span>
              <span className="text-white font-semibold">1.4.2-stable</span>
            </div>
            <div className="flex justify-between">
              <span>Database Sync</span>
              <span className="text-white font-semibold flex items-center gap-1">
                Synced <RefreshCw className="w-2.5 h-2.5 animate-spin" />
              </span>
            </div>
            <div className="flex justify-between">
              <span>Secure Tokens</span>
              <span className="text-white font-semibold">AES-256 GCM</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
