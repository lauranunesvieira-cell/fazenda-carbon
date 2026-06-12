import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import videoThumb from '@/assets/images/video-thumb.png';

export function Video() {
  return (
    <section id="video" className="py-24 bg-card">
      <div className="container px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Veja o Biogás em Ação</h2>
          <p className="text-lg text-muted-foreground">
            Acompanhe o funcionamento real de um biodigestor e veja tratores operando exclusivamente com o gás gerado na fazenda.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl group border border-border"
        >
          <div className="aspect-video relative bg-muted cursor-pointer">
            <img src={videoThumb} alt="Video thumbnail" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
              <div className="w-20 h-20 bg-secondary text-white rounded-full flex items-center justify-center pl-2 transform group-hover:scale-110 transition-transform shadow-lg">
                <Play className="w-8 h-8" />
              </div>
            </div>
            {/* Note: In a real app, clicking this would swap the image for an iframe:
               <iframe width="100%" height="100%" src="https://www.youtube.com/embed/..." /> 
            */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
