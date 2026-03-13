"use client"

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Layered3D() {
  const images = PlaceHolderImages.filter(img => img.id.startsWith('layered'));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / 50;
      const y = (e.clientY - innerHeight / 2) / 50;

      const layerElements = containerRef.current.querySelectorAll('.floating-layer');
      layerElements.forEach((el, i) => {
        const speed = (i + 1) * 0.5;
        (el as HTMLElement).style.transform = `translate3d(${x * speed}px, ${y * speed}px, 0) rotateY(${x * 0.1}deg) rotateX(${-y * 0.1}deg)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="gallery" className="relative py-32 md:py-64 bg-[#111111] overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-8 relative h-[600px] flex items-center justify-center">
        <div className="text-center z-20 pointer-events-none">
          <h2 className="font-headline text-5xl md:text-8xl mb-4 text-white/90">Dimensionality</h2>
          <p className="text-xs uppercase tracking-[0.5em] text-white/40">Layers of Presence</p>
        </div>

        {/* Floating Images */}
        <div className="absolute inset-0 pointer-events-none">
          {images.map((img, i) => (
            <div 
              key={img.id}
              className={`floating-layer absolute pointer-events-auto cursor-pointer transition-transform duration-500 ease-out`}
              style={{
                width: i === 0 ? '300px' : i === 1 ? '250px' : '200px',
                height: i === 0 ? '400px' : i === 1 ? '350px' : '300px',
                top: i === 0 ? '10%' : i === 1 ? '50%' : '20%',
                left: i === 0 ? '15%' : i === 1 ? '65%' : '75%',
                zIndex: i + 1,
              }}
            >
              <div className="relative w-full h-full group">
                <Image 
                  src={img.imageUrl} 
                  alt={img.description}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-[filter] duration-700 shadow-2xl"
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
