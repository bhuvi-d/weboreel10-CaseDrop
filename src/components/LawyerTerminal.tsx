'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CASE_DROP_DATA, Question } from '@/data/case';
import { ChevronRight, Scale, Sparkles } from 'lucide-react';

interface LawyerTerminalProps {
  onScoreChange: (jury: number, judge: number) => void;
  onComplete: (history: {
    question: string;
    answer: string;
    outcomeType: string;
    feedback: string;
  }[]) => void;
  onSoundEffect: (effect: string) => void;
  onTextToRead?: (text: string) => void;
}

export const LawyerTerminal: React.FC<LawyerTerminalProps> = ({ 
  onScoreChange, 
  onComplete,
  onSoundEffect,
  onTextToRead
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [history, setHistory] = useState<{
    question: string;
    answer: string;
    outcomeType: string;
    feedback: string;
  }[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = CASE_DROP_DATA.questions[currentIdx];

  useEffect(() => {
    if (!isFinished && currentQuestion) {
      onTextToRead?.(`Strategic Question: ${currentQuestion.text}`);
    }
  }, [currentIdx, isFinished, currentQuestion, onTextToRead]);

  const handleAnswer = (option: Question['options'][0]) => {
    onSoundEffect('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'); 
    
    const newHistory = [...history, { 
      question: currentQuestion.text, 
      answer: option.text, 
      outcomeType: option.outcomeType,
      feedback: option.feedback
    }];
    setHistory(newHistory);

    const juryEffect = option.score;
    const judgeEffect = option.score > 0 ? option.score / 2 : option.score;
    onScoreChange(juryEffect, judgeEffect);

    if (currentIdx < CASE_DROP_DATA.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setIsFinished(true);
      setTimeout(() => onComplete(newHistory), 800);
    }
  };

  if (isFinished) return null;

  return (
    <div className="w-full max-w-5xl mx-auto py-64 px-6 min-h-screen flex flex-col justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.05, y: -30 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-16"
        >
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-legal-gold text-legal-navy rounded-full shadow-lg shadow-legal-gold/10">
              <Scale size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">{currentQuestion.phase}</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-legal-gold/40 to-transparent" />
            <span className="text-xs font-serif italic text-legal-gold/60">Stage {currentIdx + 1} of {CASE_DROP_DATA.questions.length}</span>
          </div>

          <div className="space-y-6">
            <h2 className="text-6xl md:text-8xl font-serif text-white leading-tight tracking-tight">
              {currentQuestion.text.split('?')[0]}
              <span className="text-legal-gold">?</span>
            </h2>
          </div>

          <div className="grid gap-6 mt-20">
            {currentQuestion.options.map((option, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.02, x: 15 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(option)}
                className="group relative flex items-center justify-between p-10 text-left dossier-paper border-l-[12px] border-l-legal-navy hover:border-l-legal-gold transition-all duration-500 shadow-xl overflow-hidden"
              >
                {/* Subtle Hover Reveal */}
                <div className="absolute inset-0 bg-legal-navy/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                
                <div className="relative flex items-center gap-10">
                  <div className="w-12 h-12 flex items-center justify-center border border-legal-charcoal/10 font-serif text-2xl text-legal-gold opacity-40 group-hover:opacity-100 transition-opacity">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <span className="text-2xl font-bold text-legal-charcoal group-hover:text-black transition-colors block leading-tight">{option.text}</span>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <Sparkles size={12} className="text-legal-gold" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-legal-gold">Select Defense Strategy</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="relative text-legal-gold opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
