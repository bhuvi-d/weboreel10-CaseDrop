'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CASE_DROP_DATA } from '@/data/case';
import { FileText, User, ShieldCheck, AlertCircle, TrendingUp, TrendingDown, Eye } from 'lucide-react';

export const CaseDossier: React.FC<{ onTextToRead?: (text: string) => void }> = ({ onTextToRead }) => {
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div className="relative w-full max-w-6xl mx-auto px-6 space-y-64 pb-32">
      {/* Cinematic Hero */}
      <motion.div 
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="min-h-screen flex flex-col items-center justify-center text-center sticky top-0 z-0"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-legal-gold/40" />
            <span className="text-[10px] font-black uppercase tracking-[1em] text-legal-gold">Top Secret // Classified</span>
            <div className="h-px w-12 bg-legal-gold/40" />
          </div>
          <h1 className="text-9xl md:text-[14rem] font-serif tracking-tighter text-legal-gold leading-none">
            CASE<br/><span className="text-white">DROP</span>
          </h1>
          <p className="text-xl md:text-2xl text-legal-parchment/40 font-light tracking-[0.3em] uppercase mt-20">
            Voss & Partners Legal Strategy Suite
          </p>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-8 flex flex-col items-center gap-4 opacity-30"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-[9px] uppercase tracking-[0.5em] font-bold">Initiate Briefing</span>
          <div className="w-px h-12 bg-gradient-to-b from-legal-gold to-transparent" />
        </motion.div>
      </motion.div>

      {/* Main Dossier Content */}
      <div className="relative z-10 space-y-64">
        {/* Client Intake */}
        <section className="flex flex-col items-center">
          <motion.div 
            className="dossier-paper p-12 max-w-3xl w-full relative paper-edge"
            initial={{ rotate: -1, y: 50, opacity: 0 }}
            whileInView={{ rotate: -0.5, y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            onClick={() => onTextToRead?.(`Lead Defense Counsel: You are representing Rylan Voss. The charges are severe, including securities fraud and tampering.`)}
          >
            <div className="absolute top-10 right-10 stamp-effect">PRIORITY A1</div>
            
            <div className="flex items-center gap-6 mb-12 pb-6 border-b border-legal-charcoal/10">
              <div className="w-20 h-20 bg-legal-navy flex items-center justify-center rounded text-legal-gold shadow-inner">
                <User size={40} />
              </div>
              <div className="space-y-1">
                <h2 className="text-4xl font-serif uppercase tracking-tight">{CASE_DROP_DATA.client.name}</h2>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 bg-legal-gold/10 text-legal-gold text-[9px] font-black uppercase rounded">ID: #VOSS-82</span>
                  <span className="text-[10px] text-legal-charcoal/40 font-bold uppercase tracking-widest">{CASE_DROP_DATA.client.company}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12 mb-12">
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-black text-legal-charcoal/40 tracking-[0.2em] flex items-center gap-2">
                  <ShieldCheck size={12} /> Legal Standing
                </span>
                <ul className="space-y-2">
                  {CASE_DROP_DATA.client.charges.map((c, i) => (
                    <li key={i} className="text-xs font-bold text-red-900 border-l-2 border-red-900/20 pl-3 py-1 bg-red-50/50">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-black text-legal-charcoal/40 tracking-[0.2em]">Profile Analysis</span>
                  <p className="text-xs font-medium leading-relaxed mt-2 text-legal-charcoal/70">{CASE_DROP_DATA.client.profile}</p>
                </div>
                <div className="pt-4 border-t border-legal-charcoal/5">
                  <span className="text-[10px] uppercase font-black text-legal-charcoal/40 tracking-[0.2em]">Public Sentiment</span>
                  <p className="text-xs font-bold text-red-700 mt-1 uppercase tracking-tight">{CASE_DROP_DATA.client.reputation}</p>
                </div>
              </div>
            </div>

            <div className="relative p-8 bg-legal-navy/5 rounded border-l-4 border-legal-navy font-serif italic text-lg text-legal-charcoal/80 leading-relaxed">
              <span className="absolute top-2 left-2 text-4xl text-legal-navy/10">&quot;</span>
              {CASE_DROP_DATA.client.statement}
            </div>
          </motion.div>
        </section>

        {/* Media Pressure - NEW */}
        <section className="space-y-12">
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <Eye className="text-legal-gold" />
            <h2 className="text-4xl font-serif text-white">Media Pressure</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {CASE_DROP_DATA.mediaPressure.map((media, idx) => (
              <motion.div 
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="p-6 glass-card group cursor-pointer hover:border-legal-gold/50 transition-all"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[9px] font-black uppercase tracking-widest text-legal-gold/60">{media.source}</span>
                  {media.sentiment === 'hostile' ? <TrendingDown size={14} className="text-red-500" /> : <TrendingUp size={14} className="text-green-500" />}
                </div>
                <p className="text-sm font-bold text-white/90 leading-snug group-hover:text-white transition-colors">&quot;{media.headline}&quot;</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Witnesses - NEW */}
        <section className="space-y-12">
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <AlertCircle className="text-red-500" />
            <h2 className="text-4xl font-serif text-white">Key Witnesses</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {CASE_DROP_DATA.witnesses.map((witness, idx) => (
              <motion.div 
                key={idx}
                initial={{ x: idx % 2 === 0 ? -20 : 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="dossier-paper p-8 border-t-8 border-t-legal-navy"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-serif text-legal-charcoal">{witness.name}</h3>
                    <p className="text-[10px] font-black uppercase text-legal-gold tracking-[0.2em]">{witness.role}</p>
                  </div>
                  <div className={`px-2 py-1 rounded text-[8px] font-bold uppercase ${witness.riskLevel === 'high' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'}`}>
                    Risk: {witness.riskLevel}
                  </div>
                </div>
                <p className="text-sm italic text-legal-charcoal/70 leading-relaxed bg-white p-4 rounded border border-legal-charcoal/5">
                  &quot;{witness.statement}&quot;
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Evidence Exhibits */}
        <section className="space-y-12">
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <FileText className="text-legal-gold" />
            <h2 className="text-4xl font-serif text-white">Critical Exhibits</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {CASE_DROP_DATA.dossier.evidence.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, rotate: 0.5 }}
                className="dossier-paper p-8 flex flex-col justify-between group cursor-pointer"
                onClick={() => onTextToRead?.(`Analyzing Exhibit ${item.id}: ${item.title}`)}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-legal-navy text-legal-gold px-2 py-1 text-[8px] font-black rounded uppercase">EX-0{idx + 1}</div>
                    <span className="text-[8px] font-bold text-legal-charcoal/20 uppercase tracking-widest">Digital Asset</span>
                  </div>
                  <h3 className="text-xl font-serif text-legal-charcoal mb-4 leading-tight group-hover:text-legal-navy transition-colors">{item.title}</h3>
                  <p className="text-xs text-legal-charcoal/60 leading-relaxed mb-6">{item.description}</p>
                </div>
                <div className="pt-4 border-t border-legal-charcoal/10 flex items-center justify-between">
                  <span className="text-[8px] font-black uppercase text-legal-gold tracking-widest">{item.metadata}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-legal-gold/20 group-hover:bg-legal-gold transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
