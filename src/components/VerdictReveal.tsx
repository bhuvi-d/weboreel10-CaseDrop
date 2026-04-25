'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CASE_DROP_DATA } from '@/data/case';
import { Trophy, XCircle, AlertTriangle, RefreshCw, Share2, Scale, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface VerdictRevealProps {
  juryConfidence: number;
  judgeApproval: number;
  history: {
    question: string;
    answer: string;
    outcomeType: string;
    feedback: string;
  }[];
  onReplay: () => void;
  onTextToRead?: (text: string) => void;
}

export const VerdictReveal: React.FC<VerdictRevealProps> = ({ 
  juryConfidence, 
  judgeApproval, 
  history,
  onReplay,
  onTextToRead
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const totalScore = (juryConfidence + judgeApproval) / 2;
  
  let outcome = {
    title: "CASE LOST",
    subtitle: "The evidence was overwhelming. Your defense failed to plant reasonable doubt.",
    color: "text-red-600",
    icon: <XCircle size={80} className="text-red-600" />,
    style: "The Risk-Taker",
    vibe: "A grave day for the defense. Your strategy lacked procedural integrity.",
    bg: "bg-red-500/5"
  };

  if (totalScore > 80) {
    outcome = {
      title: "CHARGES DROPPED",
      subtitle: "Absolute victory. You dismantled the prosecution's case brick by brick.",
      color: "text-legal-gold",
      icon: <Trophy size={80} className="text-legal-gold" />,
      style: "The Precision Strategist",
      vibe: "Masterclass in litigation. You played the jury like a symphony.",
      bg: "bg-legal-gold/5"
    };
  } else if (totalScore > 50) {
    outcome = {
      title: "PARTIAL WIN",
      subtitle: "The client avoided jail time but faced significant fines. A pragmatic result.",
      color: "text-blue-400",
      icon: <AlertTriangle size={80} className="text-blue-400" />,
      style: "The Pragmatist",
      vibe: "A calculated compromise. You saved the client from the worst-case scenario.",
      bg: "bg-blue-400/5"
    };
  }

  useEffect(() => {
    onTextToRead?.(`The final verdict is in. ${outcome.title}. ${outcome.subtitle}`);
    if (totalScore > 80) {
      const duration = 5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: NodeJS.Timeout = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }
    
    setTimeout(() => setShowDetails(true), 1500);
  }, [totalScore, outcome.title, outcome.subtitle, onTextToRead]);

  return (
    <div className={`w-full max-w-7xl mx-auto py-40 px-6 min-h-screen flex flex-col items-center justify-center transition-colors duration-1000 ${outcome.bg}`}>
      <motion.div 
        initial={{ y: 50, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center space-y-12 mb-32"
      >
        <motion.div 
          className="flex justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          {outcome.icon}
        </motion.div>
        
        <div className="space-y-4">
          <motion.h1 
            initial={{ letterSpacing: "0.2em" }}
            animate={{ letterSpacing: "-0.02em" }}
            transition={{ duration: 1.5 }}
            className={`text-8xl md:text-[12rem] font-serif font-black tracking-tighter ${outcome.color} leading-none`}
          >
            {outcome.title}
          </motion.h1>
          <p className="text-2xl md:text-3xl text-white/50 max-w-4xl mx-auto leading-relaxed font-light mt-8">
            {outcome.subtitle}
          </p>
        </div>
      </motion.div>

      <AnimatePresence>
        {showDetails && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full space-y-12"
          >
            <div className="grid md:grid-cols-2 gap-8 w-full">
              {/* Defense Summary */}
              <motion.div 
                className="p-12 dossier-paper relative overflow-hidden border-l-[16px] border-l-legal-navy shadow-2xl"
                whileHover={{ scale: 1.01 }}
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                  <Scale size={240} />
                </div>
                <div className="flex items-center gap-3 mb-10">
                  <ShieldCheck className="text-legal-gold" />
                  <h3 className="text-xs uppercase tracking-[0.4em] text-legal-gold font-black">Final Disposition</h3>
                </div>
                <div className="space-y-6">
                  <div className="text-6xl font-serif text-legal-charcoal leading-none">{outcome.style}</div>
                  <p className="text-legal-charcoal/70 leading-relaxed text-xl font-medium">
                    {outcome.vibe} 
                    Your handling of the {CASE_DROP_DATA.client.name} case has been logged into the firm&apos;s central archives.
                  </p>
                </div>
                
                <div className="mt-12 flex gap-4">
                  {history.slice(0, 3).map((h, i) => (
                    <div key={i} className="px-3 py-1 bg-legal-navy/5 border border-legal-navy/10 rounded-full text-[10px] font-black uppercase text-legal-navy/40">
                      {h.outcomeType}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Data Visualization */}
              <motion.div 
                className="p-12 glass-card rounded-xl border border-white/5 flex flex-col justify-center"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center gap-4 mb-12 border-b border-white/5 pb-6">
                  <Zap size={20} className="text-legal-gold" />
                  <h3 className="text-xs uppercase tracking-[0.4em] text-white/40 font-black">Performance Analytics</h3>
                </div>
                
                <div className="space-y-12">
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <span className="text-xs font-black text-white/30 uppercase tracking-[0.2em]">Jury Resonance</span>
                      <span className="text-5xl font-serif text-legal-gold">{Math.round(juryConfidence)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-legal-gold shadow-[0_0_20px_rgba(197,160,89,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${juryConfidence}%` }}
                        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <span className="text-xs font-black text-white/30 uppercase tracking-[0.2em]">Judicial Standing</span>
                      <span className="text-5xl font-serif text-blue-400">{Math.round(judgeApproval)}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-blue-400 shadow-[0_0_20px_rgba(96,165,250,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${judgeApproval}%` }}
                        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col md:flex-row gap-6 justify-center mt-20"
            >
              <button 
                onClick={onReplay}
                className="group relative flex items-center justify-center gap-4 px-12 py-6 bg-white text-legal-navy font-black uppercase tracking-widest text-xs hover:bg-legal-gold hover:text-white transition-all duration-500 shadow-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-legal-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500" />
                <RefreshCw size={18} className="relative group-hover:rotate-180 transition-transform duration-700" />
                <span className="relative">Re-Open Case File</span>
              </button>
              
              <button className="flex items-center justify-center gap-4 px-12 py-6 border border-white/10 text-white/50 font-black uppercase tracking-widest text-xs hover:border-white/40 hover:text-white transition-all duration-500">
                <Share2 size={18} />
                Archive Verdict
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
