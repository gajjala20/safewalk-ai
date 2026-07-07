import React, { useState, useRef } from "react";
import { Mic, MicOff, ShieldAlert, ShieldCheck } from "lucide-react";
import { sendAudio } from "../../api/speech";

function VoiceDetection({ goBack, triggerAlert }) {

  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("Idle");
  const [dangerScore, setDangerScore] = useState(0);
  const [transcript, setTranscript] = useState("");

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const intervalRef = useRef(null);

  const emergencyWords = [
    "help",
    "help me",
    "please help",
    "please",
    "save me",
    "stop",
    "leave me",
    "no",
    "don't touch me",
    "dont touch me",
    "attack",
    "danger",
    "call police",
    "call the police",
    "emergency"
  ];

  const analyzeAudio = async (blob) => {

    try {

      setStatus("🧠 AI Processing...");

      const result = await sendAudio(blob);

      const text = (result.text || "").toLowerCase().trim();

      setTranscript(text);

      let found = false;

      emergencyWords.forEach((word) => {

        if (text.includes(word)) {

          found = true;

        }

      });

      if (found) {

        setDangerScore(100);

        setStatus("🚨 Emergency Triggered");

        if (triggerAlert) {

          triggerAlert();

        }

      } else {

        setDangerScore(0);

        setStatus("🎤 Listening...");

      }

    } catch (err) {

      console.error(err);

      setStatus("Backend Error");

    }

  };

  const startListening = async () => {

    try {

      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio: true,
        });

      const recorder =
        new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      chunksRef.current = [];

      recorder.ondataavailable = (e) => {

        if (e.data.size > 0) {

          chunksRef.current.push(e.data);

        }

      };
            recorder.onstop = async () => {

        const audioBlob = new Blob(
          chunksRef.current,
          {
            type: "audio/webm",
          }
        );

        chunksRef.current = [];

        await analyzeAudio(audioBlob);

        if (mediaRecorderRef.current) {

    mediaRecorderRef.current.start();

    setTimeout(() => {

        mediaRecorderRef.current.stop();

    },3000);

}

      };

      recorder.start();

      setListening(true);

      setStatus("🎤 Listening...");

      setTimeout(() => {

        recorder.stop();

      }, 3000);

    } catch (err) {

      console.error(err);

      alert("Please allow microphone permission.");

    }

  };



  const stopListening = () => {

    if (mediaRecorderRef.current) {

      mediaRecorderRef.current.stream
        .getTracks()
        .forEach((track) => track.stop());

    }

    clearInterval(intervalRef.current);

    setListening(false);

    setDangerScore(0);

    setTranscript("");

    setStatus("Monitoring Stopped");

  };



  return (

    <div className="min-h-screen bg-gradient-to-b from-[#030712] via-[#07182d] to-black text-white p-10">

      <button
        onClick={goBack}
        className="mb-8 px-6 py-3 rounded-xl border border-cyan-400 text-cyan-300 hover:bg-cyan-500/10"
      >
        ← Back to Dashboard
      </button>

      <div className="flex items-center gap-4">

        {

          dangerScore > 0

          ?

          <ShieldAlert
            size={70}
            className="text-red-500 animate-pulse"
          />

          :

          <ShieldCheck
            size={70}
            className="text-green-400"
          />

        }

        <div>

          <h1 className="text-5xl font-black">
            Voice Guardian
          </h1>

          <p className="text-gray-400 mt-2">

            Whisper AI Emergency Detection

          </p>

        </div>

      </div>



      <div className="mt-10 bg-[#171A2E] rounded-3xl p-8">

        <h2 className="text-2xl font-bold">

          {status}

        </h2>

        <p className="mt-4 text-cyan-300">

          Transcript:

        </p>

        <div className="mt-2 bg-black/30 rounded-xl p-4 min-h-[80px]">

          {transcript || "Waiting for speech..."}

        </div>

        <p className="mt-5 text-lg">

          Threat Score:

          <span className="text-red-400 font-bold">

            {" "}

            {dangerScore}%

          </span>

        </p>
                <div className="mt-8">

          {

            !listening ?

            <button
              onClick={startListening}
              className="
              w-full
              bg-purple-600
              hover:bg-purple-700
              px-8
              py-4
              rounded-xl
              font-bold
              flex
              justify-center
              items-center
              gap-3
              transition
              "
            >

              <Mic size={24} />

              Start Listening

            </button>

            :

            <button
              onClick={stopListening}
              className="
              w-full
              bg-red-600
              hover:bg-red-700
              px-8
              py-4
              rounded-xl
              font-bold
              flex
              justify-center
              items-center
              gap-3
              transition
              "
            >

              <MicOff size={24} />

              Stop Listening

            </button>

          }

        </div>

      </div>

    </div>

  );

}

export default VoiceDetection;