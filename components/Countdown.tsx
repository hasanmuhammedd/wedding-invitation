"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import WeddingBackground from "./WeddingBackground";


export default function Countdown() {


  const targetDate = new Date(
    "2026-09-06T19:30:00"
  ).getTime();



  const [time,setTime] = useState(
    targetDate - Date.now()
  );



  useEffect(()=>{

    const timer = setInterval(()=>{

      setTime(targetDate - Date.now());

    },1000);


    return ()=>clearInterval(timer);

  },[]);





  const days = Math.max(
    0,
    Math.floor(time / (1000 * 60 * 60 * 24))
  );


  const hours = Math.max(
    0,
    Math.floor((time / (1000 * 60 * 60)) % 24)
  );


  const minutes = Math.max(
    0,
    Math.floor((time / (1000 * 60)) % 60)
  );


  const seconds = Math.max(
    0,
    Math.floor((time / 1000) % 60)
  );






  const items = [

    {
      label:"Days",
      value:days
    },

    {
      label:"Hours",
      value:hours
    },

    {
      label:"Minutes",
      value:minutes
    },

    {
      label:"Seconds",
      value:seconds
    }

  ];






  return (

    <section

      className="
        relative
        min-h-[80vh]
        bg-black
        text-white
        flex
        items-center
        justify-center
        px-6
        py-32
        overflow-hidden
      "

    >



      <WeddingBackground />





      <div

        className="
          relative
          z-10
          max-w-6xl
          w-full
          text-center
        "

      >







        <motion.p

          initial={{
            opacity:0,
            y:20
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:.8
          }}

          className="
            uppercase
            tracking-[0.6em]
            text-xs
            text-[#d4af37]
            mb-6
          "

        >

          The Big Day

        </motion.p>









        <motion.h2

          initial={{
            opacity:0,
            y:30
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:1
          }}

          className="
            text-5xl
            md:text-7xl
            font-serif
            text-[#d4af37]
            drop-shadow-[0_0_25px_rgba(212,175,55,.35)]
          "

        >

          Countdown

        </motion.h2>








        <div

          className="
            flex
            items-center
            justify-center
            gap-5
            my-10
          "

        >


          <span

            className="
              w-24
              h-px
              bg-[#d4af37]/50
            "

          />



          <span

            className="
              text-[#d4af37]
              text-2xl
            "

          >

            ✧

          </span>



          <span

            className="
              w-24
              h-px
              bg-[#d4af37]/50
            "

          />



        </div>









        <p

          className="
            text-neutral-300
            font-serif
            text-lg
          "

        >

          Until Hassan & Safa say "I Do"

        </p>









        <div

          className="
            mt-16
            grid
            grid-cols-2
            md:grid-cols-4
            gap-6
          "

        >






          {items.map((item,index)=>(



            <motion.div


              key={item.label}


              initial={{

                opacity:0,
                y:40

              }}


              whileInView={{

                opacity:1,
                y:0

              }}


              viewport={{

                once:true

              }}



              transition={{

                delay:index * .15

              }}



              whileHover={{

                y:-8

              }}



              className="
                relative
                h-40
                rounded-3xl
                bg-white/5
                backdrop-blur-xl
                border
                border-[#d4af37]/30
                flex
                flex-col
                items-center
                justify-center
                overflow-hidden
                shadow-[0_0_50px_rgba(212,175,55,.12)]
              "

            >




              <div

                className="
                  absolute
                  inset-2
                  rounded-2xl
                  border
                  border-[#d4af37]/10
                "

              />







              <motion.span

                key={item.value}


                initial={{

                  opacity:0,
                  scale:.7

                }}


                animate={{

                  opacity:1,
                  scale:1

                }}


                transition={{

                  duration:.3

                }}


                className="
                  relative
                  text-5xl
                  md:text-6xl
                  font-serif
                  text-[#d4af37]
                "

              >

                {
                  String(item.value)
                  .padStart(2,"0")
                }


              </motion.span>








              <span

                className="
                  relative
                  mt-3
                  uppercase
                  tracking-[0.35em]
                  text-xs
                  text-neutral-400
                "

              >

                {item.label}


              </span>





            </motion.div>



          ))}





        </div>






      </div>



    </section>

  );

}