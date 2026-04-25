'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, Users, TrendingUp } from 'lucide-react';

interface MetricsProps {
  juryConfidence: number;
  judgeApproval: number;
}

export const Metrics: React.FC<MetricsProps> = ({ juryConfidence, judgeApproval }) => {
  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[90] flex items-center p-1 rounded-full bg-legal-navy/80 backdrop-blur-2xl border border-white/5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-10 px-8 py-3">
        {/* Jury Metric */}
        <div className="flex items-center gap-4">
          <div className="p-2 bg-legal-gold/10 rounded-full border border-legal-gold/20">
            <Users size={14} className="text-legal-gold" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30">Jury Sentiment</span>
              {juryConfidence > 50 && <TrendingUp size={10} className="text-green-500 animate-pulse" />}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-20 md:w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-legal-gold shadow-[0_0_15px_rgba(197,160,89,0.5)]"
                  animate={{ width: `${juryConfidence}%` }}
                  transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                />
              </div>
              <span className="text-xs font-serif font-black text-legal-gold min-w-[3ch]">{Math.round(juryConfidence)}%</span>
            </div>
          </div>
        </div>

        <div className="w-px h-8 bg-white/5" />

        {/* Judge Metric */}
        <div className="flex items-center gap-4">
          <div className="p-2 bg-blue-400/10 rounded-full border border-blue-400/20">
            <Scale size={14} className="text-blue-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30">Judicial Logic</span>
            <div className="flex items-center gap-3">
              <div className="w-20 md:w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.5)]"
                  animate={{ width: `${judgeApproval}%` }}
                  transition={{ type: 'spring', stiffness: 50, damping: 20 }}
                />
              </div>
              <span className="text-xs font-serif font-black text-blue-400 min-w-[3ch]">{Math.round(judgeApproval)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
