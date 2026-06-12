import React, { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'inicio', label: 'Início' },
  { id: 'biodigestor', label: 'Biodigestor' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'curiosidades', label: 'Curiosidades' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'biofertilizante', label: 'Biofertilizante' },
  { id: 'video', label: 'Vídeo' },
  { id: 'historia', label: 'História' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length > 0) {
          // Get the most visible section
          const mostVisible = visibleSections.reduce((prev, current) => {
            return prev.intersectionRatio > current.intersectionRatio ? prev : current;
          });
          setActiveSection(mostVisible.target.id);
        }
      },
      { threshold: 0.5 }
    );

    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'bg-background/90 backdrop-blur-md shadow-sm border-b border-border py-3' : 'bg-transparent py-5'
      }`}
      aria-label="Navegação Principal"
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a 
          href="#inicio" 
          className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight"
          aria-label="Ir para o início"
        >
          <Leaf className="h-6 w-6 text-secondary" />
          <span>Carbono<span className="text-secondary">Zero</span></span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-label={`Ir para a seção ${section.label}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors relative ${
                activeSection === section.id 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
              }`}
            >
              {activeSection === section.id && (
                <motion.div
                  layoutId="navbar-active"
                  className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              {section.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
