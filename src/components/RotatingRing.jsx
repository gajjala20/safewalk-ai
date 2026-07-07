import React from "react";
import "./RotatingRing.css";

export default function RotatingRing() {
  return (
    <div className="ring-scene">

      <div className="ring-platform"></div>

      <div className="ring-glow"></div>

      <div className="smart-ring">

        <div className="ring-inner"></div>

        <div className="sensor-strip"></div>

        <div className="shine"></div>

        <div className="led led1"></div>
        <div className="led led2"></div>
        <div className="led led3"></div>

      </div>

    </div>
  );
}