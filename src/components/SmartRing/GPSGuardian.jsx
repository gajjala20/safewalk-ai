import React, { useState } from "react";
import {
  MapPin,
  Navigation,
  ShieldCheck,
  LocateFixed
} from "lucide-react";


function GPSGuardian({ goBack }) {


  const [tracking, setTracking] = useState(true);

  const [ringLocation, setRingLocation] = useState("");
  const [locating, setLocating] = useState(false);

  const [latitude, setLatitude] = useState("Waiting...");
  const [longitude, setLongitude] = useState("Waiting...");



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



      {/* Back Button */}

      <button

        onClick={goBack}

        className="
        mb-8
        px-6
        py-3
        rounded-xl
        border
        border-cyan-400
        text-cyan-300
        hover:bg-cyan-500/10
        transition
        "

      >

        ← Back to Dashboard

      </button>




      {/* Heading */}

      <h1 className="
      text-5xl
      font-black
      bg-gradient-to-r
      from-cyan-300
      to-blue-500
      bg-clip-text
      text-transparent
      ">

        📍 GPSGuardian

      </h1>



      <p className="
      text-gray-400
      mt-4
      text-lg
      ">

        Real-time location tracking and emergency protection.

      </p>




      <div className="
      mt-10
      grid
      md:grid-cols-2
      gap-6
      ">



        {/* Live Tracking */}

        <div className="
        bg-[#171A2E]
        rounded-3xl
        p-8
        ">


          <MapPin
          size={60}
          className="text-cyan-400 mb-5"
          />


          <h2 className="text-3xl font-bold">

            Live Tracking

          </h2>


          <p className="text-gray-400 mt-2">

            Monitor Smart Ring location in real time.

          </p>



          <button

          onClick={() => setTracking(!tracking)}

          className={`
          mt-6
          px-8
          py-3
          rounded-xl
          font-bold

          ${
            tracking
            ? "bg-green-500 text-black"
            : "bg-gray-600"
          }

          `}

          >

          {
            tracking
            ?
            "GPS ACTIVE"
            :
            "GPS OFF"
          }


          </button>


        </div>







        {/* Current Location */}


        <div className="
        bg-[#171A2E]
        rounded-3xl
        p-8
        ">


          <Navigation
          size={60}
          className="text-blue-400 mb-5"
          />


          <h2 className="text-3xl font-bold">

            Current Location

          </h2>



          <div className="
          mt-5
          text-gray-300
          space-y-3
          ">



          <p>

          🌐 Latitude:

          <span className="
          text-cyan-300
          ml-2
          ">

          {latitude}

          </span>

          </p>



          <p>

          🌐 Longitude:

          <span className="
          text-cyan-300
          ml-2
          ">

          {longitude}

          </span>

          </p>


          </div>


        </div>








        {/* Safety Protection */}


        <div className="
        bg-[#171A2E]
        rounded-3xl
        p-8
        ">


          <ShieldCheck
          size={60}
          className="text-green-400 mb-5"
          />



          <h2 className="text-3xl font-bold">

            Safety Protection

          </h2>



          <p className="
          text-gray-400
          mt-3
          ">

            Emergency contacts can access your live location during SOS.

          </p>



        </div>









        {/* Find My Ring */}



        <div className="
        bg-[#171A2E]
        rounded-3xl
        p-8
        ">



          <LocateFixed

          size={60}

          className="
          text-yellow-400
          mb-5
          "

          />




          <h2 className="text-3xl font-bold">

            Find My Ring

          </h2>




          <p className="
          text-gray-400
          mt-3
          ">

            Locate your Smart Ring using GPS tracking.

          </p>






          <button


          onClick={() => {


          setLocating(true);



          navigator.geolocation.getCurrentPosition(


          (position)=>{


          const lat =
          position.coords.latitude.toFixed(6);



          const lon =
          position.coords.longitude.toFixed(6);



          setLatitude(lat + "°");

          setLongitude(lon + "°");



          setRingLocation(

          `Ring Found ✅

📍 Latitude: ${lat}

📍 Longitude: ${lon}`

          );



          setLocating(false);



          },





          ()=>{


          setRingLocation(

          "Location permission denied ❌"

          );


          setLocating(false);



          }


          );



          }}



          className="
          mt-5
          px-7
          py-3
          rounded-xl
          bg-yellow-500
          text-black
          font-bold
          hover:bg-yellow-400
          transition
          "


          >



          {

          locating

          ?

          "🔍 Locating Ring..."

          :

          "📍 Locate Now"

          }



          </button>







          {

          ringLocation && (


          <div

          className="
          mt-5
          bg-black/30
          rounded-xl
          p-4
          text-sm
          text-cyan-300
          whitespace-pre-line
          "

          >

          {ringLocation}


          </div>


          )

          }



        </div>





      </div>


    </div>

  );

}



export default GPSGuardian;