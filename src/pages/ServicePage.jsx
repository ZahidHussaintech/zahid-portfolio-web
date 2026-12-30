import { useState } from 'react';
import { CheckCircle2, CornerDownRight, Plus, Minus, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services.js';

export default function ServicePage({ slug, setActiveTab }) {
  const service = SERVICES[slug];
  const [openFaq, setOpenFaq] = useState(0);
  if (!service) return null;
  const others = Object.values(SERVICES).filter((s) => s.slug !== slug);

  return (
    <div className="bg-white text-slate-900 min-h-screen pt-20">
      <section className="bg-[#0b1322] text-white py-20 sm:py-28 px-4 sm:px-6 relative border-b border-slate-800 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-[#f9570c]/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6">
            <button onClick={() => setActiveTab?.('home')} className="hover:text-[#f9570c] cursor-pointer">Home</button>
            <span className="mx-2">/</span>
            <button onClick={() => setActiveTab?.('services')} className="hover:text-[#f9570c] cursor-pointer">Services</button>
            <span className="mx-2">/</span>
            <span className="text-white">{service.name}</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f9570c]/50 bg-[#f9570c]/10 text-[#f9570c] text-[11px] font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f9570c]"></span>
            <span>{service.name}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight leading-[1.15]">{service.h1}</h1>
          <p className="mt-6 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">{service.intro}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab?.('contact')}
              className="inline-flex items-center gap-2 bg-[#f9570c] hover:bg-[#e04a05] text-white px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-lg shadow-orange-950/40 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <CornerDownRight size={15} />
              <span>Start With a Free Audit</span>
            </button>
            <a
              href="https://wa.me/923379814592"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700/80 px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95"
            >
              <span>WhatsApp Me</span>
            </a>
          </div>
          <p className="mt-6 text-xs text-slate-400">{service.priceNote}</p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1917] tracking-tight mb-6">Who this is for</h2>
            <ul className="space-y-4">
              {service.who.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#f9570c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1917] tracking-tight mb-6">What gets fixed / built</h2>
            <ul className="space-y-4">
              {service.fixes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#f9570c] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#0b1322] text-white py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-10">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7">
                <div className="text-[#f9570c] font-serif font-black text-2xl mb-3">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="font-serif font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1917] tracking-tight mb-8 text-center">
            {service.name} — Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-[#f9570c] bg-orange-50/20' : 'border-slate-200 bg-white'}`}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : idx)} className="w-full py-5 px-6 sm:px-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span className={`text-base sm:text-lg font-serif font-bold tracking-tight ${isOpen ? 'text-[#f9570c]' : 'text-[#1c1917]'}`}>{faq.q}</span>
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isOpen ? 'bg-[#f9570c] text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-orange-100/60">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {others.map((other) => (
              <button
                key={other.slug}
                onClick={() => setActiveTab?.(other.slug)}
                className="text-left rounded-2xl border border-slate-200 bg-white p-7 hover:border-[#f9570c] hover:shadow-xl transition-all cursor-pointer group"
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#f9570c]">Related service</span>
                <span className="block mt-2 font-serif font-bold text-xl text-[#1c1917] group-hover:text-[#f9570c] transition-colors">{other.name}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">View service <ArrowRight size={14} /></span>
              </button>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c1917] tracking-tight">Want me to look at your site first?</h2>
            <p className="mt-3 text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              Start with a free RankReady audit. I will send a short breakdown of the highest-impact issues — no obligation.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <button onClick={() => setActiveTab?.('contact')} className="inline-flex items-center gap-2 bg-[#f9570c] hover:bg-[#e04a05] text-white px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-md shadow-orange-950/20 transition-all hover:scale-105 active:scale-95 cursor-pointer">
                <CornerDownRight size={15} /><span>Request Free Audit</span>
              </button>
              <a href="mailto:contact@zahidhussainofficial.com" className="inline-flex items-center gap-2 bg-slate-900 hover:bg-black text-white px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95">
                <span>contact@zahidhussainofficial.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
