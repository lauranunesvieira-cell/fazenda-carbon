import React from 'react';
import { Leaf } from 'lucide-react';

export function Footer() {
  return (
    <footer id="footer" className="bg-foreground text-background py-12 border-t-4 border-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center md:items-start text-center md:text-left">
          
          <div className="space-y-4">
            <a href="#inicio" className="flex items-center justify-center md:justify-start gap-2 font-bold text-2xl tracking-tight text-white">
              <Leaf className="h-6 w-6 text-secondary" />
              <span>Carbono<span className="text-secondary">Zero</span></span>
            </a>
            <p className="text-white/60 text-sm">
              Um projeto educacional promovendo a conscientização sobre energia limpa e sustentabilidade no agronegócio paranaense.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Navegação</h4>
            <nav className="flex flex-col gap-2">
              <a href="#biodigestor" className="text-white/70 hover:text-secondary transition-colors text-sm">Como Funciona</a>
              <a href="#galeria" className="text-white/70 hover:text-secondary transition-colors text-sm">Galeria de Imagens</a>
              <a href="#quiz" className="text-white/70 hover:text-secondary transition-colors text-sm">Teste seus Conhecimentos</a>
              <a href="#historia" className="text-white/70 hover:text-secondary transition-colors text-sm">Nossa História</a>
            </nav>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Projeto</h4>
            <p className="text-white/70 text-sm">
              Tema: <span className="text-white">"Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente"</span>
            </p>
            <p className="text-white/70 text-sm mt-4">
              Desenvolvido para o concurso estudantil 2025.
            </p>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-white/50 text-sm">
          <p>© {new Date().getFullYear()} Fazenda Carbono Zero. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
