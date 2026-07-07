import React, { useState } from "react";
import { Shield, Bluetooth } from "lucide-react";

function AnimatedRing() {

  const [connected, setConnected] = useState(false);

  return (

    <div className="flex flex-col items-center">

      <div
        className={`relative w-60 h-60 rounded-full flex items-center justify-center transition-all duration-700 ${
          connected
            ? "shadow-[0_0_80px_#00ffcc]"
            : "shadow-[0_0_60px_#7c3aed]"
        }`}
      >

        <div
          className={`absolute w-56 h-56 rounded-full border-8 animate-spin ${
            connected
              ? "border-cyan-400"
              : "border-purple-500"
          }`}
          style={{ animationDuration: "10s" }}
        ></div>

        <div className="absolute w-44 h-44 rounded-full border-4 border-blue-400 animate-pulse"></div>

        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">

          <Shield color="white" size={42} />

        </div>

      </div>

      <h2 className="mt-6 text-2xl font-bold">

        {connected
          ? "🟢 Ring Connected"
          : "🔴 Ring Not Connected"}

      </h2>

      <button

        onClick={() => setConnected(!connected)}

        className="mt-6 px-8 py-3 bg-purple-700 rounded-xl hover:bg-purple-600"

      >

        <Bluetooth className="inline mr-2"/>

        {connected
          ? "Disconnect Ring"
          : "Connect Ring"}

      </button>

    </div>

  );

}

export default AnimatedRing;