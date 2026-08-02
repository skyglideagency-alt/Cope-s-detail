import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface LiquidGlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'red' | 'blue' | 'amber' | 'emerald' | 'olive' | 'terracotta';
  interactive?: boolean;
}

export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  className = '',
  glowColor = 'cyan',
  interactive = false,
  ...props
}) => {
  const glowStyles = {
    cyan: 'border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.15)] hover:border-cyan-500/60 hover:shadow-[0_0_35px_rgba(6,182,212,0.25)]',
    red: 'border-red-500/30 shadow-[0_0_25px_rgba(239,68,68,0.15)] hover:border-red-500/60 hover:shadow-[0_0_35px_rgba(239,68,68,0.25)]',
    blue: 'border-blue-500/30 shadow-[0_0_25px_rgba(59,130,246,0.15)] hover:border-blue-500/60 hover:shadow-[0_0_35px_rgba(59,130,246,0.25)]',
    amber: 'border-amber-500/30 shadow-[0_0_25px_rgba(245,158,11,0.15)] hover:border-amber-500/60 hover:shadow-[0_0_35px_rgba(245,158,11,0.25)]',
    emerald: 'border-emerald-500/30 shadow-[0_0_25px_rgba(16,185,129,0.15)] hover:border-emerald-500/60 hover:shadow-[0_0_35px_rgba(16,185,129,0.25)]',
    olive: 'border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.15)] hover:border-cyan-500/60',
    terracotta: 'border-red-500/30 shadow-[0_0_25px_rgba(239,68,68,0.15)] hover:border-red-500/60',
  };

  return (
    <motion.div
      whileTap={interactive ? { scale: 0.985 } : undefined}
      className={`relative overflow-hidden rounded-3xl bg-slate-900/80 backdrop-blur-2xl border transition-all duration-300 ${glowStyles[glowColor]} ${className}`}
      {...props}
    >
      {/* Top subtle liquid glass highlight line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      
      {/* Corner organic ambient soft glow */}
      <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-red-500/10 blur-2xl" />

      {children}
    </motion.div>
  );
};


