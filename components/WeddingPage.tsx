"use client";

import Hero from "./Hero";
import EventDetails from "./EventDetails";
import Location from "./Location";
import RSVP from "./RSVP";
import Countdown from "./Countdown";
import Footer from "./Footer";
import MusicButton from "./MusicButton";


export default function WeddingPage() {


  return (

    <main

      className="
      bg-black
      text-white
      overflow-hidden
      "

    >


      <MusicButton />


      <Hero />


      <Countdown />


      <EventDetails />


      <Location />


      <RSVP />


      <Footer />


    </main>

  );

}