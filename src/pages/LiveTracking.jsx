import { motion } from "framer-motion";

function LiveTracking() {
  return (
    <div className="min-h-screen bg-[#090B16] text-white px-8 py-10">

      {/* Header */}

      <div className="text-center">

        <h1 className="text-5xl font-bold text-pink-400">
          📍 Live Tracking
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Share your live location instantly with trusted guardians during emergencies.
        </p>

      </div>

      {/* GPS Animation */}

      <div className="flex justify-center mt-16">

        <div className="relative w-72 h-72">

          {/* Outer Pulse */}

          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute inset-0 rounded-full border-4 border-pink-500"
          />

          {/* Second Pulse */}

          <motion.div
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute inset-8 rounded-full border-2 border-pink-400"
          />

          {/* GPS Pin */}

          <div className="absolute inset-0 flex items-center justify-center">

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
              className="text-8xl"
            >
              📍
            </motion.div>

          </div>

        </div>

      </div>

      {/* Status Cards */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">

          <h2 className="text-xl font-bold">
            📡 GPS Status
          </h2>

          <p className="mt-3 text-green-400">
            Connected
          </p>

        </div>

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">

          <h2 className="text-xl font-bold">
            👨‍👩‍👧 Guardians
          </h2>

          <p className="mt-3 text-gray-400">
            3 Connected
          </p>

        </div>

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">

          <h2 className="text-xl font-bold">
            🚨 Emergency Share
          </h2>

          <p className="mt-3 text-green-400">
            Ready
          </p>

        </div>

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">

          <h2 className="text-xl font-bold">
            ⏱ Last Update
          </h2>

          <p className="mt-3 text-gray-400">
            Just Now
          </p>

        </div>

      </div>

      {/* Working */}

      <div className="bg-[#161B2E] rounded-3xl p-8 mt-12">

        <h2 className="text-3xl font-bold mb-6">
          How Live Tracking Works
        </h2>

        <div className="space-y-5 text-gray-300">

          <div>📍 Continuously updates your live location.</div>

          <div>👨‍👩‍👧 Shares your location with trusted guardians.</div>

          <div>🚨 Automatically activates during emergencies.</div>

          <div>📡 Works with GPS for accurate tracking.</div>

          <div>🛡 Keeps location data secure and private.</div>

        </div>

      </div>

    </div>
  );
}

export default LiveTracking;