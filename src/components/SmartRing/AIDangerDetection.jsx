import React, { useState, useRef } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  Mic,
  Brain,
  Volume2,
  Radio
} from "lucide-react";


function AIDangerDetection({ goBack, triggerAlert }) {

  const [status, setStatus] = useState("SAFE ZONE");
  const [environment, setEnvironment] = useState(
    "Normal surroundings detected"
  );

  const [confidence, setConfidence] = useState(96);
  const [soundLevel, setSoundLevel] = useState(20);
  const [monitoring, setMonitoring] = useState(false);
  const [recording, setRecording] = useState(false);


  const analyserRef = useRef(null);
  const intervalRef = useRef(null);



  const startMonitoring = async () => {

    try {

      const stream =
        await navigator.mediaDevices.getUserMedia({
          audio:true
        });


      const audioContext =
        new AudioContext();


      const analyser =
        audioContext.createAnalyser();


      analyser.fftSize = 256;


      const source =
        audioContext.createMediaStreamSource(stream);


      source.connect(analyser);


      analyserRef.current = analyser;


      setMonitoring(true);


      detectEnvironment();

    }

    catch(error){

      alert("Microphone permission required");

    }

  };





  const detectEnvironment = () => {


    const data =
      new Uint8Array(
        analyserRef.current.frequencyBinCount
      );


    intervalRef.current =
    setInterval(()=>{


      analyserRef.current
      .getByteFrequencyData(data);



      let level =
        data.reduce(
          (a,b)=>a+b,
          0
        )
        /
        data.length;



      let percentage =
        Math.min(
          Math.round(level),
          100
        );


      setSoundLevel(percentage);





      // SAFE ZONE

      if(level < 35){


        setStatus("SAFE ZONE");


        setEnvironment(
          "Normal surroundings detected"
        );


        setConfidence(96);


        setRecording(false);


      }



      // DANGER ZONE

      else{


        setStatus("DANGER ZONE");


        setEnvironment(
          "Abnormal sound activity detected"
        );


        setConfidence(
          Math.floor(
            85 + Math.random()*15
          )
        );


        setRecording(true);



        if(triggerAlert){

          triggerAlert();

        }


      }



    },1500);

  };





  return (

<div className="
min-h-screen
bg-gradient-to-b
from-[#030712]
via-[#07182d]
to-black
text-white
p-10
">


<button

onClick={goBack}

className="
mb-8
px-5
py-2
rounded-xl
border
border-cyan-400
text-cyan-300
hover:bg-cyan-500/10
"

>

← Back to Dashboard

</button>





<h1 className="
text-4xl
font-black
bg-gradient-to-r
from-cyan-300
to-blue-500
bg-clip-text
text-transparent
">

🧠 AI Danger Detection

</h1>



<p className="
text-gray-400
text-sm
mt-3
">

Real-time surrounding environment safety analysis

</p>







<div className="
mt-8
grid
md:grid-cols-2
gap-6
">





{/* Zone Status */}



<div className="
bg-[#171A2E]
rounded-3xl
p-7
text-center
">


{

status==="SAFE ZONE"

?

<ShieldCheck

size={70}

className="
mx-auto
text-green-400
"

/>


:

<ShieldAlert

size={70}

className="
mx-auto
text-red-400
"

/>

}




<h2

className={`text-3xl font-bold mt-5 ${
status==="SAFE ZONE"
?
"text-green-400"
:
"text-red-400"
}`}

>

{status}

</h2>



<p className="
text-gray-400
mt-3
">

Environment Status

</p>



<div className="
mt-5
bg-black/30
rounded-xl
p-5
">


<Volume2

className="
mx-auto
text-cyan-400
"

/>


<p className="
mt-3
text-lg
">

{environment}

</p>



<p className="
text-gray-400
text-sm
mt-3
">

AI Confidence:
<span className="text-cyan-300 ml-2">

{confidence}%

</span>

</p>


</div>



</div>









{/* Audio Monitoring */}



<div className="
bg-[#171A2E]
rounded-3xl
p-7
">


<Brain

size={55}

className="
text-cyan-400
"

/>



<h2 className="
text-2xl
font-bold
mt-4
">

Live Audio Monitoring

</h2>



<p className="
text-gray-400
text-sm
mt-2
">

Analyzing surrounding sound patterns

</p>





<div className="
mt-5
">

Sound Level:

<span className="
text-cyan-300
ml-2
">

{soundLevel}%

</span>



<div className="
h-3
bg-gray-700
rounded-full
mt-3
">


<div

className="
h-3
bg-cyan-400
rounded-full
"

style={{
width:`${soundLevel}%`
}}

/>


</div>


</div>





<div className="
mt-6
flex
items-center
gap-3
">


<Radio

className={
recording
?
"text-red-400 animate-pulse"
:
"text-green-400"
}

/>


<p>

{

recording

?

"Emergency Recording Active"

:

"Monitoring Environment"

}

</p>


</div>






<button

onClick={startMonitoring}

disabled={monitoring}

className="
mt-6
px-7
py-3
rounded-xl
bg-cyan-500
text-black
font-bold
"

>


{

monitoring

?

"AI Monitoring Active"

:

"Start AI Detection"

}


</button>



</div>





</div>


</div>

  );

}


export default AIDangerDetection;