"use client";

import { motion } from "framer-motion";


export default function Hero() {


  const particles = [
    {x:5,y:20},
    {x:15,y:70},
    {x:25,y:40},
    {x:35,y:85},
    {x:45,y:25},
    {x:55,y:60},
    {x:65,y:15},
    {x:75,y:80},
    {x:85,y:35},
    {x:95,y:65},
    {x:20,y:90},
    {x:40,y:55},
    {x:60,y:90},
    {x:80,y:55},
    {x:10,y:45},
    {x:70,y:25},
    {x:30,y:15},
    {x:90,y:20},
    {x:50,y:75},
    {x:12,y:85},
    {x:88,y:85},
    {x:35,y:60},
    {x:65,y:50},
    {x:75,y:10},
    {x:45,y:95}
  ];



  return (

    <section

      className="
        relative
        min-h-screen
        overflow-hidden
        flex
        items-center
        justify-center
        text-center
        px-6
        bg-black
      "

    >




      {/* BASE */}

      <div
        className="
          absolute
          inset-0
          bg-black
        "
      />







      {/* GOLD AURA */}

      <motion.div

        animate={{

          scale:[
            1,
            1.25,
            1
          ],

          opacity:[
            .15,
            .4,
            .15
          ]

        }}


        transition={{

          duration:10,
          repeat:Infinity,
          ease:"easeInOut"

        }}



        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[1000px]
          h-[1000px]
          rounded-full
          bg-[#d4af37]/20
          blur-[220px]
        "

      />







      {/* MOVING LIGHT */}

      <motion.div

        animate={{
          rotate:360
        }}

        transition={{
          duration:70,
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







      {/* VIGNETTE */}

      <div

        className="
          absolute
          inset-0
          bg-[radial-gradient(circle,transparent_25%,black_85%)]
        "

      />








      {/* PARTICLES */}

      {
        particles.map((p,i)=>(


          <motion.span

            key={i}


            animate={{

              y:[
                0,
                -60,
                0
              ],

              opacity:[
                0,
                1,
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
                4+(i%4),

              repeat:Infinity,

              delay:
                i*.2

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

              left:`${p.x}%`,
              top:`${p.y}%`

            }}


          />


        ))
      }









      {/* FRAME */}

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









      {/* CONTENT */}

      <motion.div


        initial={{

          opacity:0,
          y:50,
          scale:.96

        }}


        animate={{

          opacity:1,
          y:0,
          scale:1

        }}



        transition={{

          duration:1.5

        }}



        className="
          relative
          z-10
        "

      >







        {/* BISMILLAH */}

        <motion.h2

          initial={{
            opacity:0
          }}

          animate={{
            opacity:1
          }}

          transition={{
            delay:.4,
            duration:1
          }}


          dir="rtl"


          className="
            text-3xl
            md:text-5xl
            font-serif
            text-[#d4af37]
            leading-loose
            drop-shadow-[0_0_25px_rgba(212,175,55,.4)]
          "

        >

          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

        </motion.h2>









        <div

          className="
            flex
            justify-center
            items-center
            gap-5
            my-8
          "

        >

          <span className="w-24 h-px bg-[#d4af37]/50"/>

          <span className="text-[#d4af37] text-xl">
            ✦
          </span>

          <span className="w-24 h-px bg-[#d4af37]/50"/>

        </div>








        <p

          className="
            uppercase
            tracking-[.6em]
            text-xs
            md:text-sm
            text-[#d4af37]
          "

        >

          Wedding Invitation

        </p>







        <div className="mt-10">


          <h1

            className="
              text-5xl
              md:text-8xl
              font-serif
              text-white
            "

          >

            Hassan Eltaher

          </h1>



          <div

            className="
              flex
              items-center
              justify-center
              gap-6
              my-5
            "

          >

            <span className="w-20 h-px bg-[#d4af37]/50"/>


            <span
              className="
                text-5xl
                text-[#d4af37]
                font-serif
              "
            >
              &
            </span>


            <span className="w-20 h-px bg-[#d4af37]/50"/>

          </div>




          <h2

            className="
              text-5xl
              md:text-8xl
              font-serif
              text-white
            "

          >

            Safa Ehab

          </h2>


        </div>








        <motion.div

          initial={{
            opacity:0,
            y:20
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            delay:1.5
          }}


          className="mt-12"

        >


          <p

            className="
              text-xl
              md:text-2xl
              text-neutral-300
              font-serif
            "

          >

            06 September 2026

          </p>



          <p

            className="
              mt-5
              text-[#d4af37]
              tracking-[0.5em]
              uppercase
            "

          >

            7:30 PM

          </p>



        </motion.div>





      </motion.div>



    </section>

  );

}