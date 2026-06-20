"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useMusic } from "./MusicProvider";


export default function Envelope({
  onOpen,
}: {
  onOpen: () => void;
}) {


  const [clicked,setClicked] = useState(false);
  const [stars,setStars] = useState<any[]>([]);

  const { playMusic } = useMusic();



  useEffect(()=>{

    setStars(
      Array.from({length:180}).map(()=>({

        size:Math.random()*4+1,

        left:Math.random()*100,

        top:Math.random()*100,

        delay:Math.random()*5,

        duration:2+Math.random()*5,

        opacity:Math.random()

      }))
    );

  },[]);





  const handleClick = ()=>{

    if(clicked) return;

    setClicked(true);

    playMusic();


    setTimeout(()=>{

      onOpen();

    },2500);


  };





return (

<section

onClick={handleClick}

className="
min-h-screen
relative
overflow-hidden
cursor-pointer
flex
items-center
justify-center
bg-black
"


>


{/* Space background */}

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



{/* Galaxy nebula */}

<motion.div

className="
absolute
w-[900px]
h-[900px]
rounded-full
bg-purple-900/20
blur-[180px]
"

animate={{

scale:[1,1.2,1],

opacity:[0.3,0.7,0.3]

}}

transition={{

duration:12,

repeat:Infinity

}}

/>





{/* Huge moon */}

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


{/* Moon craters */}

<div className="
absolute
w-20
h-20
rounded-full
bg-black/10
top-24
left-32
"/>


<div className="
absolute
w-12
h-12
rounded-full
bg-black/10
top-60
right-40
"/>


<div className="
absolute
w-24
h-24
rounded-full
bg-black/10
bottom-28
left-60
"/>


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
0.1,
1,
0.1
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










{/* Content */}

<motion.div

initial={{

opacity:0,

y:80

}}

animate={{

opacity:1,

y:0

}}

transition={{

duration:1.5

}}

className="
relative
z-10
flex
flex-col
items-center
"

>





{/* Bird */}

<motion.div


animate={

clicked

?

{

scale:2.5,

x:300,

y:-650,

rotate:-35,

opacity:0

}


:

{

y:[0,-25,0],

rotate:[0,5,-5,0]

}

}



transition={


clicked

?

{

duration:2.5,

ease:"easeInOut"

}

:

{

duration:4,

repeat:Infinity

}

}


className="
relative
pointer-events-none
"


>


<div

className="
absolute
inset-[-50px]
bg-yellow-400/30
blur-3xl
rounded-full
"

/>



<div

className="
text-[140px]
drop-shadow-[0_0_50px_rgba(255,220,100,.8)]
"

>

🕊️

</div>






{/* Letter */}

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






{

!clicked &&

<motion.div

animate={{

opacity:[0.4,1,0.4]

}}

transition={{

duration:2,

repeat:Infinity

}}

className="
mt-20
text-yellow-400
tracking-[0.7em]
text-xs
font-serif
"

>

TOUCH THE BIRD

</motion.div>

}



</motion.div>






</section>

);

}