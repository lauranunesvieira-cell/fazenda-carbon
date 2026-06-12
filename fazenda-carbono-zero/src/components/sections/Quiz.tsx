import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Award, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const questions = [
  {
    id: 1,
    question: "O que é um biodigestor?",
    options: [
      "Uma máquina que tritura folhas para adubo seco.",
      "Um tanque fechado onde bactérias decompõem matéria orgânica gerando biogás.",
      "Um trator especializado em colheita sustentável.",
      "Um reservatório de água da chuva."
    ],
    answer: 1
  },
  {
    id: 2,
    question: "Qual o principal gás presente no biogás?",
    options: ["Oxigênio", "Gás Carbônico", "Metano", "Hidrogênio"],
    answer: 2
  },
  {
    id: 3,
    question: "Além do biogás, qual o outro produto gerado no biodigestor?",
    options: ["Plástico biodegradável", "Biofertilizante rico em nutrientes", "Água potável", "Carvão vegetal"],
    answer: 1
  },
  {
    id: 4,
    question: "O que é Economia Circular na fazenda?",
    options: [
      "Plantar as culturas em formato de círculos.",
      "Comprar e vender produtos apenas na mesma cidade.",
      "Reaproveitar os resíduos como recursos, sem gerar lixo.",
      "Usar moedas digitais para negociações agrícolas."
    ],
    answer: 2
  },
  {
    id: 5,
    question: "Como o uso do biogás ajuda a combater o aquecimento global?",
    options: [
      "Congelando os resíduos orgânicos.",
      "Impedindo que o metano, um gás de forte efeito estufa, vá direto para a atmosfera.",
      "Soprando ar frio sobre as plantações.",
      "Substituindo o sol na secagem de grãos."
    ],
    answer: 1
  }
];

export function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOpt(optIdx);
    setIsAnswered(true);

    if (optIdx === questions[currentQ].answer) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(c => c + 1);
        setSelectedOpt(null);
        setIsAnswered(false);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelectedOpt(null);
    setIsAnswered(false);
  };

  return (
    <section id="quiz" className="py-24 bg-background">
      <div className="container px-4 md:px-6 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Teste seus Conhecimentos</h2>
          <p className="text-muted-foreground">Mostre que você está por dentro da sustentabilidade no campo.</p>
        </div>

        <Card className="p-8 md:p-12 bg-card border-primary/20 shadow-xl overflow-hidden relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex flex-col h-full"
              >
                <div className="mb-8">
                  <span className="text-sm font-bold text-primary tracking-wider uppercase">
                    Pergunta {currentQ + 1} de {questions.length}
                  </span>
                  <h3 className="text-2xl font-semibold mt-2 text-foreground">
                    {questions[currentQ].question}
                  </h3>
                </div>

                <div className="flex flex-col gap-3">
                  {questions[currentQ].options.map((opt, idx) => {
                    let btnClass = "border-border hover:border-primary/50 hover:bg-primary/5 text-left h-auto py-4 px-6 rounded-xl";
                    
                    if (isAnswered) {
                      if (idx === questions[currentQ].answer) {
                        btnClass = "border-green-500 bg-green-500/10 text-green-700 h-auto py-4 px-6 rounded-xl";
                      } else if (idx === selectedOpt) {
                        btnClass = "border-red-500 bg-red-500/10 text-red-700 h-auto py-4 px-6 rounded-xl";
                      } else {
                        btnClass = "opacity-50 border-border h-auto py-4 px-6 rounded-xl";
                      }
                    }

                    return (
                      <Button
                        key={idx}
                        variant="outline"
                        className={btnClass}
                        onClick={() => handleAnswer(idx)}
                        disabled={isAnswered}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="whitespace-normal">{opt}</span>
                          {isAnswered && idx === questions[currentQ].answer && (
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                          )}
                          {isAnswered && idx === selectedOpt && idx !== questions[currentQ].answer && (
                            <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                          )}
                        </div>
                      </Button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-12"
              >
                <Award className="w-24 h-24 text-secondary mb-6" />
                <h3 className="text-4xl font-bold text-foreground mb-4">
                  {score === questions.length ? "Perfeito!" : "Muito bem!"}
                </h3>
                <p className="text-xl text-muted-foreground mb-8">
                  Você acertou <strong className="text-primary">{score}</strong> de {questions.length} perguntas.
                  <br />
                  {score >= 4 ? "Você é um especialista em energia limpa!" : "Continue aprendendo sobre sustentabilidade."}
                </p>
                <Button size="lg" onClick={resetQuiz} className="rounded-full px-8">
                  <RotateCcw className="w-5 h-5 mr-2" /> Tentar Novamente
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </section>
  );
}
