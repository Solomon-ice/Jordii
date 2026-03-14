import React from 'react';
import { Menu } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 gap-4 -translate-x-1/2  rounded-3xl bg-black/50 backdrop-blur-md z-50 flex items-center justify-between px-8 py-6 md:px-19 border border-white/20">
      <div className="item-center text-bold flex items-center text-white font-headline text-xl tracking-widest uppercase cursor-pointer hover:opacity-70 transition-opacity">
      ItzKarJodii
      </div>
      <div className="hidden md:flex items-center gap-12 text-xs uppercase tracking-[0.2em] font-medium text-white/60">
        <a href="#hero" className="hover:text-white transition-colors">Vision</a>
        <a href="#narrative" className="hover:text-white transition-colors">Narratives</a>
        <a href="#gallery" className="hover:text-white transition-colors">Portfolios</a>
        <a href="#contact" className="hover:text-white transition-colors border border-white/20 px-4 py-2 hover:bg-white hover:text-black">Contact</a>
      </div>
      <button className="md:hidden text-white">
        <Menu size={24} />
      </button>
    </nav>
  );
}
