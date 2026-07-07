import React from "react";
import "./RotatingRing.css";

export default function RotatingRing() {
  return (
    <div className="ring-container">
      <div className="ring-shadow"></div>

      <div className="ring-glow"></div>

      <div className="ring">
        <div className="ring-inner"></div>

        <div className="sensor"></div>

        <div className="light light1"></div>
        <div className="light light2"></div>
        <div className="light light3"></div>
      </div>
    </div>
  );
}