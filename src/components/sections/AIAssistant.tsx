"use client"

import React, { useState } from 'react';
import { generateVisualNarrativeText } from '@/ai/flows/generate-visual-narrative-text-flow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2, Image as ImageIcon } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AIAssistant() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ description: string, snippets: string[] } | null>(null);
  const [keywords, setKeywords] = useState('');

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      // We'll use the hero portrait as a seed for demonstration
      const seedImg = PlaceHolderImages[0].imageUrl;
      const res = await generateVisualNarrativeText({
        imageDataUri: seedImg, // Ideally a data URI, but for demo purposes the flow handles URLs or we provide one
        themeOrKeywords: keywords
      });
      setResult({
        description: res.description,
        snippets: res.narrativeSnippets
      });
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4 block">Creative Suite</span>
          <h2 className="font-headline text-4xl mb-4">Narrative Composer</h2>
          <p className="text-white/60 font-body max-w-xl mx-auto">
            Our AI-powered assistant helps you articulate the soul of your visual work, generating cinematic descriptions that resonate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <Card className="bg-white/5 border-white/10 rounded-none overflow-hidden">
            <CardHeader className="border-b border-white/5">
              <CardTitle className="text-sm font-body uppercase tracking-widest text-white/80 flex items-center gap-2">
                <Sparkles size={14} className="text-white" />
                Input Context
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">Seed Visual</label>
                  <div className="aspect-video relative bg-white/5 flex items-center justify-center group overflow-hidden">
                    <ImageIcon size={24} className="text-white/20" />
                    <img 
                      src={PlaceHolderImages[0].imageUrl} 
                      className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale" 
                      alt="Seed"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">Tone Keywords</label>
                  <Input 
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="E.g. Melancholic, Urban, Nocturnal"
                    className="bg-white/5 border-white/10 rounded-none focus:ring-0 focus:border-white/40 text-sm h-12"
                  />
                </div>
                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading}
                  className="w-full bg-white text-black hover:bg-white/90 rounded-none h-12 font-body uppercase tracking-widest text-[10px]"
                >
                  {isLoading ? <Loader2 className="animate-spin mr-2" size={16} /> : null}
                  Generate Narrative
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {result ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <label className="text-[10px] uppercase tracking-widest text-white/40 mb-4 block">Output Narrative</label>
                <p className="font-headline text-2xl leading-relaxed text-white/90 mb-8 italic">
                  "{result.description}"
                </p>
                <div className="space-y-4">
                  {result.snippets.map((snippet, i) => (
                    <div key={i} className="pl-4 border-l border-white/20 py-1">
                      <p className="text-sm text-white/60 leading-relaxed font-body">
                        {snippet}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-center items-center text-center p-12 border border-dashed border-white/10">
                <p className="text-white/20 text-xs uppercase tracking-widest leading-loose">
                  Waiting for creative seed... <br />Narratives appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
