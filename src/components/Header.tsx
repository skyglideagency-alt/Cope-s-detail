import React, { useState } from 'react';
import { Phone, Sparkles, Menu, X, ShieldCheck, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenQuote: () => void;
  onOpenLeads: () => void;
  leadsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenQuote,
  onOpenLeads,
  leadsCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services & Pricing', href: '#services' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Get a Quote', href: '#instant-quote' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 w-full px-3 py-2.5 sm:px-6 sm:py-3"
    >
      <div className="mx-auto max-w-5xl rounded-3xl bg-slate-950/90 p-2.5 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/60 flex items-center justify-between">
        
        {/* Brand logo & tagline */}
        <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-2.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 via-slate-900 to-cyan-500 p-0.5 shadow-lg shadow-cyan-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[12px] bg-slate-950 font-black text-red-500 text-lg tracking-tighter">
              C<span className="text-cyan-400 text-xs font-bold">AD</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black tracking-tight text-white text-base sm:text-lg">
                COPE'S <span className="text-cyan-400">AUTO DETAIL</span>
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-extrabold text-red-400 border border-red-500/20">
                10+ Yrs Exp
              </span>
            </div>
            <p className="text-[11px] text-slate-400 flex items-center gap-1 leading-tight font-medium">
              <MapPin className="h-3 w-3 text-cyan-400 shrink-0" />
              <span>Mobile Detailing Anywhere • Muncie, IN</span>
            </p>
          </div>
        </a>

        {/* Desktop Navigation Menu Links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-bold text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Quick Actions */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800 border border-slate-800 transition-all shadow-sm"
          >
            <Phone className="h-3.5 w-3.5 text-emerald-400" />
            <span>(765) 634-7056</span>
          </a>

          <button
            onClick={onOpenQuote}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-red-600 to-red-500 px-4 py-2 text-xs font-black text-white shadow-lg shadow-red-600/30 hover:brightness-110 transition-all cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Get a Quote</span>
          </button>

          {leadsCount > 0 && (
            <button
              onClick={onOpenLeads}
              className="relative rounded-xl bg-cyan-950/80 px-2.5 py-2 text-xs font-bold text-cyan-300 border border-cyan-500/40 hover:bg-cyan-900 cursor-pointer"
              title="View Business Leads"
            >
              Leads ({leadsCount})
            </button>
          )}
        </div>

        {/* Mobile Header CTA + Menu Toggle */}
        <div className="flex md:hidden items-center gap-1.5">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="flex h-9 items-center justify-center gap-1 rounded-xl bg-emerald-600 px-2.5 text-xs font-bold text-white shadow-md active:scale-95 transition-all"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white border border-slate-800 active:scale-95"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu with Sections */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-5xl rounded-3xl bg-slate-950/95 p-4 backdrop-blur-2xl border border-white/10 shadow-2xl md:hidden space-y-3 text-slate-200"
          >
            <div className="space-y-1 py-1">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block px-1">Navigation Menu</span>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block rounded-xl bg-slate-900 p-2.5 text-xs font-bold text-slate-200 border border-slate-800 hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-950/60 p-3 text-xs font-bold text-emerald-300 border border-emerald-500/30"
              >
                <Phone className="h-4 w-4" />
                Call (765) 634-7056
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-red-500 p-3 text-sm font-black text-white shadow-lg shadow-red-600/30"
              >
                <Sparkles className="h-4 w-4 text-amber-300" />
                Get a Quote
              </button>

              {leadsCount > 0 && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLeads();
                  }}
                  className="w-full flex items-center justify-between rounded-xl bg-cyan-950 p-2.5 text-xs text-cyan-200 border border-cyan-700"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-cyan-400" />
                    Business Owner Leads Inbox
                  </span>
                  <span className="text-[10px] bg-cyan-500 text-slate-950 px-2 py-0.5 rounded-full font-extrabold">{leadsCount}</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
