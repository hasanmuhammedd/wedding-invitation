"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useMusic } from "./MusicProvider";


export default function Envelope({
  onOpen,
}: {
  onOpen: () => void;
}) {


  const [clicked, setClicked] = useState(false);
  const [stars, setStars] = useState<any[]>([]);

  const { playMusic } = useMusic();



  useEffect(() => {

    setStars(

      Array.from({ length: 180 }).map(() => ({

        size: Math.random() * 4 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 2 + Math.random() * 5

      }))

    );

  }, []);





  const handleClick = () => {

    if (clicked) return;


    setClicked(true);

    playMusic();



    setTimeout(() => {

      onOpen();

    }, 2000);


  };





  return (

    <section

      className="
      relative
      min-h-screen
      overflow-hidden
      flex
      items-center
      justify-center
      bg-black
      "

    >



      {/* Background */}

      <div

        className="
        absolute
        inset-0
        bg-gradient-to-b
        from-[#000005]
        via-[#05051a]
        to-black
        "

      />






      {/* Moon */}

      <motion.div

        className="
        absolute
        top-[8%]
        left-1/2
        -translate-x-1/2
        w-[520px]
        h-[520px]
        rounded-full
        bg-gradient-to-br
        from-[#fff8d8]
        via-[#e6d39a]
        to-[#8c7540]
        shadow-[0_0_120px_rgba(255,220,120,0.7)]
        "

        animate={{

          scale:[1,1.03,1]

        }}

        transition={{

          duration:8,
          repeat:Infinity

        }}

      >

        <div
          className="
          absolute
          w-20
          h-20
          rounded-full
          bg-black/10
          top-24
          left-32
          "
        />

        <div
          className="
          absolute
          w-12
          h-12
          rounded-full
          bg-black/10
          top-60
          right-40
          "
        />

      </motion.div>








      {/* Stars */}

      <div className="absolute inset-0">


        {

          stars.map((star,i)=>(


            <motion.span

              key={i}

              className="
              absolute
              rounded-full
              bg-white
              "

              style={{

                width:star.size,
                height:star.size,
                left:`${star.left}%`,
                top:`${star.top}%`

              }}


              animate={{

                opacity:[
                  .1,
                  1,
                  .1
                ],

                scale:[
                  1,
                  1.8,
                  1
                ]

              }}


              transition={{

                duration:star.duration,
                repeat:Infinity,
                delay:star.delay

              }}

            />

          ))

        }


      </div>









      {/* Bird */}

      <motion.div


        onClick={handleClick}


        animate={

          clicked

          ?

          {

            scale:3,
            x:450,
            y:-700,
            rotate:-45,
            opacity:0

          }

          :

          {

            y:[
              0,
              -25,
              0
            ],

            rotate:[
              0,
              5,
              -5,
              0
            ]

          }

        }



        transition={

          clicked

          ?

          {

            duration:2,
            ease:"easeInOut"

          }

          :

          {

            duration:4,
            repeat:Infinity,
            ease:"easeInOut"

          }

        }



        className="
        relative
        z-10
        cursor-pointer
        "

      >




        {/* Glow */}

        <div

          className="
          absolute
          inset-[-60px]
          bg-yellow-400/30
          blur-3xl
          rounded-full
          "

        />





        {/* Bird */}

        <div

          className="
          text-[140px]
          drop-shadow-[0_0_50px_rgba(255,220,100,.8)]
          "

        >

          🕊️

        </div>







        {/* Message */}

        <div

          className="
          absolute
          left-28
          top-12
          w-[180px]
          h-[120px]
          rounded-xl
          bg-gradient-to-br
          from-white
          to-[#dfc98c]
          border
          border-yellow-400
          shadow-2xl
          flex
          items-center
          justify-center
          "

        >


          <div

            className="
            text-black
            text-center
            font-serif
            text-sm
            "

          >

            💌

            <br/>

            <span className="tracking-[0.3em]">

              HASSAN

            </span>


            <br/>

            &

            <br/>


            <span className="tracking-[0.3em]">

              SAFA

            </span>


          </div>


        </div>



      </motion.div>








      {!clicked && (

        <motion.div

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
          absolute
          bottom-28
          text-yellow-400
          text-xs
          tracking-[0.7em]
          font-serif
          "

        >

          TOUCH THE BIRD

        </motion.div>

      )}



    </section>

  );

}