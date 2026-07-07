import { useState } from "react";
import {
  Award, History, Calendar, Clock, ShieldCheck, MapPin, Sparkles, TrendingUp, AlertTriangle, ArrowRight,
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

export function JourneyHistoryView() {
  const [selectedJourney, setSelectedJourney] = useState<string | null>(null);

  // Mock journey dataset
  const journeys = [
    {
      id: "j1",
      name: "Banjara Hills to Home",
      date: "June 23, 2026",
      time: "22:14 - 22:30",
      duration: "16 min",
      safetyScore: 98,
      status: "Safe Corridor",
      incidentsAvoided: 1,
      checkins: "3/3 verified",
      pathPoints: "1.8 km",
    },
    {
      id: "j2",
      name: "Jubilee Hills Metro to Office",
      date: "June 21, 2026",
      time: "20:45 - 20:57",
      duration: "12 min",
      safetyScore: 94,
      status: "Standard Corridor",
      incidentsAvoided: 0,
      checkins: "2/2 verified",
      pathPoints: "1.2 km",
    },
    {
      id: "j3",
      name: "Gachibowli DLF to Friend's",
      date: "June 20, 2026",
      time: "23:05 - 23:25",
      duration: "20 min",
      safetyScore: 91,
      status: "Night Corridor",
      incidentsAvoided: 2,
      checkins: "4/4 verified",
      pathPoints: "2.4 km",
    },
    {
      id: "j4",
      name: "Secunderabad Station Commute",
      date: "June 17, 2026",
      time: "19:10 - 19:35",
      duration: "25 min",
      safetyScore: 89,
      status: "Rush Hour corridor",
      incidentsAvoided: 3,
      checkins: "5/5 verified",
      pathPoints: "3.1 km",
    },
  ];

  // Recharts safety performance over time
  const performanceData = [
    { name: "Walk 1", score: 85, distance: 1.2 },
    { name: "Walk 2", score: 89, distance: 2.1 },
    { name: "Walk 3", score: 92, distance: 1.5 },
    { name: "Walk 4", score: 90, distance: 3.2 },
    { name: "Walk 5", score: 94, distance: 1.2 },
    { name: "Walk 6", score: 91, distance: 2.4 },
    { name: "Walk 7", score: 98, distance: 1.8 },
  ];

  const badges = [
    { label: "Night Traveler", level: "Gold", desc: "Walked 15 night corridors after 10 PM", date: "June 18, 2026", icon: Award, color: "from-purple-500 to-indigo-500" },
    { label: "Solo Explorer", level: "Silver", desc: "Completed 25 journeys independently", date: "June 12, 2026", icon: Sparkles, color: "from-pink-500 to-rose-500" },
    { label: "Community Shield", level: "Bronze", desc: "Reported 5 active street hazards", date: "June 05, 2026", icon: ShieldCheck, color: "from-emerald-500 to-teal-500" },
  ];

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Chart and History Panel */}
      <section className="col-span-12 lg:col-span-8 space-y-6">
        {/* Safety metrics */}
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Safety Index Progress</div>
              <h2 className="text-lg font-bold font-display mt-0.5 flex items-center gap-1.5">
                <TrendingUp className="w-5 h-5 text-[#2ED2A8]" /> Safety Performance Analytics
              </h2>
            </div>
            <span className="text-[10px] text-muted-foreground">Last 7 walks</span>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2ED2A8" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3FB6FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.15)" fontSize={9} dy={5} />
                <YAxis domain={[70, 100]} stroke="rgba(255,255,255,0.15)" fontSize={9} />
                <Tooltip
                  contentStyle={{ background: "rgba(15,17,24,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "1rem" }}
                  labelClassName="text-xs text-muted-foreground"
                />
                <Area type="monotone" dataKey="score" name="Safety Score %" stroke="#2ED2A8" strokeWidth={2.5} fillOpacity={1} fill="url(#scoreGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Journey list */}
        <div className="glass rounded-3xl p-6">
          <h3 className="text-sm font-semibold font-display mb-4 flex items-center gap-2">
            <History className="w-4.5 h-4.5 text-[#FF4D9D]" /> Completed Routes Logs
          </h3>

          <div className="space-y-3.5">
            {journeys.map((j) => (
              <div
                key={j.id}
                onClick={() => setSelectedJourney(selectedJourney === j.id ? null : j.id)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  selectedJourney === j.id
                    ? "bg-white/[0.04] border-[#FF4D9D]/50"
                    : "bg-white/[0.01] border-white/5 hover:bg-white/[0.02] hover:border-white/10"
                }`}
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 grid place-items-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#7B61FF]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">{j.name}</div>
                      <div className="text-[10px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <Calendar className="w-3 h-3" /> {j.date}
                        <span>·</span>
                        <Clock className="w-3 h-3" /> {j.duration}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-white">{j.pathPoints}</div>
                      <div className="text-[9px] text-emerald-400 font-semibold">{j.status}</div>
                    </div>
                    <div className="px-2.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center min-w-[50px]">
                      <div className="text-xs font-mono font-bold text-emerald-300">{j.safetyScore}%</div>
                      <div className="text-[7px] text-emerald-400 uppercase tracking-wide">Safety</div>
                    </div>
                  </div>
                </div>

                {selectedJourney === j.id && (
                  <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4 animate-in slide-in-from-top-2 duration-200">
                    <div className="p-3 rounded-xl bg-black/20 border border-white/5">
                      <div className="text-[8px] text-muted-foreground uppercase font-bold">Timestamps</div>
                      <div className="text-[11px] text-white font-mono mt-1">{j.time}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-black/20 border border-white/5">
                      <div className="text-[8px] text-muted-foreground uppercase font-bold">Check-ins</div>
                      <div className="text-[11px] text-emerald-400 font-semibold mt-1">{j.checkins}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-black/20 border border-white/5">
                      <div className="text-[8px] text-muted-foreground uppercase font-bold">Threats Avoided</div>
                      <div className="text-[11px] text-amber-300 font-semibold mt-1 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> {j.incidentsAvoided} hazards
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-black/20 border border-white/5 flex items-center justify-between group">
                      <div>
                        <div className="text-[8px] text-muted-foreground uppercase font-bold">Details</div>
                        <div className="text-[10px] text-[#FF4D9D] font-semibold mt-1">Review Path</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#FF4D9D] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Achievement Badges */}
      <aside className="col-span-12 lg:col-span-4 space-y-6">
        <div className="glass rounded-3xl p-5 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-32 h-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary grid place-items-center">
              <Award className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">47 Safe Journeys</h3>
              <p className="text-[10px] text-muted-foreground">3 left to level up your traveler profile</p>
            </div>
          </div>

          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden mb-5">
            <div className="h-full bg-gradient-primary" style={{ width: "94%" }} />
          </div>

          <div className="space-y-4">
            {badges.map((b) => (
              <div key={b.label} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-start gap-3.5">
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${b.color} grid place-items-center shrink-0 shadow-lg`}>
                  <b.icon className="w-5.5 h-5.5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-xs font-semibold text-white">
                    {b.label}
                    <span className="text-[8px] uppercase tracking-wider font-bold text-amber-400 border border-amber-400/30 px-1.5 py-0.5 rounded">
                      {b.level}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5 leading-normal">{b.desc}</p>
                  <div className="text-[9px] text-muted-foreground mt-2 font-mono">Unlocked {b.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
