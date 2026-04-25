'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ArrowRight } from 'lucide-react';

export const FastActionBtn: React.FC = () => {
  const scrollToQuestions = () => {
    const element = document.getElementById('trial-trigger');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.button
      onClick={scrollToQuestions}
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      whileHover={{ scale: 1.05, x: -10 }}
      whileTap={{ scale: 0.95 }}
      className="fixed right-8 top-1/2 -translate-y-1/2 z-[100] flex flex-col items-center gap-4 group"
    >
      <div className="relative">
        {/* Glowing background effect */}
        <div className="absolute inset-0 bg-legal-gold/20 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative p-6 bg-legal-navy/80 backdrop-blur-xl border border-legal-gold/40 rounded-full shadow-2xl group-hover:border-legal-gold transition-colors duration-500">
          <Scale size={28} className="text-legal-gold group-hover:scale-110 transition-transform duration-500" />
        </div>
      </div>

      <div className="flex flex-col items-end gap-1 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-legal-gold whitespace-nowrap">
          Answer questions to
        </span>
        <span className="text-xs font-serif italic text-white whitespace-nowrap flex items-center gap-2">
          Free your client <ArrowRight size={12} className="text-legal-gold" />
        </span>
      </div>
    </motion.button>
  );
};
