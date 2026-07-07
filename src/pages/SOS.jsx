import React, { useRef } from "react";
import FeatureCard from "@/components/FeatureCard";

export default function SOS({ goBack, triggerSOS }) {

  const holdTimer = useRef(null);

  const startHold = () => {
    holdTimer.current = setTimeout(() => {
      triggerSOS();
    }, 2000); // 2 seconds hold
  };

  const cancelHold = () => {
    clearTimeout(holdTimer.current);
  };

  return (
    <FeatureCard
      goBack={goBack}
      title="Emergency SOS"
      icon="🚨"
      description="Press and hold the SOS button to instantly trigger emergency response."
    >

      {/* SOS BUTTON */}
      <div className="flex flex-col items-center">

        <div
          onMouseDown={startHold}
          onMouseUp={cancelHold}
          onMouseLeave={cancelHold}
          onTouchStart={startHold}
          onTouchEnd={cancelHold}
          className="w-64 h-64 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_60px_red] hover:scale-110 transition cursor-pointer active:scale-95"
        >
          <h2 className="text-5xl font-bold">
            HOLD SOS
          </h2>
        </div>

        <p className="mt-10 text-xl text-gray-300">
          Press and hold for 2 seconds to trigger emergency
        </p>
        <p className="text-sm text-gray-400 mt-2">
  System monitoring active...
</p>

      </div>

    </FeatureCard>
  );
}