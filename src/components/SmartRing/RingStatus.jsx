import React from "react";
import { ShieldCheck } from "lucide-react";

function RingStatus() {
  return (
    <div className="bg-[#171A2E] rounded-xl p-6 mt-8">
      <div className="flex items-center gap-3">
        <ShieldCheck className="text-green-400" size={28} />
        <h2 className="text-2xl font-bold">Ring Status</h2>
      </div>

      <div className="mt-4 space-y-2">
        <p>🟢 Connected</p>
        <p>🔋 Battery: 92%</p>
        <p>📡 Bluetooth: Active</p>
      </div>
    </div>
  );
}

export default RingStatus;