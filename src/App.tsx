import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { LeadGenForm } from './components/LeadGenForm';
import { ServicesGrid } from './components/ServicesGrid';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Footer } from './components/Footer';
import { OwnerLeadsDrawer } from './components/OwnerLeadsDrawer';
import { MobileStickyBar } from './components/MobileStickyBar';

import { INITIAL_BEFORE_AFTER_ITEMS } from './data/businessData';
import { BeforeAfterPair, LeadSubmission } from './types';

export default function App() {
  // Before & After Gallery State
  const [beforeAfterItems] = useState<BeforeAfterPair[]>(INITIAL_BEFORE_AFTER_ITEMS);

  // Business Leads State (persisted in localStorage)
  const [leads, setLeads] = useState<LeadSubmission[]>(() => {
    try {
      const saved = localStorage.getItem('copes_leads');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [
      {
        id: 'sample-lead-1',
        createdAt: '10:30 AM, Today',
        customerName: 'Marcus Turner',
        phone: '(765) 555-0182',
        email: 'marcus@example.com',
        vehicleType: 'Muscle / Sports Car (Dodge Challenger)',
        packageId: 'full-detail',
        packageName: 'The Ultimate Full Detail',
        addOns: ['pet-hair'],
        serviceLocation: '1400 W McGalliard Rd, Muncie, IN',
        preferredDate: 'Saturday morning',
        notes: 'Needs paint swirl removal and heavy seat carpet clean.',
        estimatedPrice: 209,
        status: 'new'
      }
    ];
  });

  // Modal Visibility State
  const [isOwnerLeadsOpen, setIsOwnerLeadsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('copes_leads', JSON.stringify(leads));
    } catch {
      // ignore
    }
  }, [leads]);

  const handleLeadSubmitted = (newLead: LeadSubmission) => {
    setLeads([newLead, ...leads]);
  };

  const handleClearLeads = () => {
    setLeads([]);
  };

  const scrollToQuote = () => {
    const el = document.getElementById('instant-quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Background organic ambient lighting effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 space-y-4">
        
        {/* Header */}
        <Header
          onOpenQuote={scrollToQuote}
          onOpenLeads={() => setIsOwnerLeadsOpen(true)}
          leadsCount={leads.length}
        />

        {/* Hero Section */}
        <Hero
          onOpenQuote={scrollToQuote}
        />

        {/* Interactive Before & After Showcase */}
        <BeforeAfterSlider
          items={beforeAfterItems}
        />

        {/* Lead Gen Instant Quote Form */}
        <LeadGenForm onLeadSubmitted={handleLeadSubmitted} />

        {/* Detailing Services Grid */}
        <ServicesGrid
          onSelectPackage={(pkgId) => {
            scrollToQuote();
          }}
        />

        {/* Why Choose Cope's */}
        <WhyChooseUs />

        {/* Footer */}
        <Footer
          onOpenLeads={() => setIsOwnerLeadsOpen(true)}
          leadsCount={leads.length}
        />

        {/* Mobile Fixed Sticky Contact Bar */}
        <MobileStickyBar onOpenQuote={scrollToQuote} />

      </div>

      {/* DRAWERS */}
      <OwnerLeadsDrawer
        isOpen={isOwnerLeadsOpen}
        onClose={() => setIsOwnerLeadsOpen(false)}
        leads={leads}
        onClearLeads={handleClearLeads}
      />

    </div>
  );
}
