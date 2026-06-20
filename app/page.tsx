"use client";

import { useState } from "react";

import Envelope from "@/components/Envelope";
import WeddingPage from "@/components/WeddingPage";
import MusicProvider from "@/components/MusicProvider";


export default function Home() {


  const [opened,setOpened] = useState(false);



  return (

    <MusicProvider>


      <main
        className="
          bg-black
          min-h-screen
        "
      >


        {!opened ? (

          <Envelope

            onOpen={()=>setOpened(true)}

          />


        ) : (


          <WeddingPage />


        )}



      </main>


    </MusicProvider>

  );


}