"use client";

import { motion } from "framer-motion";
import WeddingBackground from "./WeddingBackground";


export default function RSVP() {


  return (

    <section

      className="
        relative
        min-h-screen
        bg-black
        text-white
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
          max-w-xl
          mx-auto
        "

      >







        {/* TITLE */}


        <motion.div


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
            text-center
            mb-14
          "


        >





          <p

            className="
              uppercase
              tracking-[.7em]
              text-xs
              text-[#d4af37]
              mb-6
            "

          >

            We Would Love To See You

          </p>







          <h2

            className="
              text-5xl
              md:text-7xl
              font-serif
              text-[#d4af37]
              drop-shadow-[0_0_30px_rgba(212,175,55,.4)]
            "

          >

            RSVP

          </h2>







          <div

            className="
              flex
              items-center
              justify-center
              gap-5
              mt-10
            "

          >

            <span className="
              w-24
              h-px
              bg-[#d4af37]/50
            "/>


            <span className="
              text-[#d4af37]
              text-xl
            ">

              ✦

            </span>


            <span className="
              w-24
              h-px
              bg-[#d4af37]/50
            "/>


          </div>




        </motion.div>









        {/* FORM */}


        <motion.form


          action="https://formsubmit.co/hassaneltaher@icloud.com"


          method="POST"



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

            duration:.8

          }}




          className="

            relative

            bg-white/5

            backdrop-blur-xl

            border

            border-[#d4af37]/30

            rounded-[40px]

            p-8

            md:p-10

            space-y-6

            overflow-hidden

            shadow-[0_0_70px_rgba(212,175,55,.15)]

          "



        >







          {/* SHINE EFFECT */}


          <motion.div


            animate={{

              x:[
                "-100%",
                "100%"
              ]

            }}



            transition={{

              duration:6,
              repeat:Infinity,
              ease:"linear"

            }}



            className="

              absolute

              inset-0

              bg-gradient-to-r

              from-transparent

              via-[#d4af37]/10

              to-transparent

              pointer-events-none

            "


          />







          <div

            className="
              absolute
              inset-3
              rounded-[32px]
              border
              border-[#d4af37]/10
              pointer-events-none
            "

          />







          <input

            type="hidden"

            name="_captcha"

            value="false"

          />



          <input

            type="hidden"

            name="_subject"

            value="Wedding RSVP - Hassan & Safa"

          />



          <input

            type="hidden"

            name="_template"

            value="table"

          />









          <input

            required

            name="name"

            type="text"

            placeholder="Full Name"


            className="input-style"

          />








          <input

            required

            name="guests"

            type="number"

            min="1"

            placeholder="Number of Guests"


            className="input-style"

          />









          <select

            required

            name="attendance"


            className="input-style bg-black"


          >


            <option value="">

              Will you attend?

            </option>



            <option value="Yes">

              Yes, I will attend

            </option>



            <option value="No">

              Sorry, I can't come

            </option>



          </select>









          <textarea


            name="message"


            placeholder="Message (optional)"


            className="

              input-style

              h-32

              resize-none

            "


          />










          <motion.button


            type="submit"



            whileHover={{

              scale:1.05

            }}



            whileTap={{

              scale:.95

            }}



            className="

              relative

              w-full

              py-5

              rounded-2xl

              bg-gradient-to-r

              from-[#8b6508]

              via-[#d4af37]

              to-[#f0d878]

              text-black

              font-semibold

              shadow-[0_15px_50px_rgba(212,175,55,.35)]

            "



          >

            Confirm Attendance ✦


          </motion.button>






        </motion.form>






      </div>




    </section>

  );

}