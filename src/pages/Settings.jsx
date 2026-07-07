import { useState } from "react";

function Settings() {
  const [voiceDetection, setVoiceDetection] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="min-h-screen bg-[#090B16] text-white px-8 py-10">

      <div className="text-center">

        <h1 className="text-5xl font-bold text-gray-200">
          ⚙ Smart Ring Settings
        </h1>

        <p className="text-gray-400 mt-4">
          Customize your Smart Safety Ring preferences.
        </p>

      </div>

      <div className="max-w-4xl mx-auto mt-12 space-y-6">

        {/* Voice Detection */}

        <div className="bg-[#161B2E] rounded-3xl p-6 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold">
              🎤 Voice Detection
            </h2>

            <p className="text-gray-400">
              Detect danger keywords automatically.
            </p>

          </div>

          <input
            type="checkbox"
            checked={voiceDetection}
            onChange={() => setVoiceDetection(!voiceDetection)}
            className="w-6 h-6"
          />

        </div>

        {/* Location Sharing */}

        <div className="bg-[#161B2E] rounded-3xl p-6 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold">
              📍 Live Location Sharing
            </h2>

            <p className="text-gray-400">
              Share location during emergencies.
            </p>

          </div>

          <input
            type="checkbox"
            checked={locationSharing}
            onChange={() => setLocationSharing(!locationSharing)}
            className="w-6 h-6"
          />

        </div>

        {/* Notifications */}

        <div className="bg-[#161B2E] rounded-3xl p-6 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold">
              🔔 Notifications
            </h2>

            <p className="text-gray-400">
              Receive emergency alerts and updates.
            </p>

          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
            className="w-6 h-6"
          />

        </div>

        {/* Theme */}

        <div className="bg-[#161B2E] rounded-3xl p-6 flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-bold">
              🌙 Dark Mode
            </h2>

            <p className="text-gray-400">
              Enable dark appearance.
            </p>

          </div>

          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="w-6 h-6"
          />

        </div>

      </div>

      {/* Save Button */}

      <div className="flex justify-center mt-12">

        <button className="bg-cyan-500 hover:bg-cyan-600 px-10 py-4 rounded-2xl text-xl font-bold transition">
          💾 Save Settings
        </button>

      </div>

    </div>
  );
}

export default Settings;