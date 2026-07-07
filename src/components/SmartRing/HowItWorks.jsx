import React from "react";
import {
Watch,
Bluetooth,
Mic,
Brain,
Radio,
MapPin,
Users,
ShieldAlert
} from "lucide-react";

function HowItWorks(){

const steps=[

{
icon:<Watch size={35}/>,
title:"Wear Smart Ring",
desc:"User wears the smart safety ring."
},

{
icon:<Bluetooth size={35}/>,
title:"Bluetooth Connected",
desc:"Ring connects to SafeWalk AI App."
},

{
icon:<Mic size={35}/>,
title:"Voice / Touch Detection",
desc:"Ring detects voice commands or touch gestures."
},

{
icon:<Brain size={35}/>,
title:"AI Analysis",
desc:"AI checks if the situation is dangerous."
},

{
icon:<Radio size={35}/>,
title:"Start Recording",
desc:"Emergency audio recording begins."
},

{
icon:<MapPin size={35}/>,
title:"Share GPS",
desc:"Current live location is shared."
},

{
icon:<Users size={35}/>,
title:"Guardian Alert",
desc:"Emergency notification sent."
},

{
icon:<ShieldAlert size={35}/>,
title:"SOS Activated",
desc:"Emergency request successfully triggered."
}

];

return(

<div className="mt-16">

<h2 className="text-3xl font-bold mb-10">

⚙ How Smart Ring Works

</h2>

<div className="space-y-8">

{

steps.map((step,index)=>(

<div
key={index}
className="flex items-center gap-6"
>

<div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center">

{step.icon}

</div>

<div>

<h3 className="text-xl font-semibold">

{step.title}

</h3>

<p className="text-gray-400">

{step.desc}

</p>

</div>

</div>

))

}

</div>

</div>

);

}

export default HowItWorks;