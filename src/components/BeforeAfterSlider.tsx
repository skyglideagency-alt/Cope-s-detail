import React from 'react';
import { BeforeAfterPair } from '../types';
import { LiquidGlassCard } from './LiquidGlassCard';
import { Sparkles, CheckCircle2, ShieldCheck, Car } from 'lucide-react';
import { motion } from 'motion/react';

interface BeforeAfterSliderProps {
  items: BeforeAfterPair[];
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ items }) => {
  return (
    <section id="before-after" className="relative px-3 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyan-400 border border-cyan-500/20">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Real Detailing Transformations</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Before & After <span className="text-cyan-400">Results</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Side-by-side comparison of our interior deep cleaning, stain removal, and dashboard restoration.
          </p>
        </motion.div>

        {/* Side-by-side Transformation Showcase Cards */}
        <div className="space-y-8">
          {items.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <LiquidGlassCard glowColor={index % 2 === 0 ? "cyan" : "red"} className="p-4 sm:p-6 space-y-4">
                
                {/* Card Title & Info Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 font-bold text-xs">
                        #{index + 1}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1 text-cyan-300 font-semibold">
                        <Car className="h-3.5 w-3.5" />
                        {item.vehicle}
                      </span>
                      <span>•</span>
                      <span className="text-slate-300 font-medium">{item.service}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-bold text-slate-200 border border-white/10">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <span>Cope's Guaranteed Quality</span>
                  </div>
                </div>

                {/* Side-by-side Images Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  
                  {/* BEFORE Image Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ duration: 0.3 }}
                    className="group relative flex flex-col rounded-2xl overflow-hidden bg-slate-950 border border-red-500/30 shadow-lg shadow-red-950/20"
                  >
                    {/* Badge */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-black text-white shadow-xl tracking-wider uppercase border border-red-400/50">
                      <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                      <span>BEFORE</span>
                    </div>

                    {/* Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      <motion.img
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.5 }}
                        src={item.beforeImage}
                        alt={`${item.title} Before`}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="p-3 bg-slate-950/90 text-center border-t border-red-500/20 text-xs font-bold text-red-300 uppercase tracking-wider">
                      Before Detailing
                    </div>
                  </motion.div>

                  {/* AFTER Image Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ duration: 0.3 }}
                    className="group relative flex flex-col rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/40 shadow-lg shadow-cyan-950/30"
                  >
                    {/* Badge */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-black text-slate-950 shadow-xl tracking-wider uppercase border border-cyan-200">
                      <span className="h-2 w-2 rounded-full bg-slate-950 animate-pulse" />
                      <span>AFTER</span>
                    </div>

                    {/* Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      <motion.img
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.5 }}
                        src={item.afterImage}
                        alt={`${item.title} After`}
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="p-3 bg-slate-950/90 text-center border-t border-cyan-500/20 text-xs font-black text-cyan-300 uppercase tracking-wider">
                      After Cope's Auto Detail
                    </div>
                  </motion.div>

                </div>

                {/* Technician Notes */}
                {item.notes && (
                  <div className="mt-2 rounded-xl bg-slate-950/80 p-3.5 text-xs sm:text-sm text-slate-300 border border-white/10 flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <span className="font-bold text-white block">Detailing Summary:</span>
                      <span className="text-slate-300">{item.notes}</span>
                    </div>
                  </div>
                )}

              </LiquidGlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
