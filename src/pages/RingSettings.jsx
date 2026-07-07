import React, { useState } from "react";

function RingSettings() {

  const [voice, setVoice] = useState(true);
  const [touch, setTouch] = useState(true);
  const [recording, setRecording] = useState(true);

  return (

    <div className="container mt-5">

      <h2 className="text-center">
        ⚙ Smart Ring Settings
      </h2>

      <div className="card p-4 shadow">

        <div className="form-check form-switch">

          <input
            className="form-check-input"
            type="checkbox"
            checked={voice}
            onChange={()=>setVoice(!voice)}
          />

          <label className="form-check-label">
            Voice Detection
          </label>

        </div>

        <br />

        <div className="form-check form-switch">

          <input
            className="form-check-input"
            type="checkbox"
            checked={touch}
            onChange={()=>setTouch(!touch)}
          />

          <label className="form-check-label">
            Touch SOS
          </label>

        </div>

        <br />

        <div className="form-check form-switch">

          <input
            className="form-check-input"
            type="checkbox"
            checked={recording}
            onChange={()=>setRecording(!recording)}
          />

          <label className="form-check-label">
            Auto Audio Recording
          </label>

        </div>

      </div>

    </div>

  );
}

export default RingSettings;