import type { IncidentPin } from "@/components/map/LiveMap";
import {
  LiveLocationCard,
  SafeStatusBanner,
  SafeWordCard,
  QuickActions,
  JourneyHistory,
  BottomBanner,
  AmbientListening,
  TrustedContacts,
  GeofenceCard,
  BuddyMatch,
} from "../../routes/index";

type Mode = "day" | "evening" | "night" | "rush";

interface DashboardViewProps {
  mode: Mode;
  setMode: (m: Mode) => void;
  center: { lat: number; lng: number };
  userPos: { lat: number; lng: number } | null;
  incidents: IncidentPin[];
  geofenceRadius: number;
  setGeofenceRadius: (r: number) => void;
  audio: any;
  setThreat: (t: boolean) => void;
}

export function DashboardView({
  mode,
  setMode,
  center,
  userPos,
  incidents,
  geofenceRadius,
  setGeofenceRadius,
  audio,
  setThreat,
}: DashboardViewProps) {
  return (
    <div className="grid grid-cols-12 gap-6 animate-in fade-in-50 duration-300">
      {/* LEFT MAIN */}
      <section className="col-span-12 xl:col-span-8 space-y-6">
        <LiveLocationCard
          mode={mode}
          onModeChange={setMode}
          center={center}
          user={userPos}
          incidents={incidents}
          geofenceRadius={geofenceRadius}
        />
        <SafeStatusBanner />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SafeWordCard />
          <QuickActions />
        </div>
        <JourneyHistory />
        <BottomBanner />
      </section>

      {/* RIGHT COL */}
      <aside className="col-span-12 xl:col-span-4 space-y-6">
        <AmbientListening audio={audio} onSimulate={() => setThreat(true)} />
        <TrustedContacts />
        <GeofenceCard radius={geofenceRadius} onRadiusChange={setGeofenceRadius} />
        <BuddyMatch />
      </aside>
    </div>
  );
}
