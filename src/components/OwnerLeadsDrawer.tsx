import React from 'react';
import { LeadSubmission } from '../types';
import { X, Phone, ShieldCheck, Trash2, Download, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface OwnerLeadsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  leads: LeadSubmission[];
  onClearLeads: () => void;
}

export const OwnerLeadsDrawer: React.FC<OwnerLeadsDrawerProps> = ({
  isOpen,
  onClose,
  leads,
  onClearLeads
}) => {
  if (!isOpen) return null;

  const exportLeads = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(leads, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `copes_auto_detail_leads_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        className="w-full max-w-lg h-full bg-slate-950 p-5 border-l border-white/10 flex flex-col justify-between space-y-4 overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Owner Leads Inbox</h3>
              <p className="text-xs text-slate-400">{leads.length} Active Customer Submissions</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-xl bg-slate-900 p-2 text-slate-400 hover:text-white border border-slate-800 cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Lead List */}
        <div className="flex-1 overflow-y-auto space-y-3">
          {leads.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs space-y-2">
              <Clock className="h-8 w-8 mx-auto text-slate-500" />
              <p>No new lead submissions yet.</p>
              <p>Submissions from the instant quote form will populate here instantly!</p>
            </div>
          ) : (
            leads.map((lead) => (
              <div
                key={lead.id}
                className="rounded-2xl bg-slate-900/90 p-4 border border-white/10 space-y-2.5 text-xs text-slate-300"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-white text-base block">{lead.customerName}</span>
                    <span className="text-[11px] text-cyan-400 font-bold">{lead.packageName}</span>
                  </div>
                  <span className="text-[10px] bg-slate-950 px-2 py-1 rounded-md text-slate-400 font-mono border border-slate-800">
                    {lead.createdAt}
                  </span>
                </div>

                <div className="space-y-1 text-slate-300 bg-slate-950 p-2.5 rounded-xl border border-white/5">
                  <div><strong>Car Type:</strong> <span className="text-white">{lead.vehicleType}</span></div>
                  <div><strong>Phone:</strong> <span className="text-white">{lead.phone}</span></div>
                  {lead.email && <div><strong>Email:</strong> <span className="text-white">{lead.email}</span></div>}
                  {lead.notes && <div><strong>Message:</strong> <span className="text-slate-400 italic">"{lead.notes}"</span></div>}
                </div>

                {/* Direct Action Call Button */}
                <div className="pt-1">
                  <a
                    href={`tel:${lead.phone}`}
                    className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-emerald-950/80 p-2.5 text-xs font-bold text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900 transition-all"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Call ({lead.phone})</span>
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {leads.length > 0 && (
          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
            <button
              onClick={exportLeads}
              className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-200 hover:text-white border border-slate-800 shadow-sm cursor-pointer"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              <span>Export Leads JSON</span>
            </button>

            <button
              onClick={onClearLeads}
              className="flex items-center gap-1.5 rounded-xl bg-red-950/60 px-4 py-2.5 text-xs font-bold text-red-300 border border-red-500/30 hover:bg-red-900 transition-all cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear Inbox</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
