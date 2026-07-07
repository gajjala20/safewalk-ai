import { useState, lazy, Suspense } from "react";
import {
  Map as MapIcon, ShieldAlert, Navigation, Plus, Eye, EyeOff, CheckCircle2,
  Building, ShieldCheck, Heart, AlertTriangle, Filter,
} from "lucide-react";
import type { IncidentPin } from "@/components/map/LiveMap";

const LiveMap = lazy(() => import("@/components/map/LiveMap").then(m => ({ default: m.LiveMap })));

interface CommunityMapViewProps {
  center: { lat: number; lng: number };
  userPos: { lat: number; lng: number } | null;
  incidents: IncidentPin[];
  onDropPin: (category: IncidentPin["category"]) => void;
  geofenceRadius: number;
}

export function CommunityMapView({
  center,
  userPos,
  incidents,
  onDropPin,
  geofenceRadius,
}: CommunityMapViewProps) {
  const [showIncidents, setShowIncidents] = useState(true);
  const [showSafeHavens, setShowSafeHavens] = useState(true);
  const [showPolice, setShowPolice] = useState(true);
  const [reportOpen, setReportOpen] = useState(false);

  const filterCats: { key: IncidentPin["category"]; label: string; color: string }[] = [
    { key: "harassment", label: "Harassment", color: "#EF4444" },
    { key: "stalking", label: "Stalking", color: "#F59E0B" },
    { key: "robbery", label: "Robbery", color: "#EC4899" },
    { key: "road", label: "Road Danger", color: "#06B6D4" },
    { key: "suspicious", label: "Suspicious Person", color: "#8B5CF6" },
  ];

  // Filter incident pins based on active checkbox state
  const filteredIncidents = showIncidents ? incidents : [];

  // Generate fake official POIs nearby
  const mockHavens = [
    { name: "McDonald's 24/7", type: "Safe Haven", dist: "0.2 km" },
    { name: "Apollo Pharmacy 24/7", type: "Safe Haven", dist: "0.5 km" },
  ];

  const mockPolice = [
    { name: "Banjara Hills Police Station", type: "Emergency Services", dist: "0.8 km" },
    { name: "Traffic Outpost 12", type: "Emergency Services", dist: "0.4 km" },
  ];

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Controls Column */}
      <section className="col-span-12 lg:col-span-4 space-y-6">
        {/* Map Layers Filters */}
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-32 h-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
          <h2 className="text-xl font-display font-bold mb-2 flex items-center gap-2">
            <Filter className="w-5 h-5 text-[#FF4D9D]" /> Map Layers Filters
          </h2>
          <p className="text-xs text-muted-foreground mb-4">
            Toggle map filters to display crowd-sourced threats and verified safety help points.
          </p>

          <ul className="space-y-3.5">
            {[
              {
                id: "incidents",
                label: "Incident Hazard Reports",
                desc: "Harassment, suspicious persons, theft alerts",
                checked: showIncidents,
                onToggle: () => setShowIncidents(!showIncidents),
                icon: ShieldAlert,
                color: "#EF4444",
              },
              {
                id: "safeHavens",
                label: "Verified Safe Havens",
                desc: "24/7 cafes, malls, public safety points",
                checked: showSafeHavens,
                onToggle: () => setShowSafeHavens(!showSafeHavens),
                icon: ShieldCheck,
                color: "#2ED2A8",
              },
              {
                id: "police",
                label: "Official Services",
                desc: "Police stations, emergency outposts, clinics",
                checked: showPolice,
                onToggle: () => setShowPolice(!showPolice),
                icon: Building,
                color: "#4DA3FF",
              },
            ].map((layer) => (
              <li
                key={layer.id}
                onClick={layer.onToggle}
                className={`p-3 rounded-2xl border cursor-pointer transition duration-200 flex items-center gap-3 ${
                  layer.checked ? "bg-white/[0.03] border-white/25" : "bg-white/[0.01] border-white/5 opacity-60 hover:opacity-80"
                }`}
              >
                <div
                  className="w-9 h-9 rounded-xl grid place-items-center shrink-0"
                  style={{ background: layer.checked ? `${layer.color}22` : "rgba(255,255,255,0.03)" }}
                >
                  <layer.icon className="w-4.5 h-4.5" style={{ color: layer.checked ? layer.color : "#94A3B8" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-white">{layer.label}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5 leading-normal">{layer.desc}</div>
                </div>
                <button
                  className="text-muted-foreground hover:text-white"
                  aria-label={layer.checked ? "Hide Layer" : "Show Layer"}
                >
                  {layer.checked ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* List of nearby help resources */}
        <div className="glass rounded-3xl p-6">
          <h3 className="text-sm font-semibold font-display mb-3">Nearby Safety Havens</h3>
          <div className="space-y-3">
            {showSafeHavens && mockHavens.map((h, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center text-xs">
                <div>
                  <div className="font-semibold text-white">{h.name}</div>
                  <div className="text-[9px] text-[#2ED2A8] font-bold uppercase mt-0.5">{h.type}</div>
                </div>
                <span className="font-mono text-muted-foreground font-semibold">{h.dist}</span>
              </div>
            ))}

            {showPolice && mockPolice.map((p, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center text-xs">
                <div>
                  <div className="font-semibold text-white">{p.name}</div>
                  <div className="text-[9px] text-[#4DA3FF] font-bold uppercase mt-0.5">{p.type}</div>
                </div>
                <span className="font-mono text-muted-foreground font-semibold">{p.dist}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Report Hazard button */}
        <button
          onClick={() => setReportOpen(true)}
          className="w-full py-3.5 rounded-2xl bg-gradient-sos text-white font-bold text-sm shadow-glow-pink hover:opacity-90 active:scale-[0.98] transition flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5 text-white" /> Report Active Street Hazard
        </button>
      </section>

      {/* Map Column */}
      <aside className="col-span-12 lg:col-span-8 h-[550px] lg:h-auto min-h-[460px] relative rounded-3xl overflow-hidden border border-white/10 bg-[#0a0d18] z-0">
        <Suspense fallback={<div className="w-full h-full grid place-items-center text-muted-foreground text-sm">Loading Hazard Map…</div>}>
          <LiveMap
            center={center}
            user={userPos}
            mode="evening"
            incidents={filteredIncidents}
            geofenceRadius={geofenceRadius}
          />
        </Suspense>

        {/* Overlay Report Modal */}
        {reportOpen && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-20" onClick={() => setReportOpen(false)}>
            <div className="glass-strong rounded-3xl p-6 max-w-sm w-full animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
              <h3 className="text-sm font-bold font-display text-white mb-1">Pin Active Hazard</h3>
              <p className="text-[10px] text-muted-foreground mb-4">
                Pins drop at your estimated coordinates. Select a category below.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {filterCats.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => {
                      onDropPin(cat.key);
                      setReportOpen(false);
                    }}
                    className="p-3 text-left rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.05] transition flex flex-col gap-1 text-[11px] font-semibold text-white"
                  >
                    <span className="w-2.5 h-2.5 rounded-full shadow-glow-pink" style={{ background: cat.color }} />
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
