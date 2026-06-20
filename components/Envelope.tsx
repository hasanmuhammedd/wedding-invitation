"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useMusic } from "./MusicProvider";


export default function Envelope({
  onOpen,
}: {
  onOpen: () => void;
}) {


  const [open,setOpen] = useState(false);
  const [opening,setOpening] = useState(false);


  const { playMusic } = useMusic();




  const handleOpen = () => {


    if(opening) return;


    setOpening(true);

    setOpen(true);



    // PLAY MUSIC AFTER USER CLICK
    playMusic();




    setTimeout(()=>{

      onOpen();

    },2200);


  };





  return (

    <section

      onClick={!open ? handleOpen : undefined}

      className="
        min-h-screen
        bg-black
        flex
        items-center
        justify-center
        overflow-hidden
        cursor-pointer
      "

    >





      <motion.div


        initial={{
          opacity:0,
          scale:.85
        }}


        animate={{
          opacity:1,
          scale:1
        }}


        transition={{
          duration:1
        }}


        className="relative"


      >





        <div

          className="
            relative
            w-[380px]
            h-[250px]
            rounded-xl
            overflow-hidden
            bg-gradient-to-br
            from-[#d4af37]
            via-[#b8860b]
            to-[#6b4f0a]
            shadow-[0_40px_100px_rgba(212,175,55,.25)]
          "

        >





          {/* LETTER */}

          <motion.div


            animate={

              open

              ?

              {
                y:-230,
                opacity:1
              }

              :

              {
                y:120,
                opacity:0
              }

            }



            transition={

              open

              ?

              {
                delay:.9,
                duration:1.2,
                ease:"easeOut"
              }

              :

              {
                duration:.5
              }

            }



            className="
              absolute
              bottom-0
              left-1/2
              -translate-x-1/2
              w-[280px]
              h-[190px]
              bg-[#fffdf7]
              rounded-t-lg
              shadow-2xl
              z-20
              flex
              items-center
              justify-center
            "


          >



            <div className="text-center">


              <p
                className="
                  text-[10px]
                  tracking-[.5em]
                  text-neutral-500
                "
              >
                WEDDING INVITATION
              </p>



              <h1
                className="
                  mt-5
                  text-4xl
                  font-serif
                  text-black
                "
              >
                Hassan
              </h1>




              <p
                className="
                  text-3xl
                  text-[#d4af37]
                  font-serif
                "
              >
                &
              </p>




              <h1
                className="
                  text-4xl
                  font-serif
                  text-black
                "
              >
                Safa
              </h1>




              <p
                className="
                  mt-4
                  text-xs
                  text-neutral-500
                "
              >
                06 September 2026
              </p>


            </div>


          </motion.div>








          {/* BACK */}

          <div
            className="
              absolute
              inset-0
              bg-[#8b6508]
            "
          />









          {/* LEFT */}

          <div

            className="
              absolute
              left-0
              bottom-0
              w-1/2
              h-full
              bg-[#c19a27]
              z-30
            "


            style={{

              clipPath:
              "polygon(0 0,100% 50%,0 100%)"

            }}

          />









          {/* RIGHT */}

          <div

            className="
              absolute
              right-0
              bottom-0
              w-1/2
              h-full
              bg-[#a67c16]
              z-30
            "


            style={{

              clipPath:
              "polygon(100% 0,0 50%,100% 100%)"

            }}

          />









          {/* FRONT */}

          <div

            className="
              absolute
              bottom-0
              w-full
              h-[55%]
              bg-[#d4af37]
              z-40
            "


            style={{

              clipPath:
              "polygon(0 100%,50% 40%,100% 100%)"

            }}

          />











          {/* TOP FLAP */}

          <motion.div


            animate={

              open

              ?

              {
                rotateX:-180
              }

              :

              {
                rotateX:0
              }

            }



            transition={{

              duration:1,
              ease:"easeInOut"

            }}



            style={{

              transformOrigin:"top",
              transformStyle:"preserve-3d"

            }}



            className="
              absolute
              top-0
              left-0
              w-full
              h-[60%]
              z-50
            "


          >



            <div

              className="
                w-full
                h-full
                bg-gradient-to-b
                from-[#f0d878]
                to-[#b8860b]
              "


              style={{

                clipPath:
                "polygon(0 0,100% 0,50% 100%)"

              }}


            />


          </motion.div>




        </div>








        {!open && (


          <motion.p


            animate={{

              opacity:[
                .4,
                1,
                .4
              ]

            }}



            transition={{

              duration:2,
              repeat:Infinity

            }}



            className="
              mt-10
              text-center
              text-[#d4af37]
              tracking-[.5em]
              text-sm
            "


          >

            OPEN INVITATION


          </motion.p>


        )}



      </motion.div>



    </section>

  );

}