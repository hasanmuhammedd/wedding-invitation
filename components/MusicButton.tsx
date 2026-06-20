"use client";

import { motion } from "framer-motion";
import { useMusic } from "./MusicProvider";
import { useState } from "react";


export default function MusicButton() {


  const { playMusic, pauseMusic } = useMusic();

  const [playing,setPlaying] = useState(false);



  const toggleMusic = () => {


    if(playing){

      pauseMusic();

      setPlaying(false);


    }else{


      playMusic();

      setPlaying(true);


    }

  };




  return (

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



      <span

        className="
        absolute
        inset-2
        rounded-full
        border
        border-[#d4af37]/40
        "

      />




      {
        playing

        ?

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


        :

        <span className="relative">

          ♪

        </span>

      }



    </motion.button>

  );

}