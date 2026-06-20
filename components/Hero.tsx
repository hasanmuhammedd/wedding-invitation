"use client";

import { motion } from "framer-motion";


export default function Hero() {

  const particles = Array.from({ length: 25 });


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






      {/* Floating Golden Dust */}

      {particles.map((_,i)=>(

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
            bg-[#d4af37]
            rounded-full
          "


          style={{

            left:
              `${(i * 37) % 100}%`,

            top:
              `${(i * 23) % 100}%`

          }}

        />

      ))}






      {/* Frame */}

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








      {/* Content */}

      <motion.div


        initial={{
          opacity:0,
          y:60,
          scale:.95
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





        {/* Bismillah */}

        <motion.h2

          initial={{
            opacity:0
          }}

          animate={{
            opacity:1
          }}

          transition={{
            delay:.3,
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







        {/* Ornament */}

        <div

          className="
            flex
            items-center
            justify-center
            gap-5
            my-8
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
              text-xl
            "
          >
            ✦
          </span>


          <span
            className="
              w-24
              h-px
              bg-[#d4af37]/50
            "
          />

        </div>







        <motion.p

          initial={{
            opacity:0,
            letterSpacing:"0.2em"
          }}

          animate={{
            opacity:1,
            letterSpacing:"0.6em"
          }}

          transition={{
            delay:.8,
            duration:1
          }}


          className="
            uppercase
            text-[#d4af37]
            text-xs
            md:text-sm
          "

        >

          Wedding Invitation

        </motion.p>








        <h1

          className="
            mt-10
            text-5xl
            md:text-8xl
            font-serif
            text-white
            drop-shadow-[0_0_35px_rgba(212,175,55,.25)]
          "

        >

          Hassan Eltaher

        </h1>







        <div

          className="
            flex
            justify-center
            items-center
            gap-6
            my-6
          "

        >

          <span
            className="
              w-20
              h-px
              bg-[#d4af37]/50
            "
          />


          <span
            className="
              text-[#d4af37]
              text-6xl
              font-serif
            "
          >
            &
          </span>


          <span
            className="
              w-20
              h-px
              bg-[#d4af37]/50
            "
          />

        </div>







        <h1

          className="
            text-5xl
            md:text-8xl
            font-serif
            text-white
            drop-shadow-[0_0_35px_rgba(212,175,55,.25)]
          "

        >

          Safa Ehab

        </h1>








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

          className="
            mt-12
          "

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