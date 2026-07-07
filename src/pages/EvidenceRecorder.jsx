import { motion } from "framer-motion";

function EvidenceRecorder() {
  return (
    <div className="min-h-screen bg-[#090B16] text-white px-8 py-10">

      {/* Header */}

      <div className="text-center">

        <h1 className="text-5xl font-bold text-green-400">
          🎙 Evidence Recorder
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Automatically records audio during emergencies to preserve evidence.
        </p>

      </div>

      {/* Recording Animation */}

      <div className="flex justify-center mt-16">

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="w-44 h-44 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_50px_red]"
        >
          <h1 className="text-6xl">🎤</h1>
        </motion.div>

      </div>

      {/* Recording Status */}

      <div className="text-center mt-8">

        <motion.h2
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="text-3xl font-bold text-red-500"
        >
          ● Recording...
        </motion.h2>

        <p className="text-gray-400 mt-2">
          Recording starts automatically when danger is detected.
        </p>

      </div>

      {/* Information Cards */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">
          <h2 className="text-xl font-bold">🎧 Audio Quality</h2>
          <p className="mt-3 text-gray-400">High Definition</p>
        </div>

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">
          <h2 className="text-xl font-bold">☁ Cloud Backup</h2>
          <p className="mt-3 text-gray-400">Enabled</p>
        </div>

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">
          <h2 className="text-xl font-bold">🔒 Encryption</h2>
          <p className="mt-3 text-gray-400">Protected</p>
        </div>

        <div className="bg-[#161B2E] rounded-3xl p-6 shadow-lg">
          <h2 className="text-xl font-bold">📁 Storage</h2>
          <p className="mt-3 text-gray-400">Emergency Folder</p>
        </div>

      </div>

      {/* How it Works */}

      <div className="bg-[#161B2E] rounded-3xl p-8 mt-12">

        <h2 className="text-3xl font-bold mb-6">
          How It Works
        </h2>

        <div className="space-y-5 text-gray-300">

          <div>🎤 Starts recording when danger is detected.</div>

          <div>💾 Saves audio securely.</div>

          <div>🔒 Encrypts recordings for privacy.</div>

          <div>☁ Uploads recordings to secure cloud storage.</div>

          <div>👮 Makes evidence available for emergency contacts or authorities.</div>

        </div>

      </div>

    </div>
  );
}

export default EvidenceRecorder;