import React from 'react';
import { Instagram, Twitter, Mail, ArrowUpRight } from 'lucide-react';

export function Contact() {
  return (
    <footer id="contact" className="bg-[#0A0A0A] py-24 md:py-48 px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-24">
        <div className="md:w-1/2">
          <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-8 block">Inquiry</span>
          <h2 className="font-headline text-5xl md:text-7xl text-white mb-12">Let's create <br /> the vision.</h2>
          <div className="flex flex-col gap-6">
            <a href="mailto:hello@narrativelens.studio" className="flex items-center gap-4 text-white/80 hover:text-white group transition-colors">
              <span className="font-body text-xl">hello@narrativelens.studio</span>
              <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>
        </div>

        <div className="md:w-1/3 flex flex-col justify-between">
          <div className="space-y-12">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-6 block">Connect</span>
              <div className="flex flex-col gap-4 font-body text-sm uppercase tracking-widest text-white/60">
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <Instagram size={14} /> Instagram
                </a>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <Twitter size={14} /> Twitter
                </a>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  Behance
                </a>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-6 block">Office</span>
              <p className="text-white/60 font-body text-sm leading-relaxed uppercase tracking-widest">
                High Street 42A <br /> London, SW1A 1AA <br /> United Kingdom
              </p>
            </div>
          </div>

          <div className="pt-24 flex items-center justify-between text-[10px] uppercase tracking-widest text-white/20">
            <span>© 2024 Narrative Lens Studio</span>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
