import { motion } from "framer-motion";

function Analytics() {
  return (
    <div className="min-h-screen bg-[#090B16] text-white px-8 py-10">

      {/* Header */}

      <div className="text-center">

        <h1 className="text-5xl font-bold text-yellow-400">
          📊 Analytics Dashboard
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          View your Smart Ring safety statistics and activity reports.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-[#161B2E] rounded-3xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-bold">
            🚨 SOS Alerts
          </h2>

          <h1 className="text-5xl mt-6 text-red-400">
            05
          </h1>

          <p className="text-gray-400 mt-3">
            Total Alerts Sent
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-[#161B2E] rounded-3xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-bold">
            🎤 Voice Detections
          </h2>

          <h1 className="text-5xl mt-6 text-purple-400">
            12
          </h1>

          <p className="text-gray-400 mt-3">
            Threat Keywords
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-[#161B2E] rounded-3xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-bold">
            📍 GPS Sessions
          </h2>

          <h1 className="text-5xl mt-6 text-pink-400">
            18
          </h1>

          <p className="text-gray-400 mt-3">
            Live Tracking Sessions
          </p>

        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-[#161B2E] rounded-3xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-bold">
            🛡 Safe Days
          </h2>

          <h1 className="text-5xl mt-6 text-green-400">
            30
          </h1>

          <p className="text-gray-400 mt-3">
            Days Protected
          </p>

        </motion.div>

      </div>

      {/* Weekly Report */}

      <div className="bg-[#161B2E] rounded-3xl p-8 mt-12">

        <h2 className="text-3xl font-bold mb-8">
          Weekly Safety Report
        </h2>

        <div className="space-y-6">

          <div>
            <div className="flex justify-between mb-2">
              <span>SOS Usage</span>
              <span>35%</span>
            </div>

            <div className="w-full h-3 bg-gray-700 rounded-full">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "35%" }}
                transition={{ duration: 1.5 }}
                className="h-3 bg-red-500 rounded-full"
              />

            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Voice Detection</span>
              <span>60%</span>
            </div>

            <div className="w-full h-3 bg-gray-700 rounded-full">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "60%" }}
                transition={{ duration: 1.5 }}
                className="h-3 bg-purple-500 rounded-full"
              />

            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Location Tracking</span>
              <span>85%</span>
            </div>

            <div className="w-full h-3 bg-gray-700 rounded-full">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                transition={{ duration: 1.5 }}
                className="h-3 bg-pink-500 rounded-full"
              />

            </div>
          </div>

        </div>

      </div>

      {/* Summary */}

      <div className="bg-[#161B2E] rounded-3xl p-8 mt-12">

        <h2 className="text-3xl font-bold mb-6">
          Summary
        </h2>

        <div className="space-y-4 text-gray-300">

          <p>✅ Smart Ring successfully monitored user activity.</p>

          <p>✅ Voice Detection remained active.</p>

          <p>✅ GPS Tracking functioned normally.</p>

          <p>✅ Emergency SOS remained ready.</p>

          <p>✅ AI detected no major threats.</p>

        </div>

      </div>

    </div>
  );
}

export default Analytics;