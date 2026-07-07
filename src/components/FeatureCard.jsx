import React from "react";

export default function FeatureCard({
  goBack,
  title,
  icon,
  description,
  children,
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030712] via-[#07182d] to-black text-white p-10">

      {/* Back Button */}
      <button
        onClick={goBack}
        className="mb-8 px-6 py-3 rounded-xl border border-cyan-400 text-cyan-300 hover:bg-cyan-500/10 transition"
      >
        ← Back to Dashboard
      </button>

      {/* Header */}
      <h1 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
        {icon} {title}
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        {description}
      </p>

      {/* Page Content */}
      <div className="mt-10">
        {children}
      </div>

    </div>
  );
}