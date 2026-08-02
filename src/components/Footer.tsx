import React from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onOpenLeads: () => void;
  leadsCount: number;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLeads,
  leadsCount
}) => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative border-t border-white/10 bg-slate-950 pt-10 pb-20 sm:pb-12 text-slate-400 text-xs"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-red-600 to-red-500 text-white shadow-sm font-black text-sm">
                CAD
              </div>
              <span className="font-black text-white text-lg tracking-tight">COPE'S AUTO DETAIL</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Cleaning exterior & interior of any vehicle, boat, or aircraft. {BUSINESS_INFO.tagline}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="rounded-full bg-red-500/20 px-2.5 py-1 text-[11px] font-bold text-red-400 border border-red-500/30">
                10+ Years Experience
              </span>
              <span className="rounded-full bg-cyan-500/20 px-2.5 py-1 text-[11px] font-bold text-cyan-400 border border-cyan-500/30">
                Mobile Anywhere
              </span>
            </div>
          </div>

          {/* Col 2: Direct Contact */}
          <div className="md:col-span-6 space-y-2.5">
            <span className="font-bold text-white text-sm block">Direct Contact & Hours</span>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="flex items-center gap-2 hover:text-cyan-400">
                  <Phone className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span className="font-bold">{BUSINESS_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-center gap-2 hover:text-cyan-400">
                  <Mail className="h-4 w-4 text-red-400 shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0" />
                <span>{BUSINESS_INFO.location}, Muncie, IN 47303</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-red-400 shrink-0" />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>

            {leadsCount > 0 && (
              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenLeads}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-red-500 px-4 py-2.5 text-xs text-white shadow-sm hover:brightness-110 transition-all font-black cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4 text-white" />
                  <span>Business Leads Inbox ({leadsCount})</span>
                </motion.button>
              </div>
            )}
          </div>

        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Cope's Auto Detail. Mobile Detailing Anywhere in Muncie, IN. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>High performance mobile detailing</span>
          </div>
        </div>

      </div>
    </motion.footer>
  );
};
