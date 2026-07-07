import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  Square,
  Download
} from "lucide-react";


function EmergencyRecorder({ goBack }) {


  const [recording, setRecording] = useState(false);

  const [time, setTime] = useState(0);

  const [recordings, setRecordings] = useState([]);


  const mediaRecorder = useRef(null);

  const chunks = useRef([]);

  const timer = useRef(null);





  // Load saved recordings

  useEffect(() => {

    const saved =
      JSON.parse(
        localStorage.getItem("emergencyRecordings")
      ) || [];


    setRecordings(saved);


  }, []);







  const startRecording = async () => {


    try {


      const stream =
        await navigator.mediaDevices.getUserMedia({

          audio: true

        });




      mediaRecorder.current =
        new MediaRecorder(stream);




      chunks.current = [];




      mediaRecorder.current.ondataavailable = (event) => {

        chunks.current.push(event.data);

      };






      mediaRecorder.current.onstop = () => {



        const blob =
          new Blob(
            chunks.current,
            {
              type: "audio/webm"
            }
          );



        const url =
          URL.createObjectURL(blob);




        const newRecording = {

          id: Date.now(),

          url: url,

          name:
          "Emergency_Record_" + Date.now(),

          time:
          new Date().toLocaleString()

        };




        const updated = [

          ...recordings,

          newRecording

        ];




        setRecordings(updated);



        localStorage.setItem(

          "emergencyRecordings",

          JSON.stringify(updated)

        );



      };






      mediaRecorder.current.start();



      setRecording(true);



      setTime(0);



      timer.current = setInterval(() => {

        setTime(prev => prev + 1);

      },1000);



    }


    catch(error){


      alert(
        "Microphone permission required"
      );


    }


  };








  const stopRecording = () => {



    if(mediaRecorder.current){


      mediaRecorder.current.stop();



      mediaRecorder.current.stream
      ?.getTracks()
      .forEach(track => track.stop());


    }




    setRecording(false);



    clearInterval(timer.current);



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






      <div className="
      bg-[#171A2E]
      rounded-3xl
      p-8
      max-w-3xl
      ">





        <Mic

        size={60}

        className="
        text-red-400
        mb-5
        "

        />





        <h2 className="
        text-3xl
        font-bold
        ">

          Emergency Recording

        </h2>





        <p className="
        text-gray-400
        mt-3
        ">

          Records surrounding audio during emergency situations.

        </p>







        {
          !recording ?


          <button

          onClick={startRecording}

          className="
          mt-6
          px-7
          py-3
          bg-red-500
          rounded-xl
          font-bold
          text-black
          "

          >

          🎙 Start Recording

          </button>



          :



          <button

          onClick={stopRecording}

          className="
          mt-6
          px-7
          py-3
          bg-gray-500
          rounded-xl
          font-bold
          "

          >

          <Square
          size={18}
          className="inline mr-2"
          />

          Stop Recording

          </button>



        }









        {

          recording &&


          <div className="
          mt-5
          text-red-400
          font-bold
          animate-pulse
          ">

          🔴 Recording Live...

          {time}s

          </div>


        }









        <div className="mt-8">


          <h3 className="
          text-xl
          font-bold
          ">

          Saved Emergency Recordings

          </h3>







          {

          recordings.length === 0 ?


          <p className="
          text-gray-400
          mt-3
          ">

          No recordings saved

          </p>

          :



          recordings.map((record)=>(


          <div

          key={record.id}

          className="
          mt-4
          bg-black/30
          p-4
          rounded-xl
          "


          >


          <p className="
          text-gray-400
          text-sm
          ">

          {record.time}

          </p>




          <audio

          controls

          src={record.url}

          className="
          mt-3
          w-full
          "

          />






          <a

          href={record.url}

          download={`${record.name}.webm`}

          className="
          mt-3
          inline-flex
          items-center
          gap-2
          bg-cyan-500
          text-black
          px-5
          py-2
          rounded-xl
          font-bold
          "

          >


          <Download size={18}/>

          Download


          </a>




          </div>


          ))


          }



        </div>





      </div>



    </div>


  );

}



export default EmergencyRecorder;