import React, { useState } from "react";
import {
Mic,
Hand,
Radio,
MapPin,
Users,
AlertTriangle
} from "lucide-react";

function RingFeatures(){

const [voice,setVoice]=useState(true);
const [touch,setTouch]=useState(true);
const [recording,setRecording]=useState(false);
const [gps,setGps]=useState(true);
const [guardian,setGuardian]=useState(true);

return(

<div className="mt-12">

<h2 className="text-3xl font-bold mb-8">

💍 Smart Ring Features

</h2>

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

{/* Voice */}

<div className="bg-[#171A2E] rounded-2xl p-6">

<Mic size={45} className="text-purple-400"/>

<h3 className="text-xl mt-4 font-semibold">

Voice Detection

</h3>

<p className="text-gray-400">

Detects "Help", "Save Me"

</p>

<button

className={`mt-4 px-5 py-2 rounded-xl ${
voice
?"bg-green-600"
:"bg-red-600"
}`}

onClick={()=>setVoice(!voice)}

>

{voice?"ON":"OFF"}

</button>

</div>

{/* Touch */}

<div className="bg-[#171A2E] rounded-2xl p-6">

<Hand size={45} className="text-pink-400"/>

<h3 className="text-xl mt-4 font-semibold">

Touch SOS

</h3>

<p className="text-gray-400">

Double Tap Trigger

</p>

<button

className={`mt-4 px-5 py-2 rounded-xl ${
touch
?"bg-green-600"
:"bg-red-600"
}`}

onClick={()=>setTouch(!touch)}

>

{touch?"READY":"OFF"}

</button>

</div>

{/* Recorder */}

<div className="bg-[#171A2E] rounded-2xl p-6">

<Radio size={45} className="text-yellow-400"/>

<h3 className="text-xl mt-4 font-semibold">

Audio Recorder

</h3>

<p className="text-gray-400">

Stores Emergency Audio

</p>

<button

className={`mt-4 px-5 py-2 rounded-xl ${
recording
?"bg-red-600"
:"bg-blue-600"
}`}

onClick={()=>setRecording(!recording)}

>

{recording?"Recording":"Start"}

</button>

</div>

{/* GPS */}

<div className="bg-[#171A2E] rounded-2xl p-6">

<MapPin size={45} className="text-red-400"/>

<h3 className="text-xl mt-4 font-semibold">

GPS Tracking

</h3>

<p className="text-gray-400">

Shares Live Location

</p>

<button

className={`mt-4 px-5 py-2 rounded-xl ${
gps
?"bg-green-600"
:"bg-red-600"
}`}

onClick={()=>setGps(!gps)}

>

{gps?"ACTIVE":"OFF"}

</button>

</div>

{/* Guardian */}

<div className="bg-[#171A2E] rounded-2xl p-6">

<Users size={45} className="text-cyan-400"/>

<h3 className="text-xl mt-4 font-semibold">

Guardian Alert

</h3>

<p className="text-gray-400">

Notify Emergency Contact

</p>

<button

className={`mt-4 px-5 py-2 rounded-xl ${
guardian
?"bg-green-600"
:"bg-red-600"
}`}

onClick={()=>setGuardian(!guardian)}

>

{guardian?"Linked":"Not Linked"}

</button>

</div>

{/* Test */}

<div className="bg-[#171A2E] rounded-2xl p-6">

<AlertTriangle size={45} className="text-orange-400"/>

<h3 className="text-xl mt-4 font-semibold">

Emergency Demo

</h3>

<p className="text-gray-400">

Simulate Danger

</p>

<button

className="mt-4 px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700"

onClick={()=>alert("Emergency Simulation Started")}

>

Run Demo

</button>

</div>

</div>

</div>

);

}

export default RingFeatures;