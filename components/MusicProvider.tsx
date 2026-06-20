"use client";

import {
  createContext,
  useContext,
  useRef,
  ReactNode,
} from "react";


type MusicContextType = {
  playMusic: () => void;
  pauseMusic: () => void;
};


const MusicContext = createContext<MusicContextType | null>(null);



export default function MusicProvider({
  children,
}: {
  children: ReactNode;
}) {


  const audioRef = useRef<HTMLAudioElement | null>(null);



  const playMusic = async () => {

    try {

      if(audioRef.current){

        await audioRef.current.play();

      }

    } catch(error){

      console.log(
        "Music error:",
        error
      );

    }

  };



  const pauseMusic = () => {

    if(audioRef.current){

      audioRef.current.pause();

    }

  };




  return (

    <MusicContext.Provider
      value={{
        playMusic,
        pauseMusic
      }}
    >

      <audio
        ref={audioRef}
        src="/music/wedding.mp3"
        loop
        preload="auto"
      />


      {children}


    </MusicContext.Provider>

  );

}




export function useMusic(){

  const context = useContext(MusicContext);


  if(!context){

    throw new Error(
      "useMusic must be used inside MusicProvider"
    );

  }


  return context;

}