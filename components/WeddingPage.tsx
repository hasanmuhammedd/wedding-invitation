"use client";

import { useState } from "react";

import Envelope from "./Envelope";
import Hero from "./Hero";
import EventDetails from "./EventDetails";
import Location from "./Location";
import RSVP from "./RSVP";
import Countdown from "./Countdown";
import Footer from "./Footer";
import MusicButton from "./MusicButton";


export default function WeddingPage() {


  const [opened, setOpened] = useState(false);


  return (

    <main
      className="
        bg-black
        text-white
        overflow-hidden
      "
    >


      {!opened && (
        <Envelope
          onOpen={() => setOpened(true)}
        />
      )}



      {opened && (

        <>

          <MusicButton />


          <Hero />


          <Countdown />


          <EventDetails />


          <Location />


          <RSVP />


          <Footer />

        </>

      )}



    </main>

  );

}