import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { motion } from 'framer-motion';
import { Sprout, Droplet, ShieldCheck, RefreshCw } from 'lucide-react';

const benefits = [
  {
    id: "item-1",
    title: "Melhora a Estrutura do Solo",
    content: "Diferente dos fertilizantes químicos sintéticos, o biofertilizante adiciona matéria orgânica viva ao solo, melhorando sua porosidade, retenção de água e vida microbiana.",
    icon: Sprout
  },
  {
    id: "item-2",
    title: "Reduz o Uso de Água",
    content: "Com a estrutura do solo aprimorada, a terra funciona como uma esponja natural, mantendo a umidade por mais tempo e exigindo menos irrigação em períodos de seca.",
    icon: Droplet
  },
  {
    id: "item-3",
    title: "Aumenta a Resiliência das Lavouras",
    content: "Plantas nutridas com compostos orgânicos completos desenvolvem raízes mais profundas e defesas naturais mais fortes contra pragas e doenças.",
    icon: ShieldCheck
  },
  {
    id: "item-4",
    title: "Economia Circular Fechada",
    content: "Os nutrientes que saíram da terra na forma de milho ou soja (consumidos pelos animais) voltam para a mesma terra na forma de biofertilizante.",
    icon: RefreshCw
  }
];

export function Biofertilizante() {
  return (
    <section id="biofertilizante" className="py-24 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">A Mágica do Biofertilizante</h2>
            <p className="text-xl text-primary-foreground/80 mb-8">
              A energia é apenas parte da história. O resíduo que sai do biodigestor é o "ouro negro" da agricultura sustentável.
            </p>
            
            <Accordion type="single" collapsible className="w-full">
              {benefits.map((benefit) => (
                <AccordionItem key={benefit.id} value={benefit.id} className="border-primary-foreground/20">
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline hover:text-secondary data-[state=open]:text-secondary">
                    <div className="flex items-center gap-3">
                      <benefit.icon className="w-6 h-6" />
                      {benefit.title}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-primary-foreground/70 leading-relaxed">
                    {benefit.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card text-card-foreground p-8 rounded-3xl shadow-2xl relative"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary rounded-full flex items-center justify-center rotate-12 shadow-lg">
              <span className="font-bold text-white text-center leading-tight">100%<br/>Natural</span>
            </div>
            
            <h3 className="text-2xl font-bold mb-6">Composição Nutricional</h3>
            <ul className="space-y-4">
              <li className="flex items-center justify-between border-b pb-4">
                <span className="font-medium text-muted-foreground">Nitrogênio (N)</span>
                <span className="font-bold text-primary">Alto</span>
              </li>
              <li className="flex items-center justify-between border-b pb-4">
                <span className="font-medium text-muted-foreground">Fósforo (P)</span>
                <span className="font-bold text-primary">Moderado</span>
              </li>
              <li className="flex items-center justify-between border-b pb-4">
                <span className="font-medium text-muted-foreground">Potássio (K)</span>
                <span className="font-bold text-primary">Alto</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-medium text-muted-foreground">Micro-organismos</span>
                <span className="font-bold text-secondary">Milhões ativos</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
