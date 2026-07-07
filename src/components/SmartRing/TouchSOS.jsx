import React, { useState } from "react";
import {
  Hand,
  ShieldAlert,
  BellRing,
  ShieldCheck,
} from "lucide-react";

function TouchSOS({ goBack, triggerSOS }) {
  const [status, setStatus] = useState("Waiting for Touch");

  const singleTap = () => {
    setStatus("🟢 Ring Activated");
  };

  const doubleTap = () => {
    setStatus("🚨 SOS Triggered");
    if (triggerSOS) triggerSOS();
  };

  const longPress = () => {
    setStatus("🤫 Silent Emergency Mode Enabled");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030712] via-[#07182d] to-black text-white p-10 overflow-y-auto">

      {/* Back Button */}
      <button
        onClick={goBack}
        className="mb-8 px-6 py-3 rounded-xl border border-cyan-400 text-cyan-300 hover:bg-cyan-500/10 transition"
      >
        ← Back to Dashboard
      </button>

      {/* Heading */}
      <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
        🆘 Touch SOS
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        Tap or hold the Smart Ring to instantly trigger emergency actions.
      </p>

      {/* Card */}
      <div className="mt-10 max-w-5xl mx-auto bg-[#171A2E] rounded-3xl p-10 shadow-[0_0_30px_rgba(124,58,237,0.3)]">

        {/* Ring */}
        <div className="flex justify-center">
          <div className="w-44 h-44 rounded-full border-[18px] border-purple-500 flex items-center justify-center shadow-[0_0_45px_#7c3aed] animate-pulse">
            <Hand size={70} />
          </div>
        </div>

        {/* Status */}
        <h2 className="text-center text-3xl font-bold mt-8">
          {status}
        </h2>

        {/* Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          <button
            onClick={singleTap}
            className="bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-bold transition"
          >
            <ShieldCheck className="inline mr-2" />
            Single Tap
          </button>

          <button
            onClick={doubleTap}
            className="bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold transition"
          >
            <ShieldAlert className="inline mr-2" />
            Double Tap SOS
          </button>

          <button
            onClick={longPress}
            className="bg-yellow-600 hover:bg-yellow-700 py-4 rounded-xl font-bold transition"
          >
            <BellRing className="inline mr-2" />
            Long Press
          </button>

        </div>

      </div>

    </div>
  );
}

export default TouchSOS;