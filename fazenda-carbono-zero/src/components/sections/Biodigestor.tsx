import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Recycle, Zap, Droplets, Flame } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Coleta de Resíduos',
    desc: 'Dejetos de animais e restos de culturas são coletados em toda a fazenda.',
    icon: Recycle,
    color: 'bg-amber-500/10 text-amber-600 border-amber-200'
  },
  {
    id: 2,
    title: 'Biodigestão',
    desc: 'No biodigestor, bactérias anaeróbicas decompõem a matéria orgânica em um ambiente sem oxigênio.',
    icon: Flame,
    color: 'bg-red-500/10 text-red-600 border-red-200'
  },
  {
    id: 3,
    title: 'Geração de Biogás',
    desc: 'O processo libera biogás, rico em metano, que é capturado para gerar energia térmica e elétrica.',
    icon: Zap,
    color: 'bg-secondary/10 text-secondary border-secondary/30'
  },
  {
    id: 4,
    title: 'Biofertilizante',
    desc: 'O resíduo final vira um potente adubo natural, voltando para o solo e completando o ciclo.',
    icon: Droplets,
    color: 'bg-primary/10 text-primary border-primary/30'
  }
];

export function Biodigestor() {
  return (
    <section id="biodigestor" className="py-24 bg-card relative overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">O Coração da Fazenda</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">Como Funciona o Biodigestor?</h3>
          <p className="text-lg text-muted-foreground">
            O biodigestor é o estômago da fazenda sustentável. Ele transforma o que antes era poluição em riqueza, num ciclo perfeito e contínuo inspirado na própria natureza.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-border -translate-y-1/2 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative bg-background p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 border-2 ${step.color}`}>
                  <step.icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold mb-2 text-card-foreground">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
                
                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:hidden">
                    <ArrowRight className="w-6 h-6 text-muted-foreground rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
