import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Info } from 'lucide-react';

const curiosities = [
  { id: 1, question: "O poder de 1 porco", answer: "Os dejetos diários de apenas um porco podem gerar biogás suficiente para abastecer um fogão por 1 hora e meia." },
  { id: 2, question: "Metano: Vilão ou Herói?", answer: "O metano liberado por animais é 21x mais poluente que o CO2. Capturá-lo no biodigestor evita o aquecimento global." },
  { id: 3, question: "Tratores a Gás", answer: "Tratores modernos no Paraná já são movidos 100% a biogás gerado na própria fazenda, zerando o custo com diesel." },
  { id: 4, question: "Economia Circular", answer: "Na fazenda carbono zero, o conceito de 'lixo' não existe. Todo resíduo é matéria-prima para o próximo ciclo produtivo." },
  { id: 5, question: "Eletricidade na Rede", answer: "Muitas fazendas geram tanta energia com biogás que vendem o excedente de volta para a companhia elétrica da cidade." },
  { id: 6, question: "Substituindo Químicos", answer: "O biofertilizante gerado pode reduzir em até 80% a necessidade de fertilizantes químicos importados." },
];

export function Curiosidades() {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section id="curiosidades" className="py-24 bg-card border-y border-border">
      <div className="container px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-6">
            <Lightbulb className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Você Sabia?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clique nas cartas para descobrir fatos impressionantes sobre a revolução da energia limpa no campo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {curiosities.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              className="relative cursor-pointer aspect-square perspective-1000"
              role="button"
              aria-expanded={activeId === item.id}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setActiveId(activeId === item.id ? null : item.id);
                }
              }}
            >
              <div 
                className={`w-full h-full transition-all duration-500 transform-style-3d ${activeId === item.id ? 'rotate-y-180' : ''}`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front */}
                <div className="absolute inset-0 bg-background rounded-2xl p-6 flex flex-col items-center justify-center text-center border-2 border-primary/20 shadow-sm hover:border-primary/50 transition-colors backface-hidden" style={{ backfaceVisibility: 'hidden' }}>
                  <Info className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-card-foreground">{item.question}</h3>
                  <p className="text-sm text-primary font-medium mt-4">Clique para revelar</p>
                </div>

                {/* Back */}
                <div className="absolute inset-0 bg-primary rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg backface-hidden rotate-y-180" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  <p className="text-lg text-primary-foreground font-medium leading-relaxed">{item.answer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
