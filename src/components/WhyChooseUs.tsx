import React from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { LiquidGlassCard } from './LiquidGlassCard';
import { ShieldCheck, MapPin, Award, Flame, ThumbsUp } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Flame,
      title: "We Beat Competitor Prices!",
      description: "Guaranteed lowest prices in Muncie & East-Central Indiana without sacrificing premium quality or high-grade products.",
      color: "text-red-400",
      bg: "bg-red-500/20 border-red-500/30"
    },
    {
      icon: MapPin,
      title: "Mobile Detailing Anywhere",
      description: "We come straight to your home, driveway, apartment, or job site. Fully self-contained with water & electric supply.",
      color: "text-cyan-400",
      bg: "bg-cyan-500/20 border-cyan-500/30"
    },
    {
      icon: Award,
      title: "10+ Years Experience",
      description: "Over a decade of master vehicle detailing experience ranging from daily commuters to exotic muscle cars, boats & aircraft.",
      color: "text-red-400",
      bg: "bg-red-500/20 border-red-500/30"
    },
    {
      icon: ShieldCheck,
      title: "100% Satisfaction Guarantee",
      description: "We inspect every square inch of paint, leather, and carpet before completing the job. Your satisfaction is guaranteed.",
      color: "text-cyan-400",
      bg: "bg-cyan-500/20 border-cyan-500/30"
    }
  ];

  return (
    <section id="why-us" className="relative px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl space-y-4">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-1"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400 border border-red-500/20">
            <ThumbsUp className="h-3.5 w-3.5 text-red-400 animate-pulse" />
            <span>Why Muncie Vehicle Owners Choose Cope's</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            The Cope's Auto <span className="text-cyan-400">Detail Standard</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            Hassle-free mobile service, unbelievable showroom reflections, and unbeatable rates.
          </p>
        </motion.div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <LiquidGlassCard glowColor={idx % 2 === 0 ? "red" : "cyan"} className="p-4 space-y-3 h-full">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${p.bg} ${p.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-black text-white">{p.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.description}</p>
                </LiquidGlassCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
