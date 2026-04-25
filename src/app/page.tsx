'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { CaseDossier } from '@/components/CaseDossier';
import { LawyerTerminal } from '@/components/LawyerTerminal';
import { VerdictReveal } from '@/components/VerdictReveal';
import { Metrics } from '@/components/Metrics';
import { AudioEngine } from '@/components/AudioEngine';
import { FastActionBtn } from '@/components/FastActionBtn';
import { Scale, ShieldAlert } from 'lucide-react';

export default function Home() {
  const [juryConfidence, setJuryConfidence] = useState(50);
  const [judgeApproval, setJudgeApproval] = useState(50);
  const [history, setHistory] = useState<{
    question: string;
    answer: string;
    outcomeType: string;
    feedback: string;
  }[]>([]);
  const [phase, setPhase] = useState<'briefing' | 'trial' | 'verdict'>('briefing');
  const [soundEffect, setSoundEffect] = useState<string | undefined>(undefined);
  const [textToRead, setTextToRead] = useState<string | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleScoreChange = (jury: number, judge: number) => {
    setJuryConfidence(prev => Math.min(100, Math.max(0, prev + jury)));
    setJudgeApproval(prev => Math.min(100, Math.max(0, prev + judge)));
  };

  const handleComplete = (finalHistory: {
    question: string;
    answer: string;
    outcomeType: string;
    feedback: string;
  }[]) => {
    setHistory(finalHistory);
    setPhase('verdict');
    setSoundEffect('https://assets.mixkit.co/active_storage/sfx/2012/2012-preview.mp3'); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setJuryConfidence(50);
    setJudgeApproval(50);
    setHistory([]);
    setPhase('briefing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTextToRead = (text: string) => {
    setTextToRead(undefined);
    setTimeout(() => setTextToRead(text), 50);
  };

  useEffect(() => {
    const handleScroll = () => {
      // Transition to trial phase when scrolling deep into exhibits (approx 3500px)
      if (phase === 'briefing' && window.scrollY > 4000) {
        setPhase('trial');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [phase]);

  if (!isClient) return null;

  return (
    <main className="relative min-h-[600vh] bg-legal-navy overflow-x-hidden selection:bg-legal-gold selection:text-white">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[#000b1d]" />
        <div className="absolute inset-0 opacity-[0.05] grain-overlay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl opacity-[0.03]">
          <Scale size="100%" strokeWidth={0.5} className="text-legal-gold" />
        </div>
        
        {/* Cinematic Light Pulses */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-legal-gold/5 blur-[150px] -translate-y-1/2 translate-x-1/3 blur-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/5 blur-[120px] translate-y-1/3 -translate-x-1/4 blur-pulse" />
      </div>

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-legal-gold/20 via-legal-gold to-legal-gold/20 z-[100] origin-left"
        style={{ scaleX }}
      />

      <Suspense fallback={null}>
        <AudioEngine playEffect={soundEffect} readText={textToRead} />
      </Suspense>

      <FastActionBtn />
      
      <AnimatePresence>
        {(phase === 'briefing' || phase === 'trial') && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "circOut" }}
          >
            <Metrics juryConfidence={juryConfidence} judgeApproval={judgeApproval} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {phase !== 'verdict' ? (
            <motion.div
              key="main-flow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1 }}
            >
              <CaseDossier onTextToRead={handleTextToRead} />
              
              {/* Contextual Phase Transition */}
              <div className="h-[40vh] flex flex-col items-center justify-center gap-8 px-6 text-center">
                <div className="w-px h-24 bg-gradient-to-b from-legal-gold/40 to-transparent" />
                <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-legal-gold/60 block">Entering Courtroom</span>
                  <h3 className="text-4xl md:text-5xl font-serif text-white/40">The Strategic Trial Phase</h3>
                </div>
                <div className="w-px h-24 bg-gradient-to-t from-legal-gold/40 to-transparent" />
              </div>

              <div id="trial-trigger" className="h-64" />
              
              <LawyerTerminal 
                onScoreChange={handleScoreChange} 
                onComplete={handleComplete}
                onTextToRead={handleTextToRead}
                onSoundEffect={(eff) => {
                  setSoundEffect(undefined);
                  setTimeout(() => setSoundEffect(eff), 10);
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="verdict-flow"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <VerdictReveal 
                juryConfidence={juryConfidence} 
                judgeApproval={judgeApproval} 
                history={history}
                onReplay={handleReplay}
                onTextToRead={handleTextToRead}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="relative py-32 text-center border-t border-white/5 bg-black/20">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <div className="flex justify-center gap-4 opacity-20">
            <ShieldAlert size={20} />
            <Scale size={20} />
          </div>
          <p className="text-[10px] font-black text-legal-gold/40 uppercase tracking-[0.6em]">
            CaseDrop | Strategic Litigation Engine v2.0
          </p>
          <p className="text-[9px] text-white/20 leading-loose uppercase tracking-[0.2em] max-w-xl mx-auto">
            All cases are fictional simulations for entertainment purposes. No actual legal advice is provided. 
            Voss & Partners is a fictional entity.
          </p>
        </div>
      </footer>
    </main>
  );
}
