import React from "react";
import EmergencyRecorder from "@/components/EmergencyRecorder";


function DashboardStatus() {

  return (

    <div>


      {/* Status Cards */}

      <div className="
      grid 
      grid-cols-2 
      md:grid-cols-4 
      gap-6
      ">


        {/* Ring Status */}

        <div className="
        bg-[#161B2E]
        rounded-2xl
        p-6
        shadow-lg
        hover:scale-105
        transition
        ">

          <h3 className="text-gray-400 text-sm">
            Ring Status
          </h3>

          <h1 className="
          text-2xl
          font-bold
          mt-2
          text-green-400
          ">
            Active
          </h1>

          <p className="text-gray-500 mt-2">
            Running 24 × 7
          </p>

        </div>





        {/* AI Protection */}

        <div className="
        bg-[#161B2E]
        rounded-2xl
        p-6
        shadow-lg
        hover:scale-105
        transition
        ">

          <h3 className="text-gray-400 text-sm">
            AI Protection
          </h3>

          <h1 className="
          text-2xl
          font-bold
          mt-2
          text-cyan-400
          ">
            Enabled
          </h1>

          <p className="text-gray-500 mt-2">
            Monitoring Environment
          </p>

        </div>







        {/* Emergency */}

        <div className="
        bg-[#161B2E]
        rounded-2xl
        p-6
        shadow-lg
        hover:scale-105
        transition
        ">

          <h3 className="text-gray-400 text-sm">
            Emergency Mode
          </h3>

          <h1 className="
          text-2xl
          font-bold
          mt-2
          text-red-400
          ">
            Ready
          </h1>

          <p className="text-gray-500 mt-2">
            Instant SOS Response
          </p>

        </div>







        {/* Voice Detection */}

        <div className="
        bg-[#161B2E]
        rounded-2xl
        p-6
        shadow-lg
        hover:scale-105
        transition
        ">

          <h3 className="text-gray-400 text-sm">
            Voice Detection
          </h3>

          <h1 className="
          text-2xl
          font-bold
          mt-2
          text-purple-400
          ">
            Listening
          </h1>

          <p className="text-gray-500 mt-2">
            Detecting Danger Sounds
          </p>

        </div>



      </div>







      {/* Emergency Recording */}

      <div className="mt-8">


        <EmergencyRecorder />


      </div>



    </div>

  );

}


export default DashboardStatus;