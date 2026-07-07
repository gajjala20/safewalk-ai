import React, { useState } from "react";
import { Activity, ShieldCheck, Clock } from "lucide-react";

function RingAnalytics({ goBack }) {
  const [alerts] = useState(12);
  const [detections] = useState(28);
  const [uptime] = useState("99.9%");

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030712] via-[#07182d] to-black text-white p-10">

      {/* Back Button */}
      <button
        onClick={goBack}
        className="mb-8 px-6 py-3 rounded-xl border border-cyan-400 text-cyan-300 hover:bg-cyan-500/10 transition"
      >
        ← Back to Dashboard
      </button>

      {/* Heading */}
      <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
        📊 Ring Analytics
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        View Smart Ring performance and safety statistics.
      </p>

      <div className="mt-10 grid md:grid-cols-3 gap-6">

        <div className="bg-[#171A2E] rounded-3xl p-8 text-center">
          <Activity size={60} className="mx-auto text-cyan-400 mb-4" />
          <h2 className="text-4xl font-bold">{detections}</h2>
          <p className="text-gray-400 mt-2">
            AI Detections
          </p>
        </div>

        <div className="bg-[#171A2E] rounded-3xl p-8 text-center">
          <ShieldCheck size={60} className="mx-auto text-green-400 mb-4" />
          <h2 className="text-4xl font-bold">{alerts}</h2>
          <p className="text-gray-400 mt-2">
            Emergency Alerts
          </p>
        </div>

        <div className="bg-[#171A2E] rounded-3xl p-8 text-center">
          <Clock size={60} className="mx-auto text-yellow-400 mb-4" />
          <h2 className="text-4xl font-bold">{uptime}</h2>
          <p className="text-gray-400 mt-2">
            System Uptime
          </p>
        </div>

      </div>

    </div>
  );
}

export default RingAnalytics;