import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

import img1 from '@/assets/images/gallery-1.png';
import img2 from '@/assets/images/gallery-2.png';
import img3 from '@/assets/images/gallery-3.png';
import img4 from '@/assets/images/gallery-4.png';
import img5 from '@/assets/images/gallery-5.png';
import img6 from '@/assets/images/gallery-6.png';

const images = [
  { src: img1, alt: 'Tanque do biodigestor na fazenda', caption: 'Biodigestor em Operação' },
  { src: img2, alt: 'Painéis solares no campo', caption: 'Integração com Energia Solar' },
  { src: img3, alt: 'Trator moderno movido a biogás', caption: 'Maquinário Movido a Biogás' },
  { src: img4, alt: 'Visão aérea da fazenda sustentável', caption: 'Visão Aérea da Propriedade' },
  { src: img5, alt: 'Aplicação de biofertilizante nas plantas', caption: 'Biofertilizante no Solo' },
  { src: img6, alt: 'Turbinas eólicas no interior', caption: 'Energia Eólica Complementar' },
];

export function Galeria() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="container px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">A Fazenda do Futuro em Foco</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Uma visão real de como as propriedades rurais do Paraná estão implementando tecnologias verdes.
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {images.map((img, idx) => (
                <div key={idx} className="flex-[0_0_100%] md:flex-[0_0_80%] min-w-0 pl-4 md:pl-6 relative">
                  <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-border">
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-white text-xl md:text-2xl font-bold">{img.caption}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={scrollPrev} aria-label="Imagem anterior" className="rounded-full w-12 h-12">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollNext} aria-label="Próxima imagem" className="rounded-full w-12 h-12">
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
