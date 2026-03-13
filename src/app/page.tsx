import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Narrative } from '@/components/sections/Narrative';
import { Layered3D } from '@/components/sections/Layered3D';
import { AIAssistant } from '@/components/sections/AIAssistant';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      
      {/* Cinematic Hero */}
      <Hero />

      {/* Narrative Scrolling Experience */}
      <Narrative />

      {/* 3D Layered Portfolio Showcase */}
      <Layered3D />

      {/* Generative AI Context Module */}
      <AIAssistant />

      {/* Editorial Contact & Social Section */}
      <Contact />
      
      {/* Scroll to Top helper or extra spacing could go here */}
      <div className="h-2 bg-white" />
    </main>
  );
}
