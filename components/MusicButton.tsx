"use client";

import { useRef, useState } from "react";


export default function MusicButton() {

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playing, setPlaying] = useState(false);


  const toggleMusic = () => {

    if (!audioRef.current) return;


    if (playing) {

      audioRef.current.pause();
      setPlaying(false);

    } else {

      audioRef.current.play();
      setPlaying(true);

    }

  };


  return (
    <>
      <audio
        ref={audioRef}
        src="/music/wedding.mp3"
        loop
      />


      <button
        onClick={toggleMusic}
        className="
          fixed
          bottom-6
          left-6
          z-50
          w-16
          h-16
          rounded-full
          bg-yellow-600
          text-black
          text-2xl
          shadow-2xl
          hover:scale-110
          transition
        "
      >

        {playing ? "⏸️" : "🎵"}

      </button>

    </>
  );
}