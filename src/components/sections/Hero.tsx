"use client"

import React, { useEffect, useState } from 'react';


export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black"
    style={{
      background:"radial-gradient(circle at center, rgba(225,225,225,0.5) 0%, rgba(0,0,0,0) 100%)"
    }}>
      <div 
        className="absolute inset-0 z-0 animate-slow-zoom"
        style={{ 
          transform: `translateY(${scrollY * 0.4}px)`,
          filter: 'grayscale(100%)'
        }}
      >
        <video
        className='absolute inset-0 h-full w-full object-cover opacity-80'>
          <source src='/videos/jordii4.mp4'/>
        </video>
       
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="font-headline text-5xl md:text-8xl mb-6 opacity-0 animate-fade-in-up [animation-delay:0.5s]">
          A presence that turns <br /> quiet moments into cinematic stories.
        </h1>
        <p className="font-body text-sm md:text-base tracking-[0.3em] uppercase text-white/50 opacity-0 animate-fade-in-up [animation-delay:1s]">
          Some stories are not written with words but with the way someone carries light, confidence, and grace.
        </p>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-0 animate-fade-in-up [animation-delay:1.5s]">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent">
          <div className="w-full h-4 bg-white animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
