"use client";

import { motion } from "framer-motion";


export default function WeddingBackground() {


  const particles = [
    {x:5,y:15},
    {x:12,y:70},
    {x:20,y:40},
    {x:28,y:85},
    {x:35,y:25},
    {x:42,y:60},
    {x:50,y:10},
    {x:58,y:75},
    {x:65,y:35},
    {x:72,y:90},
    {x:80,y:20},
    {x:88,y:65},
    {x:95,y:45},
    {x:18,y:90},
    {x:55,y:50},
    {x:75,y:55},
    {x:30,y:10},
    {x:90,y:15},
    {x:45,y:85},
    {x:8,y:50},
    {x:60,y:25},
    {x:82,y:80},
    {x:25,y:55},
    {x:68,y:10},
    {x:38,y:70}
  ];



  return (

    <div
      className="
        absolute
        inset-0
        z-0
        pointer-events-none
      "
    >


      {/* BLACK BACKGROUND */}

      <div
        className="
          absolute
          inset-0
          bg-black
        "
      />





      {/* GOLD CENTER GLOW */}

      <motion.div

        animate={{

          scale:[
            1,
            1.3,
            1
          ],

          opacity:[
            .15,
            .35,
            .15
          ]

        }}


        transition={{

          duration:12,
          repeat:Infinity,
          ease:"easeInOut"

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
          blur-[240px]
        "

      />







      {/* ROTATING GOLD LIGHT */}

      <motion.div

        animate={{
          rotate:360
        }}

        transition={{

          duration:60,
          repeat:Infinity,
          ease:"linear"

        }}


        className="
          absolute
          inset-0
          opacity-[0.08]
          bg-[conic-gradient(from_0deg,transparent,#d4af37,transparent)]
          blur-3xl
        "

      />









      {/* FLOATING GOLD PARTICLES */}

      {
        particles.map((p,i)=>(


          <motion.span


            key={i}


            animate={{


              y:[
                0,
                -80,
                0
              ],


              opacity:[
                0,
                .9,
                0
              ],


              scale:[
                .5,
                1.3,
                .5
              ]


            }}



            transition={{


              duration:
                4 + (i % 4),


              delay:
                i * .15,


              repeat:
                Infinity,


              ease:
                "easeInOut"


            }}




            className="

              absolute

              w-[3px]

              h-[3px]

              rounded-full

              bg-[#d4af37]

              shadow-[0_0_25px_#d4af37]

            "




            style={{


              left:
                `${p.x}%`,


              top:
                `${p.y}%`


            }}



          />


        ))
      }









      {/* DARK VIGNETTE */}

      <div

        className="
          absolute
          inset-0
          bg-[radial-gradient(circle,transparent_25%,black_90%)]
        "

      />









      {/* GOLD FRAME */}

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



    </div>

  );

}