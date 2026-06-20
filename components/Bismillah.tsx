"use client";

import { motion } from "framer-motion";


function Bismillah() {

  return (

    <motion.div

      initial={{
        opacity:0,
        y:-20
      }}

      animate={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:1
      }}

      className="
        relative
        w-full
        text-center
        pt-12
        pb-8
        overflow-hidden
      "

    >


      <div
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[350px]
          h-[120px]
          bg-[#d4af37]/20
          blur-[80px]
          rounded-full
        "
      />


      <h1
        dir="rtl"
        className="
          relative
          font-serif
          text-3xl
          sm:text-4xl
          md:text-5xl
          text-[#d4af37]
          leading-loose
          drop-shadow-[0_5px_20px_rgba(212,175,55,.35)]
        "
      >
        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </h1>



      <div
        className="
          mt-6
          flex
          items-center
          justify-center
          gap-5
        "
      >

        <div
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


        <div
          className="
            w-24
            h-px
            bg-[#d4af37]/50
          "
        />

      </div>


    </motion.div>

  );
}


export default Bismillah;