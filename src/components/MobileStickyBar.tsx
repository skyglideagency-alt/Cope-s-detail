import React from 'react';
import { Phone, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { motion } from 'motion/react';

interface MobileStickyBarProps {
  onOpenQuote: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenQuote }) => {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pt-1 pointer-events-none"
    >
      <div className="mx-auto max-w-lg rounded-2xl bg-slate-950/95 p-2 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center justify-between gap-2 pointer-events-auto">
        
        <motion.a
          whileTap={{ scale: 0.95 }}
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-3 text-xs font-bold text-cyan-300 border border-cyan-500/30 transition-all"
        >
          <Phone className="h-4 w-4 text-emerald-400" />
          <span>Call (765) 634-7056</span>
        </motion.a>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onOpenQuote}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-red-600 to-red-500 py-3 text-xs font-black text-white shadow-md shadow-red-600/30 transition-all cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" />
          <span>Get Quote</span>
        </motion.button>

      </div>
    </motion.div>
  );
};
