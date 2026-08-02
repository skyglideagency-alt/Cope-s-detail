import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/businessData';
import { LeadSubmission } from '../types';
import { LiquidGlassCard } from './LiquidGlassCard';
import { Sparkles, CheckCircle2, Phone, User, Mail, Car, Wrench, MessageSquare, Send, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';

interface LeadGenFormProps {
  onLeadSubmitted: (lead: LeadSubmission) => void;
}

const CAR_TYPES = [
  'Sedan',
  'SUV',
  'Truck',
  'Coupe',
  'Hatchback',
  'Van / Minivan'
];

const SERVICE_TYPES = [
  'Interior Sanctuary Revival',
  'Paint Correction & Ceramic Gloss',
  'The Ultimate Full Detail',
  'Specialty Detailing & Stain Removal'
];

export const LeadGenForm: React.FC<LeadGenFormProps> = ({ onLeadSubmitted }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [carType, setCarType] = useState('Sedan');
  const [serviceType, setServiceType] = useState('The Ultimate Full Detail');
  const [message, setMessage] = useState('');
  
  const [submittedLead, setSubmittedLead] = useState<LeadSubmission | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString(),
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      vehicleType: carType,
      packageId: 'custom',
      packageName: serviceType,
      addOns: [],
      serviceLocation: 'Muncie, IN & Surrounding Area',
      preferredDate: 'As soon as possible',
      notes: message.trim(),
      estimatedPrice: 0,
      status: 'new'
    };

    onLeadSubmitted(newLead);
    setSubmittedLead(newLead);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback
    }
  };

  const resetForm = () => {
    setSubmittedLead(null);
    setName('');
    setPhone('');
    setEmail('');
    setCarType('Sedan');
    setServiceType('The Ultimate Full Detail');
    setMessage('');
  };

  return (
    <section id="instant-quote" className="relative px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl space-y-4">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-400 border border-cyan-500/20">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Fast Lead Request</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Book Your <span className="text-cyan-400">Detailing Service</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            Fill out the form below and Cope's Auto Detail will get back to you promptly!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <LiquidGlassCard glowColor="cyan" className="p-5 sm:p-8">

            <AnimatePresence mode="wait">
              {/* SUCCESS MESSAGE */}
              {submittedLead ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center space-y-5 py-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-xl shadow-cyan-500/20"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.div>

                  <div className="space-y-1">
                    <span className="text-xs font-black text-cyan-400 uppercase tracking-widest block">Request Submitted!</span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white">Thank You, {submittedLead.customerName}!</h3>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                      We received your request for <strong className="text-cyan-300 font-bold">{submittedLead.packageName}</strong> on your <strong className="text-cyan-300 font-bold">{submittedLead.vehicleType}</strong>.
                    </p>
                  </div>

                  {/* Submission Summary Card */}
                  <div className="mx-auto max-w-md rounded-2xl bg-slate-950/90 p-4 border border-white/10 text-left space-y-2 text-xs">
                    <div className="text-slate-300 space-y-1.5">
                      <div><strong className="text-white">Name:</strong> {submittedLead.customerName}</div>
                      <div><strong className="text-white">Phone:</strong> {submittedLead.phone}</div>
                      {submittedLead.email && <div><strong className="text-white">Email:</strong> {submittedLead.email}</div>}
                      <div><strong className="text-white">Car Type:</strong> {submittedLead.vehicleType}</div>
                      <div><strong className="text-white">Service Requested:</strong> {submittedLead.packageName}</div>
                      {submittedLead.notes && <div><strong className="text-white">Additional Message:</strong> "{submittedLead.notes}"</div>}
                    </div>
                  </div>

                  {/* Direct Call Action */}
                  <div className="space-y-2 pt-2">
                    <p className="text-xs text-slate-300 font-bold">Need immediate confirmation? Call Cope directly:</p>
                    <div className="flex justify-center">
                      <motion.a
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        href={`tel:${BUSINESS_INFO.phoneRaw}`}
                        className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-8 py-3.5 text-sm font-black text-white shadow-xl shadow-emerald-600/30 hover:bg-emerald-500 active:scale-95 transition-all"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Call Cope: (765) 634-7056</span>
                      </motion.a>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={resetForm}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Submit another request</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* RECREATED LEAD COLLECTION FORM */
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  
                  {/* 1. Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Name <span className="text-red-400">*</span></span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl bg-slate-900/90 px-3.5 py-3 text-xs text-white border border-slate-800 focus:border-cyan-400 focus:outline-none transition-all placeholder:text-slate-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Phone No <span className="text-red-400">*</span></span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. (765) 634-7056"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl bg-slate-900/90 px-3.5 py-3 text-xs text-white border border-slate-800 focus:border-cyan-400 focus:outline-none transition-all placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* 2. Email (Optional) */}
                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-cyan-400" />
                      <span>Email <span className="text-slate-400 font-normal">(Optional)</span></span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl bg-slate-900/90 px-3.5 py-3 text-xs text-white border border-slate-800 focus:border-cyan-400 focus:outline-none transition-all placeholder:text-slate-500"
                    />
                  </div>

                  {/* 3. Car Type */}
                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                      <Car className="h-3.5 w-3.5 text-cyan-400" />
                      <span>Car Type <span className="text-red-400">*</span></span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {CAR_TYPES.map((type) => {
                        const isSelected = carType === type;
                        return (
                          <motion.button
                            type="button"
                            key={type}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setCarType(type)}
                            className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border text-left transition-all cursor-pointer flex items-center justify-between ${
                              isSelected
                                ? 'bg-cyan-500/10 border-cyan-400 text-cyan-300 shadow-sm'
                                : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span>{type}</span>
                            {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Type of Service */}
                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                      <Wrench className="h-3.5 w-3.5 text-cyan-400" />
                      <span>Type of Service <span className="text-red-400">*</span></span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SERVICE_TYPES.map((service) => {
                        const isSelected = serviceType === service;
                        return (
                          <motion.button
                            type="button"
                            key={service}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setServiceType(service)}
                            className={`rounded-xl px-3.5 py-2.5 text-xs font-bold border text-left transition-all cursor-pointer flex items-center justify-between ${
                              isSelected
                                ? 'bg-red-500/10 border-red-500 text-red-300 shadow-sm'
                                : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <span>{service}</span>
                            {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-red-400 shrink-0" />}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 5. Additional Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                      <MessageSquare className="h-3.5 w-3.5 text-cyan-400" />
                      <span>Additional Message <span className="text-slate-400 font-normal">(Optional)</span></span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us any details, specific areas of focus, or preferred dates..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl bg-slate-900/90 px-3.5 py-3 text-xs text-white border border-slate-800 focus:border-cyan-400 focus:outline-none transition-all placeholder:text-slate-500 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      disabled={!name.trim() || !phone.trim()}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/25 hover:brightness-110 active:scale-95 disabled:opacity-40 transition-all cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Lead Request</span>
                    </motion.button>
                  </div>

                </motion.form>
              )}
            </AnimatePresence>

          </LiquidGlassCard>
        </motion.div>
      </div>
    </section>
  );
};
