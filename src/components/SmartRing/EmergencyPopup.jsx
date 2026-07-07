import React from "react";
export default function EmergencyPopup({ show, onClose, location })
 {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">

      {/* RED GLOW CARD */}
      <div className="bg-[#12070a] border border-red-500 rounded-3xl p-10 w-[90%] max-w-lg shadow-[0_0_80px_red] animate-pulse">

        {/* TITLE */}
        <h1 className="text-4xl font-black text-red-500 text-center">
          🚨 EMERGENCY DETECTED
        </h1>

        {/* MESSAGE */}
        <p className="text-gray-300 text-center mt-6">
          AI has detected a possible danger situation.
        </p>

        {/* STATUS */}
        <div className="mt-8 text-center">
          <p className="text-red-400 font-bold text-2xl">
            ALERT ACTIVE
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-4 mt-10">

          <button
            className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-bold"
            onClick={() => alert("Calling Emergency Contact...")}
          >
            CALL HELP
          </button>

          <button
            className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl"
            onClick={onClose}
          >
            DISMISS
          </button>
{/* LOCATION SECTION */}
<div className="mt-6 text-center bg-black/40 p-4 rounded-xl border border-red-500/30">

  <p className="text-gray-400 text-sm">
    Current Location
  </p>

  <p className="text-red-300 font-bold mt-2">
    {location || "Detecting location..."}
  </p>

</div>
        </div>

      </div>
    </div>
  );
}