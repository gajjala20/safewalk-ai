import React from "react";
import RotatingRing from "../components/RotatingRing";
import DashboardStatus from "../components/DashboardStatus";
import RingInfo from "../components/RingInfo";
import FeatureCard from "../components/FeatureCard";
import VoiceGuardian from "../components/SmartRing/VoiceGuardian";

function Dashboard() {
  const features = [
    {
      icon: "🚨",
      title: "Emergency SOS",
      description: "Instant emergency alert system",
      color: "bg-red-600",
    },
    {
      icon: "🎤",
      title: "Voice Guardian",
      description: "Detects danger words automatically",
      color: "bg-purple-600",
    },
   {
       icon: "🧠",
      title: "AI Danger Detection",
      description: "Detects and analyzes dangerous situations",
      color: "bg-blue-600",
   },
    {
      icon: "🎙",
      title: "Evidence Recorder",
      description: "Automatically records evidence",
      color: "bg-green-600",
    },
    {
      icon: "📍",
      title: "Live Tracking",
      description: "Real-time location monitoring",
      color: "bg-pink-600",
    },
    {
      icon: "📊",
      title: "Analytics",
      description: "View reports and activity",
      color: "bg-yellow-500",
    },
    {
      icon: "👨‍👩‍👧",
      title: "Emergency Contacts",
      description: "Manage trusted contacts",
      color: "bg-cyan-600",
    },
    {
      icon: "⚙️",
      title: "Settings",
      description: "Customize Smart Ring",
      color: "bg-gray-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#090B16] text-white">

      {/* Header */}
      <div className="text-center pt-10">
        <h1 className="text-5xl font-bold">
          💍 Smart Safety Ring
        </h1>

        <p className="text-gray-400 mt-3 text-lg">
          AI Powered Personal Safety Device
        </p>
      </div>

      {/* Rotating Ring */}
      <div className="mt-12 flex justify-center">
        <RotatingRing />
      </div>

      {/* Dashboard Status */}
      <div className="px-8 mt-10">
        <DashboardStatus />
      </div>

      {/* Ring Information */}
      <div className="px-8 mt-10">
        <RingInfo />
      </div>

      {/* Feature Cards */}
      <div className="px-8 mt-14 pb-16">

        <h2 className="text-3xl font-bold text-center mb-8">
          Smart Ring Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
            />
          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;