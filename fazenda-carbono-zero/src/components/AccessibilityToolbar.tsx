import React, { useState, useEffect } from 'react';
import { Type, Moon, Sun, Monitor, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export function AccessibilityToolbar() {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xl'>('normal');
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    // Load preferences
    const savedFontSize = localStorage.getItem('a11y-font-size') as 'normal' | 'large' | 'xl';
    const savedContrast = localStorage.getItem('a11y-contrast') === 'true';
    
    if (savedFontSize) setFontSize(savedFontSize);
    if (savedContrast) setHighContrast(savedContrast);
  }, []);

  useEffect(() => {
    // Apply font size
    document.documentElement.classList.remove('text-size-normal', 'text-size-large', 'text-size-xl');
    document.documentElement.classList.add(`text-size-${fontSize}`);
    localStorage.setItem('a11y-font-size', fontSize);

    // Apply contrast
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    localStorage.setItem('a11y-contrast', highContrast.toString());
  }, [fontSize, highContrast]);

  const toggleFontSize = () => {
    setFontSize(curr => {
      if (curr === 'normal') return 'large';
      if (curr === 'large') return 'xl';
      return 'normal';
    });
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 bg-card p-2 rounded-2xl shadow-xl border border-border"
      aria-label="Ferramentas de Acessibilidade"
      role="toolbar"
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleFontSize}
            aria-label={`Tamanho da fonte: ${fontSize}. Clique para alterar.`}
            className="rounded-xl h-10 w-10 hover:bg-primary hover:text-primary-foreground"
          >
            <Type className="h-5 w-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Tamanho do Texto</p>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            variant={highContrast ? "default" : "ghost"}
            size="icon" 
            onClick={() => setHighContrast(!highContrast)}
            aria-label={highContrast ? "Desativar alto contraste" : "Ativar alto contraste"}
            className="rounded-xl h-10 w-10"
          >
            <Eye className="h-5 w-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Alto Contraste</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
