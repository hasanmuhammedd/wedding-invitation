"use client";

import { useState } from "react";
import Envelope from "@/components/Envelope";
import WeddingPage from "@/components/WeddingPage";


export default function Home() {


  const [opened, setOpened] = useState(false);



  return (

    <main
      className="
        bg-black
        min-h-screen
      "
    >

      {!opened ? (

        <Envelope
          onOpen={() => setOpened(true)}
        />

      ) : (

        <WeddingPage />

      )}


    </main>

  );

}