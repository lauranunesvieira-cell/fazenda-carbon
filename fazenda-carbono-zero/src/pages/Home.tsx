import React from 'react';
import { AccessibilityToolbar } from '@/components/AccessibilityToolbar';
import { Navbar } from '@/components/Navbar';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

import imgGallery4 from '@/assets/images/gallery-4.png';

import { Biodigestor } from '@/components/sections/Biodigestor';
import { Galeria } from '@/components/sections/Galeria';
import { Curiosidades } from '@/components/sections/Curiosidades';
import { Quiz } from '@/components/sections/Quiz';
import { Biofertilizante } from '@/components/sections/Biofertilizante';
import { Video } from '@/components/sections/Video';
import { Historia } from '@/components/sections/Historia';
import { Footer } from '@/components/Footer';

function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="container relative z-10 px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
            <Leaf className="w-4 h-4" />
            <span>Projeto Escolar - Paraná</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight">
            A Revolução da <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Energia Limpa
            </span> no Campo
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-[600px] leading-relaxed">
            Descubra como fazendas no Paraná estão zerando suas emissões de carbono transformando resíduos em biogás, eletricidade e biofertilizante. O equilíbrio perfeito entre produção e meio ambiente.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="rounded-full text-base px-8 h-14" asChild>
              <a href="#biodigestor" aria-label="Iniciar jornada sobre o biodigestor">
                Como Funciona <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-base px-8 h-14 bg-background" asChild>
              <a href="#quiz" aria-label="Testar conhecimentos no Quiz">
                Testar Conhecimento
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-square lg:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border border-border"
        >
          <img 
            src={imgGallery4} 
            alt="Visão aérea de uma fazenda sustentável no Paraná" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="font-medium text-lg">Agro Forte, Futuro Sustentável</p>
            <p className="text-white/80 text-sm">A inovação que vem da terra.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary/20 selection:text-primary font-sans">
      <AccessibilityToolbar />
      <Navbar />
      <main>
        <Hero />
        <Biodigestor />
        <Galeria />
        <Curiosidades />
        <Biofertilizante />
        <Video />
        <Historia />
        <Quiz />
      </main>
      <Footer />
    </div>
  );
}
