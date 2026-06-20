"use client";

import { motion } from "framer-motion";


export default function WeddingBackground() {


  const particles = Array.from({ length: 25 });


  return (

    <>


      {/* Base Background */}

      <div
        className="
          absolute
          inset-0
          bg-black
        "
      />





      {/* Golden Center Glow */}

      <motion.div

        animate={{
          scale:[1,1.2,1],
          opacity:[0.2,0.45,0.2]
        }}

        transition={{
          duration:8,
          repeat:Infinity
        }}

        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[900px]
          h-[900px]
          rounded-full
          bg-[#d4af37]/20
          blur-[180px]
        "

      />







      {/* Gold Light Rays */}

      <div

        className="
          absolute
          inset-0
          opacity-20
          bg-[linear-gradient(120deg,transparent_30%,#d4af37_50%,transparent_70%)]
          blur-3xl
        "

      />







      {/* Vignette */}

      <div

        className="
          absolute
          inset-0
          bg-[radial-gradient(circle,transparent_20%,#000_80%)]
        "

      />







      {/* Floating Gold Dust */}

      {
        particles.map((_,i)=>(


          <motion.span

            key={i}


            animate={{

              y:[
                0,
                -40,
                0
              ],

              opacity:[
                0,
                1,
                0
              ]

            }}


            transition={{

              duration:
                4 + (i % 4),

              repeat:Infinity,

              delay:
                i * .15

            }}



            className="
              absolute
              w-1
              h-1
              rounded-full
              bg-[#d4af37]
              shadow-[0_0_15px_rgba(212,175,55,.8)]
            "



            style={{

              left:
                `${(i * 37) % 100}%`,


              top:
                `${(i * 23) % 100}%`

            }}

          />


        ))
      }








      {/* Golden Frame */}

      <div

        className="
          absolute
          inset-6
          md:inset-10
          rounded-[50px]
          border
          border-[#d4af37]/20
        "

      />



    </>

  );

}