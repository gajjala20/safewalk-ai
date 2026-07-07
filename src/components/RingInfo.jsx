import { ShieldCheck, Mic, MapPin, FileAudio, Brain, Hand } from "lucide-react";

function RingInfo() {
  return (
    <div className="bg-[#161B2E] rounded-3xl p-8 mt-10 shadow-xl">

      <h2 className="text-3xl font-bold text-white">
        💍 Smart Safety Ring
      </h2>

      <p className="text-gray-400 mt-3">
        An AI-powered wearable safety device that continuously protects the user
        by detecting danger, recording evidence, and triggering emergency actions
        without requiring manual intervention.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div className="flex items-center gap-4">
          <ShieldCheck className="text-green-400" size={32}/>
          <span>24 × 7 Protection</span>
        </div>

        <div className="flex items-center gap-4">
          <Mic className="text-purple-400" size={32}/>
          <span>Voice Threat Detection</span>
        </div>

        <div className="flex items-center gap-4">
          <Brain className="text-cyan-400" size={32}/>
          <span>AI Danger Analysis</span>
        </div>

        <div className="flex items-center gap-4">
          <Hand className="text-red-400" size={32}/>
          <span>Touch SOS Activation</span>
        </div>

        <div className="flex items-center gap-4">
          <MapPin className="text-yellow-400" size={32}/>
          <span>Live GPS Tracking</span>
        </div>

        <div className="flex items-center gap-4">
          <FileAudio className="text-pink-400" size={32}/>
          <span>Automatic Evidence Recording</span>
        </div>

      </div>

    </div>
  );
}

export default RingInfo;