"use client";

import { motion } from "framer-motion";
import WeddingBackground from "./WeddingBackground";


export default function Footer() {


  return (

    <footer

      className="
        relative
        overflow-hidden
        bg-black
        text-white
        py-20
        px-6
      "

    >


      <WeddingBackground />



      <div

        className="
          relative
          z-10
          max-w-5xl
          mx-auto
          text-center
        "

      >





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

        >





          <div

            className="
              flex
              items-center
              justify-center
              gap-5
              mb-10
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








          <h2

            className="
              text-5xl
              md:text-6xl
              font-serif
              text-[#d4af37]
              drop-shadow-[0_0_25px_rgba(212,175,55,.35)]
            "

          >

            Hassan & Safa

          </h2>







          <p

            className="
              mt-6
              text-neutral-300
              font-serif
              text-lg
            "

          >

            Thank you for being part of our special day

          </p>








          <div

            className="
              mt-10
              flex
              items-center
              justify-center
              gap-4
              text-[#d4af37]
              font-serif
              text-xl
            "

          >

            <span>
              06 September 2026
            </span>


            <span>
              ✦
            </span>


            <span>
              7:30 PM
            </span>


          </div>









          <motion.div

            initial={{
              opacity:0
            }}

            whileInView={{
              opacity:1
            }}

            viewport={{
              once:true
            }}

            transition={{
              delay:.5
            }}

            className="
              mt-14
              pt-8
              border-t
              border-[#d4af37]/20
            "

          >



            <p

              className="
                text-sm
                tracking-[0.4em]
                uppercase
                text-neutral-500
              "

            >

              With Love ✦

            </p>



            <p

              className="
                mt-4
                text-xs
                text-neutral-600
              "

            >

              © 2026 Hassan & Safa Wedding

            </p>



          </motion.div>






        </motion.div>




      </div>




    </footer>

  );

}