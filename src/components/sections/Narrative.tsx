"use client"
 
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const steps = [
  { id: 'step-1', title: 'The Beauty of Jodii', desc: 'There is a quiet elegance in the way Jodii moves through the world. Not loud, not forced-just natural confidence, warmth,and a presence that leaves an impression long after the moment passes.', imageId: 'narrative-1' },
  { id: 'step-2', title: 'More Than a Moment', desc: 'Some people are simply unforgettable. Not because they try to be, but because their spirit speaks before their words ever do.', imageId: 'narrative-2' },
  { id: 'step-3', title: 'Every Story has a Muse', desc: 'Behine every beautiful story is someone who inspires it. Jodii is not just the subject of these moments - she is the reason they exist.', imageId: 'narrative-3' },
];

export function Narrative() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setActiveStep(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    const stepElements = containerRef.current?.querySelectorAll('.narrative-step');
    stepElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="narrative" className="relative bg-[#0A0A0A]" ref={containerRef}>
      <div className="flex flex-col md:flex-row min-h-screen">
       
        <div className="md:w-1/2 md:h-screen md:sticky md:top-0 overflow-hidden bg-black flex items-center justify-center p-8 md:p-16 rounded-3xl">
          <div className="relative w-full h-full max-w-md aspect-[3/4] overflow-hidden group rounded-3xl">
            {steps.map((step, idx) => {
              const img = PlaceHolderImages.find(p => p.id === step.imageId);
              return (
                <div 
                  key={step.id}
                  className={`absolute rounded-3xl inset-0 transition-opacity duration-1000 ease-in-out ${activeStep === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-110 '}`}
                >
                  {img && (
                    <Image 
                      src={img.imageUrl} 
                      alt={step.title}
                      fill
                      className="object-cover grayscale hover:grayscale-0 transition-[filter,transform] duration-700"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                </div>
              );
            })}
            <div className="absolute inset-0 border border-white/10 pointer-events-none" />
          </div>
        </div>

        {/* Scrollable Text */}
        <div className="md:w-1/2">
          {steps.map((step, idx) => (
            <div 
              key={step.id} 
              data-index={idx}
              className="narrative-step h-screen flex flex-col justify-center px-8 md:px-24"
            >
              <span className="text-[10px] text-white/40 uppercase tracking-[0.4em] mb-4">Chapter 0{idx + 1}</span>
              <h2 className="font-headline text-4xl md:text-6xl mb-6 text-white">{step.title}</h2>
              <p className="font-body text-lg md:text-xl text-white/60 leading-relaxed max-w-md">
                {step.desc}
              </p>
              <div className="mt-12 w-8 h-[1px] bg-white/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
