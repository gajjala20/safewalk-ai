import { useState, useEffect, lazy, Suspense } from "react";
import {
  MapPin, Play, Square, Compass, Clock, ShieldCheck, Share2, Search,
  Navigation, CheckCircle2, ChevronRight, AlertCircle, Sparkles, ShieldAlert,
} from "lucide-react";
import type { IncidentPin } from "@/components/map/LiveMap";

const LiveMap = lazy(() => import("@/components/map/LiveMap").then(m => ({ default: m.LiveMap })));

interface LiveTrackingViewProps {
  center: { lat: number; lng: number };
  userPos: { lat: number; lng: number } | null;
  incidents: IncidentPin[];
  geofenceRadius: number;
}

export function LiveTrackingView({
  center,
  userPos,
  incidents,
  geofenceRadius,
}: LiveTrackingViewProps) {
  const [destination, setDestination] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [routeType, setRouteType] = useState<"safe" | "fast">("safe");
  const [isWalking, setIsWalking] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Timer for walking journey
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isWalking) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      setElapsedTime(0);
    }
    return () => clearInterval(interval);
  }, [isWalking]);

  const mockLocations = [
    "Jubilee Hills Metro Station, Hyderabad",
    "Gachibowli DLF Cyber City, Hyderabad",
    "Banjara Hills Road No. 12, Hyderabad",
    "Inorbit Mall, Madhapur, Hyderabad",
    "Begumpet Airport Road, Hyderabad",
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDestination(val);
    if (val.length > 2) {
      setSuggestions(mockLocations.filter(loc => loc.toLowerCase().includes(val.toLowerCase())));
      setIsSearching(true);
    } else {
      setSuggestions([]);
      setIsSearching(false);
    }
  };

  const handleSelectLoc = (loc: string) => {
    setDestination(loc);
    setSelectedDestination(loc);
    setIsSearching(false);
  };

  const handleStartWalk = () => {
    setIsWalking(true);
  };

  const handleStopWalk = () => {
    setIsWalking(false);
    setSelectedDestination(null);
    setDestination("");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Generate a mock polyline route from userPos to a location nearby
  const startLat = userPos?.lat ?? center.lat;
  const startLng = userPos?.lng ?? center.lng;

  const mockRoutePoints = selectedDestination
    ? [
        { lat: startLat, lng: startLng },
        { lat: startLat + 0.0008, lng: startLng + 0.001 },
        { lat: startLat + 0.0015, lng: startLng + 0.0012 },
        { lat: startLat + 0.0022, lng: startLng + 0.0025 },
        { lat: startLat + 0.003, lng: startLng + 0.0035 },
      ]
    : [];

  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* Left Navigation and Route configuration Panel */}
      <section className="col-span-12 lg:col-span-5 space-y-6">
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-32 h-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
          <h2 className="text-xl font-bold font-display mb-2 flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#FF4D9D]" />
            {isWalking ? "Active SafeWalk Journey" : "Plan Safety Corridor"}
          </h2>
          <p className="text-xs text-muted-foreground mb-4">
            {isWalking
              ? "Live tracking in progress. Your location is being broadcasted to your guardians."
              : "Enter your destination to find verified paths monitored by AI and the community."}
          </p>

          {!isWalking ? (
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute left-3.5 top-3.5 text-muted-foreground">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="Where are you heading?"
                  value={destination}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-sm focus:outline-none focus:border-[#FF4D9D] focus:ring-2 focus:ring-[#FF4D9D]/20 transition placeholder-muted-foreground"
                />
                {isSearching && suggestions.length > 0 && (
                  <ul className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#0F1322] border border-white/10 overflow-hidden z-20 shadow-2xl">
                    {suggestions.map((s) => (
                      <li key={s}>
                        <button
                          onClick={() => handleSelectLoc(s)}
                          className="w-full text-left px-4 py-3 hover:bg-white/5 text-xs transition border-b border-white/5 flex items-center gap-2 text-foreground/90"
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#7B61FF] shrink-0" />
                          <span className="truncate">{s}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {selectedDestination && (
                <div className="space-y-4 animate-in slide-in-from-top-3 duration-200">
                  <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Destination Set</div>
                    <div className="font-semibold text-sm mt-1 text-white truncate">{selectedDestination}</div>
                  </div>

                  {/* Route choice */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setRouteType("safe")}
                      className={`p-4 rounded-2xl border text-left transition-all duration-200 ${
                        routeType === "safe"
                          ? "bg-[#2ED2A8]/10 border-[#2ED2A8] text-white shadow-[0_4px_20px_-5px_rgba(46,210,168,0.3)]"
                          : "bg-white/[0.02] border-white/10 text-muted-foreground hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 grid place-items-center">
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">97% Safe</span>
                      </div>
                      <div className="font-semibold text-xs text-white">Safe Corridor</div>
                      <div className="text-[10px] text-muted-foreground mt-1">Well-lit roads, safe zones, guard points</div>
                    </button>

                    <button
                      onClick={() => setRouteType("fast")}
                      className={`p-4 rounded-2xl border text-left transition-all duration-200 ${
                        routeType === "fast"
                          ? "bg-[#7B61FF]/10 border-[#7B61FF] text-white shadow-[0_4px_20px_-5px_rgba(123,97,255,0.3)]"
                          : "bg-white/[0.02] border-white/10 text-muted-foreground hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-lg bg-[#7B61FF]/20 grid place-items-center">
                          <Navigation className="w-4 h-4 text-[#7B61FF]" />
                        </div>
                        <span className="text-[10px] font-bold text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full">86% Safe</span>
                      </div>
                      <div className="font-semibold text-xs text-white">Fastest Path</div>
                      <div className="text-[10px] text-muted-foreground mt-1">Direct route, darker alleyways, standard ETA</div>
                    </button>
                  </div>

                  <div className="flex items-center gap-3 py-1">
                    <span className="text-xs text-muted-foreground">ETA:</span>
                    <span className="text-xs font-mono font-bold text-white">{routeType === "safe" ? "16 mins" : "12 mins"}</span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground">Distance:</span>
                    <span className="text-xs font-mono font-bold text-white">{routeType === "safe" ? "1.8 km" : "1.4 km"}</span>
                  </div>

                  <button
                    onClick={handleStartWalk}
                    className="w-full py-3.5 rounded-2xl bg-gradient-primary text-white font-bold text-sm shadow-glow-pink hover:opacity-90 active:scale-[0.98] transition flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    Start SafeWalk Journey
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 animate-in zoom-in-95 duration-200">
              {/* Walking Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-[#FF4D9D]/5 border border-[#FF4D9D]/20 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#FF4D9D] font-bold">Elapsed Time</div>
                  <div className="text-2xl font-mono font-bold mt-1 text-white">{formatTime(elapsedTime)}</div>
                </div>
                <div className="p-4 rounded-2xl bg-[#4DA3FF]/5 border border-[#4DA3FF]/20 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#4DA3FF] font-bold">Remaining ETA</div>
                  <div className="text-2xl font-mono font-bold mt-1 text-white">
                    {routeType === "safe" ? Math.max(16 - Math.floor(elapsedTime / 60), 1) : Math.max(12 - Math.floor(elapsedTime / 60), 1)}m
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 space-y-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                  <span className="text-xs font-bold text-emerald-300 uppercase tracking-wide">Live Stream Broadcast</span>
                </div>
                <p className="text-[11px] text-emerald-200/80 leading-relaxed">
                  Guardians have received your tracking link. Microphone analysis is active.
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 text-[10px] font-bold rounded-lg border border-emerald-400/30 hover:bg-emerald-400/10 text-emerald-300 transition flex items-center justify-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5" /> Share Tracker URL
                  </button>
                </div>
              </div>

              {/* Danger check */}
              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <div className="font-semibold text-white">Safety Checkpoint Alert</div>
                  <div className="text-muted-foreground mt-0.5 leading-relaxed">
                    You're approaching a lower crowd density zone in 200m. Standard check-in prompt in 3 mins.
                  </div>
                </div>
              </div>

              <button
                onClick={handleStopWalk}
                className="w-full py-3.5 rounded-2xl bg-white/10 border border-white/10 text-white font-bold text-sm hover:bg-white/15 transition flex items-center justify-center gap-2"
              >
                <Square className="w-4 h-4 fill-white" />
                Complete Walk & Alert
              </button>
            </div>
          )}
        </div>

        {/* Safe Corridor Benefits Info */}
        <div className="glass rounded-3xl p-5 relative overflow-hidden">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-safe grid place-items-center shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">SafeWalk AI Corridors</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Corridors are auto-designed using:
              </p>
              <ul className="text-xs text-muted-foreground mt-2 space-y-1.5 list-disc pl-4">
                <li>Real-time lighting checks by local community maps.</li>
                <li>Distance to nearest 24/7 verified Safe Havens.</li>
                <li>Presence of official security forces and camera locations.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Right Map Panel */}
      <aside className="col-span-12 lg:col-span-7 h-[580px] lg:h-auto min-h-[460px] relative rounded-3xl overflow-hidden border border-white/10 bg-[#0a0d18] z-0">
        {mounted ? (
          <Suspense fallback={<div className="w-full h-full grid place-items-center text-muted-foreground text-sm">Loading Live Map…</div>}>
            <LiveMap
              center={center}
              user={userPos}
              mode={isWalking ? (routeType === "safe" ? "day" : "rush") : "night"}
              incidents={incidents}
              geofenceRadius={geofenceRadius}
              route={mockRoutePoints}
            />
          </Suspense>
        ) : (
          <div className="w-full h-full grid place-items-center text-muted-foreground text-sm">Initializing Map…</div>
        )}

        {/* Overlay Navigation Instruction Badge */}
        {isWalking && (
          <div className="absolute top-4 left-4 right-4 glass-strong rounded-2xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#7B61FF] grid place-items-center">
              <Navigation className="w-5 h-5 text-white rotate-45" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white">Next: Turn right in 120m onto Jubilee Rd</div>
              <div className="text-[10px] text-muted-foreground">Keep along the lit side of the street</div>
            </div>
            <span className="text-[11px] font-mono bg-white/10 px-2 py-1 rounded-lg">80m</span>
          </div>
        )}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 glass-strong rounded-xl px-3 py-2 flex items-center gap-4 text-[10px] z-10">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" /> Safe Path
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" /> Hazard Reported
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Geofence
          </span>
        </div>
      </aside>
    </div>
  );
}
