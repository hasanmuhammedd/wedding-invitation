"use client";

import { motion } from "framer-motion";


export default function Footer() {

  return (

    <footer
      className="
        relative
        bg-black
        text-white
        py-20
        px-6
        overflow-hidden
        border-t
        border-yellow-500/20
      "
    >



      <div
        className="
          absolute
          left-1/2
          top-0
          -translate-x-1/2
          w-[500px]
          h-[200px]
          bg-yellow-500/10
          blur-[100px]
        "
      />





      <motion.div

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
          relative
          max-w-4xl
          mx-auto
          text-center
        "

      >




        <div
          className="
            flex
            justify-center
            items-center
            gap-4
            mb-8
          "
        >

          <span
            className="
              w-20
              h-px
              bg-yellow-700
            "
          />


          <span
            className="
              text-yellow-400
              text-xl
            "
          >
            ✧
          </span>


          <span
            className="
              w-20
              h-px
              bg-yellow-700
            "
          />


        </div>






        <h2
          className="
            text-4xl
            md:text-5xl
            font-serif
            text-yellow-400
            tracking-wide
          "
        >
          Hassan & Safa
        </h2>





        <p
          className="
            mt-6
            text-neutral-400
            text-lg
            font-serif
          "
        >
          We can't wait to celebrate this special day with you
        </p>






        <div
          className="
            mt-10
            mx-auto
            w-24
            h-24
            rounded-full
            border
            border-yellow-500/30
            flex
            items-center
            justify-center
            text-yellow-400
            text-3xl
            shadow-[0_0_40px_rgba(234,179,8,.15)]
          "
        >

          ♡

        </div>






        <p
          className="
            mt-10
            text-xs
            uppercase
            tracking-[0.4em]
            text-neutral-500
          "
        >
          © 2026 Wedding Invitation
        </p>



      </motion.div>



    </footer>

  );

}