'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, Mic2, Activity } from 'lucide-react';

interface AudioEngineProps {
  playEffect?: string;
  readText?: string;
}

export const AudioEngine: React.FC<AudioEngineProps> = ({ playEffect, readText }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isReading, setIsReading] = useState(false);
  const ambientRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    // Cinematic legal thriller ambience
    const ambient = new Audio('https://assets.mixkit.co/music/preview/mixkit-tense-detective-investigation-960.mp3');
    ambient.loop = true;
    ambient.volume = 0.15;
    ambientRef.current = ambient;
    
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
    }

    return () => {
      ambient.pause();
      if (synthRef.current) synthRef.current.cancel();
    };
  }, []);

  useEffect(() => {
    if (ambientRef.current) {
      if (isMuted) {
        ambientRef.current.pause();
      } else {
        ambientRef.current.play().catch(() => {});
      }
    }
  }, [isMuted]);

  const speak = useCallback((text: string) => {
    if (!synthRef.current || isMuted) return;
    synthRef.current.cancel();
    
    // Split text into chunks for better flow
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = synthRef.current.getVoices();
    
    // Prefer professional/natural sounding voices
    const firmVoice = voices.find(v => 
      v.name.includes('Google US English') || 
      v.name.includes('Premium') || 
      v.name.includes('Samantha') || 
      v.lang === 'en-GB'
    );
    
    if (firmVoice) utterance.voice = firmVoice;
    utterance.rate = 0.85; 
    utterance.pitch = 0.9;
    
    utterance.onstart = () => setIsReading(true);
    utterance.onend = () => setIsReading(false);
    
    synthRef.current.speak(utterance);
  }, [isMuted]);

  useEffect(() => {
    if (readText && !isMuted) {
      // Small delay for better UX
      const timer = setTimeout(() => speak(readText), 400);
      return () => clearTimeout(timer);
    }
  }, [readText, isMuted, speak]);

  useEffect(() => {
    if (playEffect && !isMuted) {
      const effect = new Audio(playEffect);
      effect.volume = 0.5;
      effect.play().catch(() => {});
    }
  }, [playEffect, isMuted]);

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex items-center gap-4">
      <AnimatePresence>
        {isReading && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            className="flex items-center gap-3 px-4 py-2 bg-legal-gold/20 backdrop-blur-md border border-legal-gold/40 rounded-lg"
          >
            <Activity size={14} className="text-legal-gold animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-legal-gold">Analyzing File</span>
          </motion.div>
        )}
      </AnimatePresence>
      
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="group relative p-4 rounded-xl bg-legal-navy/80 backdrop-blur-xl border border-legal-gold/30 hover:border-legal-gold transition-all duration-500 shadow-2xl"
      >
        <div className="absolute inset-0 bg-legal-gold/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity" />
        {isMuted ? <VolumeX size={20} className="text-legal-gold/50" /> : <Volume2 size={20} className="text-legal-gold" />}
      </button>
    </div>
  );
};

import { AnimatePresence, motion } from 'framer-motion';
