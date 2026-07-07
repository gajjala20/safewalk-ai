import React, { useState } from "react";
import { Phone, Bell, Users } from "lucide-react";

function EmergencyHub({ goBack }) {
  const [alertSent, setAlertSent] = useState(false);

  const sendAlert = () => {
    setAlertSent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030712] via-[#07182d] to-black text-white p-10">

      {/* Back Button */}
      <button
        onClick={goBack}
        className="mb-8 px-6 py-3 rounded-xl border border-cyan-400 text-cyan-300 hover:bg-cyan-500/10 transition"
      >
        ← Back to Dashboard
      </button>

      {/* Title */}
      <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
        🚨 Emergency Hub
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        Manage emergency contacts and instantly notify them during dangerous situations.
      </p>

      {/* Main Card */}
      <div className="mt-10 max-w-5xl mx-auto bg-[#171A2E] rounded-3xl p-10">

        <div className="flex justify-center gap-10">

          <Users size={70} className="text-cyan-400" />

          <Phone size={70} className="text-green-400" />

          <Bell size={70} className="text-red-500 animate-pulse" />

        </div>

        <h2 className="text-center text-3xl font-bold mt-8">
          {alertSent ? "Emergency Alert Sent" : "Emergency System Ready"}
        </h2>

        <p className="text-center text-gray-400 mt-4">
          {alertSent
            ? "Your emergency contacts have been notified."
            : "Press the button below to notify your emergency contacts."}
        </p>

        <div className="flex justify-center mt-10">
          <button
            onClick={sendAlert}
            className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl font-bold transition"
          >
            Send Emergency Alert
          </button>
        </div>

      </div>

    </div>
  );
}

export default EmergencyHub;