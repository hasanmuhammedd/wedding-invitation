"use client";

import { useState } from "react";

import Envelope from "@/components/Envelope";
import WeddingPage from "@/components/WeddingPage";
import MusicProvider from "@/components/MusicProvider";


export default function Home() {


  const [opened, setOpened] = useState(false);



  const handleOpen = () => {

    setOpened(true);

  };



  return (

    <MusicProvider>


      <main

        className="
        min-h-screen
        bg-black
        overflow-hidden
        "

      >


        {

          opened

          ?

          (

            <WeddingPage />

          )

          :

          (

            <Envelope

              onOpen={handleOpen}

            />

          )

        }


      </main>


    </MusicProvider>

  );

}