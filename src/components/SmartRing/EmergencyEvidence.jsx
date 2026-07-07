import React, { useState } from "react";
import {
Mic,
MapPin,
Brain,
Users,
Clock,
FileText,
ShieldAlert
} from "lucide-react";

function EmergencyEvidence(){

const [report,setReport]=useState(null);

const generateReport=()=>{

const currentTime=new Date().toLocaleString();

setReport({

time:currentTime,

location:"Latitude: 17.3850\nLongitude: 78.4867",

audio:"Emergency_Audio_001.webm",

score:"98%",

guardian:"Alert Delivered",

status:"Emergency Report Generated"

});

};

return(

<div className="mt-20 bg-[#171A2E] rounded-2xl p-8">

<h2 className="text-3xl font-bold">

📄 Emergency Evidence Dashboard

</h2>

<p className="text-gray-400 mt-2">

All emergency evidence collected by the Smart Ring.

</p>

<button

onClick={generateReport}

className="mt-8 bg-red-600 hover:bg-red-700 px-8 py-3 rounded-xl"

>

<ShieldAlert className="inline mr-2"/>

Generate Emergency Report

</button>

{

report &&

<div className="grid md:grid-cols-2 gap-6 mt-10">

<div className="bg-[#23263A] rounded-xl p-5">

<Clock className="text-yellow-400"/>

<h3 className="font-bold mt-3">

Emergency Time

</h3>

<p>

{report.time}

</p>

</div>

<div className="bg-[#23263A] rounded-xl p-5">

<MapPin className="text-red-400"/>

<h3 className="font-bold mt-3">

GPS Location

</h3>

<p className="whitespace-pre-line">

{report.location}

</p>

</div>

<div className="bg-[#23263A] rounded-xl p-5">

<Mic className="text-purple-400"/>

<h3 className="font-bold mt-3">

Recorded Audio

</h3>

<p>

{report.audio}

</p>

</div>

<div className="bg-[#23263A] rounded-xl p-5">

<Brain className="text-cyan-400"/>

<h3 className="font-bold mt-3">

Threat Score

</h3>

<p>

{report.score}

</p>

</div>

<div className="bg-[#23263A] rounded-xl p-5">

<Users className="text-green-400"/>

<h3 className="font-bold mt-3">

Guardian Status

</h3>

<p>

{report.guardian}

</p>

</div>

<div className="bg-[#23263A] rounded-xl p-5">

<FileText className="text-blue-400"/>

<h3 className="font-bold mt-3">

Final Status

</h3>

<p>

{report.status}

</p>

</div>

</div>

}

</div>

);

}

export default EmergencyEvidence;