import React, { useState, useRef, useEffect } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  Mic,
  MicOff,
  Volume2
} from "lucide-react";

function VoiceGuardian() {

  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("Click Start Guardian");
  const [heard, setHeard] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [alertActive, setAlertActive] = useState(false);

  const recognitionRef = useRef(null);
  const listeningRef = useRef(false);

  const emergencyWords = [

    "help",
    "help me",
    "please",
    "please help",
    "save me",
    "stop",
    "leave me",
    "leave",
    "no",
    "dont",
    "don't",
    "emergency",
    "attack",
    "danger",
    "someone help",
    "call police",
    "call the police",
    "kidnap",
    "kidnapping",
    "thief",
    "robbery"

  ];

  useEffect(() => {

    return () => {

      if (recognitionRef.current) {

        recognitionRef.current.stop();

      }

    };

  }, []);

  const startGuardian = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert(
        "Speech Recognition works only in Google Chrome or Microsoft Edge."
      );

      return;

    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = true;

    recognition.interimResults = true;

    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;

    listeningRef.current = true;

    setListening(true);

    setStatus("🎤 Listening to surroundings...");

    recognition.onstart = () => {

      console.log("VoiceGuardian Started");

    };

    recognition.onresult = (event) => {

      let transcript = "";

      let conf = 0;

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {

        transcript +=
          event.results[i][0].transcript + " ";

        conf =
          event.results[i][0].confidence || conf;

      }

      transcript = transcript
        .trim()
        .toLowerCase();

      setHeard(transcript);

      setConfidence(
        Math.round(conf * 100)
      );

      setStatus("🔎 Analyzing...");

      let emergencyDetected = false;

      emergencyWords.forEach((word) => {

        if (transcript.includes(word)) {

          emergencyDetected = true;

        }

      });

      if (emergencyDetected) {

        setAlertActive(true);

        setStatus(
          "🚨 EMERGENCY DETECTED"
        );

      } else {

        setAlertActive(false);

        setStatus(
          "🟢 Environment Safe"
        );

      }

    };
        recognition.onerror = (event) => {

      console.log("Speech Error:", event.error);

      if (
        event.error === "no-speech"
      ) {

        setStatus(
          "🎤 Listening..."
        );

      }

      else if (
        event.error === "audio-capture"
      ) {

        setStatus(
          "❌ Microphone Not Found"
        );

      }

      else if (
        event.error === "not-allowed"
      ) {

        setStatus(
          "❌ Microphone Permission Denied"
        );

      }

    };



    recognition.onend = () => {

      console.log(
        "Recognition Ended"
      );

      if (
        listeningRef.current
      ) {

        recognition.start();

      }

    };



    recognition.start();

  };





  const stopGuardian = () => {

    listeningRef.current = false;

    if (
      recognitionRef.current
    ) {

      recognitionRef.current.stop();

    }

    setListening(false);

    setAlertActive(false);

    setHeard("");

    setConfidence(0);

    setStatus(
      "Monitoring Stopped"
    );

  };





  return (

    <div
      className="
      bg-[#171A2E]
      rounded-3xl
      p-8
      text-white
      max-w-xl
      mx-auto
      shadow-xl
      "
    >

      {

        alertActive

        ?

        <ShieldAlert
          size={75}
          className="
          text-red-500
          mx-auto
          animate-pulse
          "
        />

        :

        <ShieldCheck
          size={75}
          className="
          text-green-400
          mx-auto
          "
        />

      }

      <h2
        className="
        text-3xl
        font-bold
        text-center
        mt-5
        "
      >

        VoiceGuardian AI

      </h2>

      <p
        className="
        text-center
        text-gray-400
        mt-2
        "
      >

        Continuous Emergency
        Phrase Monitoring

      </p>

      <div
        className="
        mt-8
        text-center
        text-2xl
        font-bold
        "
      >

        {status}

      </div>

      <div
        className="
        mt-6
        bg-black/30
        rounded-xl
        p-5
        "
      >

        <div
          className="
          flex
          items-center
          gap-2
          text-cyan-300
          font-bold
          "
        >

          <Volume2 />

          Last Detected Speech

        </div>

        <p
          className="
          mt-3
          text-gray-200
          break-words
          "
        >

          {

            heard ||

            "Listening..."

          }

        </p>

        <p
          className="
          mt-3
          text-sm
          text-gray-400
          "
        >

          Confidence :
          {confidence}%

        </p>

      </div>
            {

        !listening

        ?

        <button

          onClick={startGuardian}

          className="
          mt-8
          w-full
          bg-cyan-500
          hover:bg-cyan-400
          text-black
          font-bold
          py-3
          rounded-xl
          flex
          justify-center
          items-center
          gap-3
          transition-all
          "

        >

          <Mic size={22} />

          Start Guardian

        </button>

        :

        <button

          onClick={stopGuardian}

          className="
          mt-8
          w-full
          bg-red-500
          hover:bg-red-400
          text-white
          font-bold
          py-3
          rounded-xl
          flex
          justify-center
          items-center
          gap-3
          transition-all
          "

        >

          <MicOff size={22} />

          Stop Monitoring

        </button>

      }

      {

        alertActive &&

        <div
          className="
          mt-6
          p-5
          rounded-xl
          bg-red-900/40
          border
          border-red-500
          text-center
          "
        >

          <h3
            className="
            text-red-400
            text-2xl
            font-bold
            "
          >

            🚨 EMERGENCY ALERT 🚨

          </h3>

          <p
            className="
            mt-2
            text-red-200
            "
          >

            Emergency phrase detected.

          </p>

          <p
            className="
            mt-2
            text-white
            break-words
            "
          >

            "{heard}"

          </p>

        </div>

      }

    </div>

  );

}

export default VoiceGuardian;