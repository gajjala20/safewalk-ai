import React, { useState } from "react";

import RotatingRing from "@/components/RotatingRing";
import EmergencyPopup from "@/components/SmartRing/EmergencyPopup";

import VoiceDetection from "@/components/SmartRing/VoiceDetection";
import TouchSOS from "@/components/SmartRing/TouchSOS";

import AIDangerDetection from "@/components/SmartRing/AIDangerDetection";
import GPSGuardian from "@/components/SmartRing/GPSGuardian";
import EmergencyRecorder from "@/components/SmartRing/EmergencyRecorder";
import EmergencyHub from "@/components/SmartRing/EmergencyHub";
import RingAnalytics from "@/components/SmartRing/RingAnalytics";
import RingSettings from "@/components/SmartRing/RingSettings";


export default function SmartRing() {

  const [page, setPage] = useState("landing");
  const [showAlert, setShowAlert] = useState(false);
  const [location] = useState("Chintalkunta, Andhra Pradesh");
  const [isLocked, setIsLocked] = useState(false);


  const triggerEmergency = () => {
    setShowAlert(true);
    setIsLocked(true);
  };


  const resetEmergency = () => {
    setShowAlert(false);
    setIsLocked(false);
  };


  const features = [
    { title: "Voice Guardian", icon: "🎙️" },
    { title: "Touch SOS", icon: "🆘" },
    { title: "AI Danger Detection", icon: "🧠" },
    { title: "GPS Guardian", icon: "📍" },
    { title: "Emergency Recorder", icon: "🎥" },
    { title: "Emergency Hub", icon: "🚨" },
    { title: "Ring Analytics", icon: "📊" },
    { title: "Settings", icon: "⚙️" }
  ];



  const MenuButton = ({ title, icon }) => (

    <div
      onClick={() => setPage(title)}
      className="
      cursor-pointer 
      group 
      relative 
      overflow-hidden 
      rounded-3xl 
      bg-[#09111d] 
      border 
      border-cyan-500/20 
      hover:border-cyan-300 
      transition-all
      "
    >

      <div className="p-6">

        <div className="text-4xl">
          {icon}
        </div>


        <h2 className="text-xl font-bold mt-4">
          {title}
        </h2>


        <p className="text-gray-400 text-sm mt-2">
          AI Protection Module
        </p>


      </div>

    </div>

  );



  return (

    <div className="
    min-h-screen 
    bg-gradient-to-b 
    from-[#030712] 
    via-[#07182d] 
    to-black 
    text-white
    ">


      {/* Emergency Popup */}

      <EmergencyPopup
        show={showAlert}
        onClose={resetEmergency}
        location={location}
      />



      {/* Landing */}

      {page === "landing" && (

        <div className="
        flex 
        flex-col 
        items-center 
        justify-center 
        min-h-screen
        ">


          <h1 className="
          text-5xl 
          font-bold 
          text-cyan-300
          ">
            Smart Safety Ring
          </h1>



          <div
            onClick={() => setPage("menu")}
            className="mt-8"
          >

            <RotatingRing />

          </div>


        </div>

      )}






      {/* Dashboard */}

      {page === "menu" && (

        <div className="p-8">


          <h1 className="
          text-3xl 
          font-bold 
          text-cyan-300 
          mb-6
          ">
            Dashboard
          </h1>



          <div className="
          grid 
          grid-cols-2 
          gap-5
          ">


            {features.map((item)=>(

              <MenuButton
                key={item.title}
                title={item.title}
                icon={item.icon}
              />

            ))}


          </div>


        </div>

      )}






      {/* Feature Pages */}


      {page === "Voice Guardian" && (

        <VoiceDetection
          goBack={() => setPage("menu")}
          triggerAlert={triggerEmergency}
        />

      )}



      {page === "Touch SOS" && (

        <TouchSOS
          goBack={() => setPage("menu")}
          triggerSOS={triggerEmergency}
        />

      )}



      {page === "AI Danger Detection" && (

        <AIDangerDetection
          goBack={() => setPage("menu")}
          triggerAlert={triggerEmergency}
        />

      )}



      {page === "GPS Guardian" && (

        <GPSGuardian
          goBack={() => setPage("menu")}
        />

      )}



      {page === "Emergency Recorder" && (

        <EmergencyRecorder
          goBack={() => setPage("menu")}
        />

      )}



      {page === "Emergency Hub" && (

        <EmergencyHub
          goBack={() => setPage("menu")}
        />

      )}



      {page === "Ring Analytics" && (

        <RingAnalytics
          goBack={() => setPage("menu")}
        />

      )}



      {page === "Settings" && (

        <RingSettings
          goBack={() => setPage("menu")}
        />

      )}



    </div>

  );

}