import React, { useState } from 'react';
import { CornerDownRight, Plus, Minus } from 'lucide-react';
import { HOME_FAQS } from '../../data/services.js';

export default function FAQSection({ setActiveTab }) {
  const [openIndex, setOpenIndex] = useState(0); // Pehla question open by default

  const faqs = HOME_FAQS;

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section className="bg-white text-slate-900 py-24 px-4 sm:px-6 relative border-t border-slate-100">
      <div className="max-w-4xl mx-auto">
        
        {/* Top Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f9570c]/40 bg-[#f9570c]/10 text-[#f9570c] text-[11px] font-bold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f9570c]"></span>
            <span>FAQ</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1c1917] tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            Have questions about full-stack web development, SEO strategies, or digital marketing solutions? Here are transparent answers to help you get started.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer ${
                  isOpen
                    ? 'border-[#f9570c] bg-orange-50/20 shadow-md shadow-orange-950/5'
                    : 'border-slate-200/90 bg-white hover:border-slate-300'
                }`}
              >
                {/* Question Header Button */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full py-5 px-6 sm:px-7 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className={`text-base sm:text-lg font-serif font-bold tracking-tight transition-colors duration-200 ${
                    isOpen ? 'text-[#f9570c]' : 'text-[#1c1917]'
                  }`}>
                    {faq.q}
                  </span>

                  {/* Plus / Minus Indicator */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen 
                      ? 'bg-[#f9570c] text-white rotate-180' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                {/* Answer Content */}
                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 pt-1 text-xs sm:text-sm text-slate-600 font-sans leading-relaxed border-t border-orange-100/60">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Callout Block */}
        <div className="mt-20 text-center flex flex-col items-center">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1917] tracking-tight">
            Still Have Questions?
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed font-sans">
            Let's discuss your project and architect the optimal custom web and digital growth strategy for your business.
          </p>

          <div className="mt-7">
            <button
              onClick={() => {
                setActiveTab?.('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-[#f9570c] hover:bg-[#e04a05] text-white px-8 py-3 rounded-full text-xs font-bold tracking-wide shadow-md shadow-orange-950/20 transition-all hover:scale-105 active:scale-95"
            >
              <CornerDownRight size={15} />
              <span>Let's Talk</span>
              <span className="ml-0.5">→</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}