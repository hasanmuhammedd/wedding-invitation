"use client";

import { motion } from "framer-motion";
import WeddingBackground from "./WeddingBackground";


export default function EventDetails() {


  const details = [

    {
      icon:"✦",
      title:"Date",
      value:"06 September 2026"
    },

    {
      icon:"◷",
      title:"Time",
      value:"7:00 PM"
    },

    {
      icon:"⌖",
      title:"Location",
      value:"Wedding Venue"
    }

  ];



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
        px-6
        py-32
        overflow-hidden
      "
    >


      <WeddingBackground />




      <div
        className="
          relative
          z-10
          max-w-6xl
          w-full
          text-center
        "
      >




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

            Together With Their Families

          </p>






          <h2
            className="
              text-5xl
              md:text-7xl
              font-serif
              text-[#d4af37]
              drop-shadow-[0_0_25px_rgba(212,175,55,.3)]
            "
          >

            Wedding Details

          </h2>







          <div

            className="
              flex
              items-center
              justify-center
              gap-5
              mt-10
              mb-20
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

              ✧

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









        <div

          className="
            grid
            md:grid-cols-3
            gap-10
          "

        >





          {details.map((item,index)=>(



            <motion.div


              key={item.title}



              initial={{

                opacity:0,
                y:50

              }}



              whileInView={{

                opacity:1,
                y:0

              }}



              viewport={{

                once:true

              }}



              transition={{

                duration:.8,
                delay:index*.2

              }}




              whileHover={{

                y:-10

              }}



              className="
                group
                relative
                p-10
                rounded-[35px]
                bg-white/5
                backdrop-blur-xl
                border
                border-[#d4af37]/30
                overflow-hidden
                shadow-[0_0_50px_rgba(212,175,55,.12)]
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
                  absolute
                  inset-0
                  bg-gradient-to-b
                  from-[#d4af37]/10
                  to-transparent
                  opacity-0
                  group-hover:opacity-100
                  transition
                "

              />







              <div

                className="
                  relative
                  w-20
                  h-20
                  mx-auto
                  mb-8
                  rounded-full
                  border
                  border-[#d4af37]
                  flex
                  items-center
                  justify-center
                  text-[#d4af37]
                  text-3xl
                  font-serif
                "

              >

                {item.icon}


              </div>







              <h3

                className="
                  relative
                  text-2xl
                  font-serif
                  text-[#d4af37]
                  mb-5
                "

              >

                {item.title}


              </h3>







              <p

                className="
                  relative
                  text-neutral-300
                  tracking-wide
                "

              >

                {item.value}


              </p>






            </motion.div>




          ))}



        </div>






      </div>



    </section>


  );

}