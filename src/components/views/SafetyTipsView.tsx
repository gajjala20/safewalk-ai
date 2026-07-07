import { useState } from "react";
import {
  Lightbulb, Search, PhoneCall, Copy, CheckCircle, BookOpen, AlertTriangle, ShieldCheck,
} from "lucide-react";

export function SafetyTipsView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Checklists state
  const [checklist, setChecklist] = useState([
    { id: 1, text: "Share Live Location URL with emergency contacts", checked: true },
    { id: 2, text: "Enable Ambient Listening live microphone monitor", checked: true },
    { id: 3, text: "Set device volume to high (in case fake calls trigger)", checked: false },
    { id: 4, text: "Keep one earbud out to stay aware of surroundings", checked: false },
    { id: 5, text: "Check battery status (keep above 20%)", checked: true },
  ]);

  const toggleCheck = (id: number) => {
    setChecklist(checklist.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const helplineNumbers = [
    { title: "National Emergency Number", number: "112", desc: "All-in-one emergency SOS dispatcher" },
    { title: "Women Helpline", number: "1091", desc: "Immediate women security and support helpline" },
    { title: "Cyber Crime Helpline", number: "1930", desc: "Report cyber harassment or stalking incidents" },
    { title: "Ambulance Services", number: "102", desc: "Medical emergencies and trauma dispatches" },
  ];

  const handleCopy = (num: string, idx: number) => {
    navigator.clipboard.writeText(num);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const safetyArticles = [
    {
      title: "De-escalation verbal drills",
      category: "Self Defense",
      desc: "Use firm, declarative boundaries instead of arguments if followed. Keep hands in sight, stand tall, and project voice.",
    },
    {
      title: "Safe Commute Checklist",
      category: "Commuting",
      desc: "Wait in highly lit parts of bus terminals or stations. Share taxi/cab registration plate photos directly to circles of trust.",
    },
    {
      title: "Cyber Stalking Protective settings",
      category: "Digital Safety",
      desc: "Lock down visible phone details on street networks. Block open metadata coordinates in public social postings.",
    },
    {
      title: "Walking alone after dark",
      category: "Walking Safety",
      desc: "Avoid darker alleys even if it saves time. Walk in the middle of roads when pavements are blocked or unlit.",
    },
  ];

  const filteredArticles = safetyArticles.filter(art =>
    art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Help articles catalog */}
      <section className="col-span-12 lg:col-span-8 space-y-6">
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-32 h-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Self Defense Handbook</div>
              <h2 className="text-xl font-bold font-display flex items-center gap-2 mt-0.5">
                <Lightbulb className="w-5 h-5 text-[#FF4D9D]" /> Safety Guidebook
              </h2>
            </div>

            <div className="relative w-full md:w-64 mt-2 md:mt-0">
              <div className="absolute left-3 top-2.5 text-muted-foreground">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search guide categories..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs focus:outline-none focus:border-[#FF4D9D] transition"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="text-center py-8 text-xs text-muted-foreground">
              No matching advice articles found. Try another search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredArticles.map((art, i) => (
                <div key={i} className="p-4.5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                  <div>
                    <span className="text-[8px] uppercase tracking-widest font-bold text-[#FF4D9D] bg-[#FF4D9D]/10 px-2 py-0.5 rounded-md">
                      {art.category}
                    </span>
                    <h3 className="text-sm font-semibold text-white mt-2.5">{art.title}</h3>
                    <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">{art.desc}</p>
                  </div>
                  <button className="text-[10px] text-[#7B61FF] font-semibold hover:underline flex items-center gap-1 mt-4">
                    Read Article <BookOpen className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Departure Checklist */}
        <div className="glass rounded-3xl p-6">
          <h3 className="text-sm font-semibold font-display mb-1.5 flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-[#2ED2A8]" /> Safe Walk Departure Checklist
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            Quick checks to complete before starting a solo trip.
          </p>

          <ul className="space-y-2">
            {checklist.map((item) => (
              <li
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition ${
                  item.checked
                    ? "bg-white/[0.02] border-white/10 text-white"
                    : "bg-white/[0.01] border-white/5 text-muted-foreground"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded border flex items-center justify-center transition ${
                    item.checked ? "bg-gradient-safe border-transparent text-white" : "border-white/10"
                  }`}
                >
                  {item.checked && <CheckCircle className="w-3.5 h-3.5 fill-[#2ED2A8] text-slate-900" />}
                </div>
                <span className="text-xs">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Emergency Hotlines panel */}
      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="glass rounded-3xl p-5 border border-red-500/25 bg-red-500/[0.01]">
          <h3 className="text-xs font-bold text-red-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 animate-pulse" /> Emergency Hotlines
          </h3>

          <div className="space-y-3">
            {helplineNumbers.map((hl, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-semibold text-white">{hl.title}</h4>
                    <p className="text-[10px] text-muted-foreground leading-normal mt-0.5">{hl.desc}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-red-300 bg-red-400/10 px-2 py-0.5 rounded-md">
                    {hl.number}
                  </span>
                </div>
                <div className="flex gap-2 mt-1">
                  <a
                    href={`tel:${hl.number}`}
                    className="flex-1 py-1.5 rounded-lg border border-red-400/20 hover:border-red-400/40 text-[10px] font-bold text-center text-red-200 hover:bg-red-400/5 transition flex items-center justify-center gap-1"
                  >
                    <PhoneCall className="w-3 h-3" /> Call Hotline
                  </a>
                  <button
                    onClick={() => handleCopy(hl.number, idx)}
                    className="px-3 rounded-lg border border-white/10 hover:bg-white/5 text-muted-foreground hover:text-white transition flex items-center justify-center"
                    title="Copy hotline number"
                  >
                    {copiedIndex === idx ? (
                      <span className="text-[9px] font-bold text-emerald-400">Copied</span>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
