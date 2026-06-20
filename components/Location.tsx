"use client";

import { motion } from "framer-motion";
import WeddingBackground from "@/components/WeddingBackground";


export default function Location() {

  return (

    <section
      className="
        relative
        min-h-screen
        bg-black
        text-white
        flex
        items-center
        justify-center
        py-32
        px-6
        overflow-hidden
      "
    >


      <WeddingBackground />



      <div
        className="
          relative
          z-10
          max-w-5xl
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

          Join Us

        </motion.p>






        <motion.h2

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
            duration:1
          }}

          className="
            text-5xl
            md:text-7xl
            font-serif
            text-[#d4af37]
            drop-shadow-[0_0_25px_rgba(212,175,55,.3)]
          "

        >

          Wedding Location

        </motion.h2>






        <div
          className="
            flex
            items-center
            justify-center
            gap-5
            my-12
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







        <motion.div

          initial={{
            opacity:0,
            scale:.95
          }}

          whileInView={{
            opacity:1,
            scale:1
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:1
          }}

        >




          <div
            className="
              relative
              rounded-[35px]
              p-10
              bg-white/5
              backdrop-blur-xl
              border
              border-[#d4af37]/30
              shadow-[0_0_60px_rgba(212,175,55,.15)]
              overflow-hidden
            "
          >



            <div
              className="
                absolute
                inset-3
                rounded-[28px]
                border
                border-[#d4af37]/10
              "
            />




            <div
              className="
                relative
                text-[#d4af37]
                text-4xl
                mb-5
              "
            >

              ✦

            </div>





            <h3
              className="
                relative
                text-3xl
                md:text-4xl
                font-serif
                text-white
                mb-5
              "
            >

              فندق دار المشاة

            </h3>





            <p
              className="
                relative
                text-neutral-300
                leading-relaxed
              "
            >

              38H3+J52, Al Shahid Al Mokadem Ahmed Zaki
              <br />
              Heliopolis, Cairo

            </p>



          </div>







          <div
            className="
              relative
              mt-12
              rounded-[35px]
              overflow-hidden
              border
              border-[#d4af37]/30
              shadow-[0_0_60px_rgba(212,175,55,.2)]
              h-[420px]
              p-2
              bg-black/40
            "
          >


            <iframe

              src="https://www.google.com/maps?q=30.0789,31.30243&output=embed"

              className="
                w-full
                h-full
                rounded-[30px]
              "

              loading="lazy"

            />


          </div>







          <motion.a

            href="https://maps.google.com/?q=فندق+دار+المشاة+38H3+J52"

            target="_blank"

            whileHover={{
              scale:1.05
            }}

            whileTap={{
              scale:.95
            }}


            className="
              inline-flex
              items-center
              gap-3
              mt-12
              px-14
              py-5
              rounded-full
              bg-gradient-to-r
              from-[#8b6508]
              via-[#d4af37]
              to-[#f0d878]
              text-black
              font-semibold
              shadow-[0_10px_40px_rgba(212,175,55,.3)]
            "

          >

            ✦

            Open Location

          </motion.a>




        </motion.div>



      </div>


    </section>

  );

}