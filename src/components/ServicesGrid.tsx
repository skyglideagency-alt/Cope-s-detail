import React from 'react';
import { SERVICE_PACKAGES, BUSINESS_INFO } from '../data/businessData';
import { LiquidGlassCard } from './LiquidGlassCard';
import { Check, Clock, Sparkles, Shield, ArrowRight, Anchor, Flame, Car } from 'lucide-react';
import { ServicePackage } from '../types';
import { motion } from 'motion/react';

interface ServicesGridProps {
  onSelectPackage: (packageId: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectPackage }) => {
  return (
    <section id="services" className="relative px-3 py-6 sm:px-6 sm:py-10">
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
            <Sparkles className="h-3.5 w-3.5 text-red-400 animate-pulse" />
            <span>Mobile Detailing Packages & Pricing</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Our Detailing <span className="text-cyan-400">Services</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
            We beat any competitor price in Muncie! All packages include complete mobile setup — we bring our own power and water.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_PACKAGES.map((pkg, index) => {
            const isFullDetail = pkg.id === 'full-detail';

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="h-full"
              >
                <LiquidGlassCard
                  glowColor={isFullDetail ? 'red' : 'cyan'}
                  className="p-5 flex flex-col justify-between h-full"
                >
                  <div className="space-y-3">
                    {/* Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {pkg.category.toUpperCase()}
                      </span>
                      {pkg.badge && (
                        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isFullDetail
                            ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-md'
                            : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        }`}>
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    {/* Title & Price */}
                    <div>
                      <h3 className="text-lg font-black text-white">{pkg.name}</h3>
                      <div className="mt-1 flex items-baseline gap-1">
                        <span className="text-xs text-slate-400">Starting at</span>
                        <span className="text-2xl font-black text-cyan-400">${pkg.basePrice}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                        <Clock className="h-3 w-3 text-red-400" />
                        <span>{pkg.estimatedTime}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {pkg.description}
                    </p>

                    {/* Feature Bullet List */}
                    <ul className="space-y-1.5 pt-2 border-t border-white/10 text-xs text-slate-300">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Select CTA */}
                  <div className="pt-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onSelectPackage(pkg.id)}
                      className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black transition-all cursor-pointer ${
                        isFullDetail
                          ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-600/30 hover:brightness-110'
                          : 'bg-slate-900 text-cyan-300 hover:bg-slate-800 border border-cyan-500/30'
                      }`}
                    >
                      <span>Select & Get Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </LiquidGlassCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
