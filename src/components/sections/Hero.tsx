"use client"

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-portrait');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      <div 
        className="absolute inset-0 z-0 animate-slow-zoom"
        style={{ 
          transform: `translateY(${scrollY * 0.4}px)`,
          filter: 'grayscale(100%)'
        }}
      >
        {heroImg && (
          <Image 
            src={heroImg.imageUrl} 
            alt={heroImg.description}
            fill
            priority
            className="object-cover opacity-60"
            data-ai-hint={heroImg.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="font-headline text-5xl md:text-8xl mb-6 opacity-0 animate-fade-in-up [animation-delay:0.5s]">
          Elegance in <br /> Every Frame
        </h1>
        <p className="font-body text-sm md:text-base tracking-[0.3em] uppercase text-white/50 opacity-0 animate-fade-in-up [animation-delay:1s]">
          Cinematic Portraiture & Visual Storytelling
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
