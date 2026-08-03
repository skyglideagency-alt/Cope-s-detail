import React from 'react';
import { Phone, Sparkles, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { motion } from 'motion/react';
import heroCarDetailImg from '../assets/images/hero_car_detail_1785682949141.jpg';

interface HeroProps {
  onOpenQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  return (
    <section id="hero" className="relative px-3 pt-2 pb-6 sm:px-6 sm:pb-10">
      <div className="mx-auto max-w-5xl">
        
        {/* Liquid Glass Hero Card with Car Wash / Detailing Background */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-6 sm:p-12 md:p-16 shadow-2xl shadow-black/80 flex flex-col justify-center min-h-[380px] sm:min-h-[460px]"
        >
          
          {/* Background Car Wash / Detailing High-Gloss Image */}
          <div className="absolute inset-0 z-0">
            <motion.img
              initial={{ scale: 1.15 }}
              animate={{ scale: 1.05 }}
              transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              src={heroCarDetailImg}
              alt="Cope's Auto Detail Car Wash & Detailing"
              className="h-full w-full object-cover object-center opacity-40 filter brightness-90 saturate-125"
              referrerPolicy="no-referrer"
            />
            {/* Deep Gloss Liquid Glass Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
          </div>

          {/* Liquid Top Highlight Line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

          {/* Clean High-Impact Hero Content */}
          <div className="relative z-10 space-y-8 max-w-3xl">
            
            {/* Attention-Screaming Headline with Half Normal / Half Italic Display Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.06]"
            >
              SHOWROOM QUALITY <br />
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-400 tracking-normal pr-3">
                Mobile Car Wash
              </span>
              <span className="text-white">& DETAIL</span>
            </motion.h1>

            {/* CALL TO ACTION BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-col sm:flex-row gap-3 max-w-md pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenQuote}
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 px-7 py-4 text-sm font-black text-white shadow-2xl shadow-red-600/40 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Get a Quote</span>
                <ChevronRight className="h-4 w-4" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-slate-900/90 border border-cyan-500/30 px-7 py-4 text-sm font-bold text-cyan-300 hover:bg-slate-800 backdrop-blur-xl transition-all"
              >
                <Phone className="h-4 w-4 text-emerald-400" />
                <span>Call (765) 634-7056</span>
              </motion.a>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
