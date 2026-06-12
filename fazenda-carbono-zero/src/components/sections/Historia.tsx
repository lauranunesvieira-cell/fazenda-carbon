import React from 'react';
import { motion } from 'framer-motion';

const panels = [
  {
    id: 1,
    character: "Seu João",
    text: "No passado, a fazenda gerava toneladas de dejetos todos os dias. Era um problema ambiental grave e um custo gigante para tratar.",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-200"
  },
  {
    id: 2,
    character: "Mariana (Eng. Agrônoma)",
    text: "Até que instalamos o biodigestor! Uma câmara fechada onde bactérias fazem a digestão de tudo sem oxigênio.",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-200"
  },
  {
    id: 3,
    character: "Seu João",
    text: "E adivinha? Aquele problema virou biogás! Agora nossa energia não vem da rua, vem do nosso próprio quintal.",
    bgColor: "bg-secondary/10",
    borderColor: "border-secondary/30"
  },
  {
    id: 4,
    character: "Mariana",
    text: "E o líquido que sobra no tanque? Virou o melhor fertilizante que a nossa lavoura já viu. A terra agradece!",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30"
  }
];

export function Historia() {
  return (
    <section id="historia" className="py-24 bg-background border-t border-border overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 font-serif italic text-primary">A História de Mudança</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {panels.map((panel, idx) => (
            <motion.div
              key={panel.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50, rotate: idx % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 100 }}
              className={`relative p-8 rounded-3xl border-4 ${panel.borderColor} ${panel.bgColor} shadow-lg`}
            >
              <div className="absolute -top-4 left-6 bg-background px-4 py-1 border-2 border-inherit rounded-full font-bold text-sm uppercase tracking-wide">
                {panel.character}
              </div>
              
              <div className="mt-4 relative">
                {/* Speech Bubble Tail */}
                <div className="absolute -bottom-10 left-10 w-8 h-8 bg-inherit border-l-4 border-b-4 border-inherit transform -skew-x-12 hidden"></div>
                
                <p className="text-xl md:text-2xl font-medium leading-relaxed text-foreground font-serif">
                  "{panel.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
