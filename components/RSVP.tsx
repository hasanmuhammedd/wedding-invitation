"use client";

import { motion } from "framer-motion";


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


      {/* GOLD GLOW */}

      <motion.div

        animate={{
          scale:[1,1.25,1],
          opacity:[0.15,0.35,0.15]
        }}

        transition={{
          duration:10,
          repeat:Infinity
        }}

        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[800px]
          h-[800px]
          rounded-full
          bg-[#d4af37]/20
          blur-[220px]
        "

      />



      {/* GOLD PARTICLES */}

      {
        Array.from({length:25}).map((_,i)=>(

          <motion.span

            key={i}

            animate={{
              y:[0,-50,0],
              opacity:[0,1,0]
            }}

            transition={{
              duration:4+(i%3),
              repeat:Infinity,
              delay:i*.2
            }}

            className="
              absolute
              w-1
              h-1
              rounded-full
              bg-[#d4af37]
              shadow-[0_0_15px_#d4af37]
            "

            style={{
              left:`${(i*37)%100}%`,
              top:`${(i*23)%100}%`
            }}

          />

        ))
      }





      {/* FRAME */}

      <div
        className="
          absolute
          inset-8
          rounded-[50px]
          border
          border-[#d4af37]/20
        "
      />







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
              tracking-[0.6em]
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
            "
          >

            RSVP

          </h2>





          <div
            className="
              flex
              justify-center
              items-center
              gap-5
              mt-10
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
            shadow-[0_0_70px_rgba(212,175,55,.15)]
          "


        >







          {/* FORMSUBMIT SETTINGS */}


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



          {/* VERCEL REDIRECT */}

          <input
            type="hidden"
            name="_next"
            value={`${process.env.NEXT_PUBLIC_SITE_URL}/thank-you`}
          />









          <input

            required

            name="name"

            placeholder="Full Name"

            className="
              w-full
              bg-black/40
              border
              border-[#d4af37]/20
              rounded-2xl
              px-6
              py-4
              outline-none
              focus:border-[#d4af37]
            "

          />









          <input

            required

            name="guests"

            type="number"

            min="1"

            placeholder="Number of Guests"

            className="
              w-full
              bg-black/40
              border
              border-[#d4af37]/20
              rounded-2xl
              px-6
              py-4
              outline-none
              focus:border-[#d4af37]
            "

          />









          <select

            required

            name="attendance"

            className="
              w-full
              bg-black
              border
              border-[#d4af37]/20
              rounded-2xl
              px-6
              py-4
              outline-none
              focus:border-[#d4af37]
            "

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
              w-full
              h-32
              bg-black/40
              border
              border-[#d4af37]/20
              rounded-2xl
              px-6
              py-4
              outline-none
              resize-none
              focus:border-[#d4af37]
            "

          />









          <motion.button

            type="submit"


            whileHover={{
              scale:1.04
            }}


            whileTap={{
              scale:.96
            }}



            className="
              w-full
              py-5
              rounded-2xl
              bg-gradient-to-r
              from-[#8b6508]
              via-[#d4af37]
              to-[#f0d878]
              text-black
              font-bold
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