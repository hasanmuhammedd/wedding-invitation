"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";


export default function MusicButton() {


  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playing,setPlaying] = useState(false);





  const toggleMusic = async()=>{


    if(!audioRef.current) return;



    try{


      if(playing){


        audioRef.current.pause();

        setPlaying(false);


      }else{


        await audioRef.current.play();

        setPlaying(true);


      }



    }catch(error){

      console.log(
        "Music error:",
        error
      );

    }


  };








  return (

    <>


      <audio

        ref={audioRef}

        src="/music/wedding.mp3"

        loop

        preload="auto"

      />







      <motion.button


        onClick={toggleMusic}




        animate={

          playing

          ?

          {

            rotate:360

          }

          :

          {

            rotate:0

          }

        }




        transition={

          playing

          ?

          {

            duration:8,
            repeat:Infinity,
            ease:"linear"

          }

          :

          {

            duration:.4

          }

        }






        whileHover={{

          scale:1.1

        }}



        whileTap={{

          scale:.95

        }}







        className="

          fixed

          bottom-6

          left-6

          z-50

          w-16

          h-16

          rounded-full

          flex

          items-center

          justify-center

          bg-black

          border

          border-[#d4af37]

          text-[#d4af37]

          text-3xl

          shadow-[0_0_40px_rgba(212,175,55,.35)]

          overflow-hidden

        "



      >






        {/* GOLD INNER RING */}

        <span

          className="

            absolute

            inset-2

            rounded-full

            border

            border-[#d4af37]/40

          "

        />







        {playing ? (

          <motion.span

            animate={{

              scale:[1,1.25,1]

            }}

            transition={{

              duration:1.5,
              repeat:Infinity

            }}

            className="relative"

          >

            ❚❚

          </motion.span>


        ):(


          <span className="relative">

            ♪

          </span>


        )}




      </motion.button>



    </>

  );

}