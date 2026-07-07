import React, { useState } from "react";
import { Settings, Bell, MapPin, Battery, Shield } from "lucide-react";

function RingSettings({ goBack }) {

  const [notifications, setNotifications] = useState(true);
  const [location, setLocation] = useState(true);
  const [autoSOS, setAutoSOS] = useState(true);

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
        ⚙️ Ring Settings
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        Customize your Smart Ring safety and device preferences.
      </p>


      <div className="mt-10 grid md:grid-cols-2 gap-6">


        {/* Notification */}
        <div className="bg-[#171A2E] rounded-3xl p-8 flex items-center justify-between">

          <div className="flex items-center gap-5">
            <Bell size={45} className="text-cyan-400"/>
            <div>
              <h2 className="text-2xl font-bold">
                Notifications
              </h2>
              <p className="text-gray-400">
                Receive safety alerts
              </p>
            </div>
          </div>

          <button
            onClick={() => setNotifications(!notifications)}
            className={`px-5 py-2 rounded-full ${
              notifications
              ? "bg-cyan-500"
              : "bg-gray-600"
            }`}
          >
            {notifications ? "ON" : "OFF"}
          </button>

        </div>



        {/* Location */}
        <div className="bg-[#171A2E] rounded-3xl p-8 flex items-center justify-between">

          <div className="flex items-center gap-5">
            <MapPin size={45} className="text-green-400"/>
            <div>
              <h2 className="text-2xl font-bold">
                Live Location
              </h2>
              <p className="text-gray-400">
                Share emergency location
              </p>
            </div>
          </div>

          <button
            onClick={() => setLocation(!location)}
            className={`px-5 py-2 rounded-full ${
              location
              ? "bg-green-500"
              : "bg-gray-600"
            }`}
          >
            {location ? "ON" : "OFF"}
          </button>

        </div>



        {/* Battery */}
        <div className="bg-[#171A2E] rounded-3xl p-8">

          <div className="flex items-center gap-5">
            <Battery size={45} className="text-yellow-400"/>
            <div>
              <h2 className="text-2xl font-bold">
                Battery Status
              </h2>
              <p className="text-gray-400">
                Smart Ring Battery
              </p>
            </div>
          </div>

          <div className="mt-5 w-full bg-gray-700 rounded-full h-3">
            <div className="bg-yellow-400 h-3 rounded-full w-[85%]"></div>
          </div>

          <p className="mt-3 text-yellow-300">
            85% Remaining
          </p>

        </div>




        {/* Auto SOS */}
        <div className="bg-[#171A2E] rounded-3xl p-8 flex items-center justify-between">

          <div className="flex items-center gap-5">
            <Shield size={45} className="text-red-400"/>
            <div>
              <h2 className="text-2xl font-bold">
                Auto SOS
              </h2>
              <p className="text-gray-400">
                Automatic emergency detection
              </p>
            </div>
          </div>

          <button
            onClick={() => setAutoSOS(!autoSOS)}
            className={`px-5 py-2 rounded-full ${
              autoSOS
              ? "bg-red-500"
              : "bg-gray-600"
            }`}
          >
            {autoSOS ? "ON" : "OFF"}
          </button>

        </div>


      </div>

    </div>
  );
}

export default RingSettings;