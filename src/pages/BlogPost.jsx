import { useState } from 'react';
import { Gauge, MousePointerClick, LayoutTemplate, CheckCircle2, CornerDownRight, Plus, Minus, ArrowRight, CalendarDays, Clock3, Search, FileSearch, Wrench, Zap, Image, Server, MapPin, Star, Stethoscope } from 'lucide-react';

const CARD_ICONS = { search: Search, fileSearch: FileSearch, wrench: Wrench, zap: Zap, image: Image, server: Server, mapPin: MapPin, star: Star, stethoscope: Stethoscope, gauge: Gauge };
import { getPost } from '../data/blog.js';

const METRICS = [
  { icon: Gauge, name: 'LCP', label: 'Largest Contentful Paint', target: 'Good: 2.5s or less', desc: 'How fast the main content appears.' },
  { icon: MousePointerClick, name: 'INP', label: 'Interaction to Next Paint', target: 'Good: 200ms or less', desc: 'How quickly the page responds to taps.' },
  { icon: LayoutTemplate, name: 'CLS', label: 'Cumulative Layout Shift', target: 'Good: 0.1 or less', desc: 'How much the layout jumps while loading.' },
];

function MetricsDiagram() {
  return (
    <div className="my-10 grid grid-cols-1 sm:grid-cols-3 gap-4" role="img" aria-label="The three Core Web Vitals: LCP good at 2.5 seconds or less, INP good at 200 milliseconds or less, CLS good at 0.1 or less">
      {METRICS.map((m) => (
        <div key={m.name} className="rounded-2xl bg-[#0b1322] text-white p-6 border border-slate-800">
          <m.icon size={26} className="text-[#f9570c]" aria-hidden="true" />
          <div className="mt-4 font-serif font-black text-2xl">{m.name}</div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">{m.label}</div>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">{m.desc}</p>
          <div className="mt-4 inline-block rounded-full bg-[#f9570c]/15 border border-[#f9570c]/40 text-[#f9570c] text-xs font-bold px-3 py-1">{m.target}</div>
        </div>
      ))}
    </div>
  );
}

function Block({ block, setActiveTab }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-12 mb-5 text-2xl sm:text-[28px] font-serif font-bold text-[#0b1322] tracking-tight leading-snug">{block.text}</h2>;
    case 'h3':
      return <h3 className="mt-9 mb-4 text-lg sm:text-xl font-serif font-bold text-[#0b1322] leading-snug">{block.text}</h3>;
    case 'ul':
      return (
        <ul className="my-5 space-y-3.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle2 size={19} className="text-[#f9570c] shrink-0 mt-1" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="my-5 space-y-3.5 list-none">
          {block.items.map((item, i) => (
            <li key={item} className="flex items-start gap-3.5">
              <span className="shrink-0 w-7 h-7 rounded-full bg-[#f9570c] text-white text-xs font-black flex items-center justify-center mt-0.5">{i + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <blockquote className="my-10 rounded-2xl border-l-4 border-[#f9570c] bg-orange-50 px-6 py-5 sm:px-8 sm:py-6 text-[#0b1322] font-medium">
          {block.text}
        </blockquote>
      );
    case 'metrics':
      return <MetricsDiagram />;
    case 'cards':
      return (
        <div className="my-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {block.items.map((c) => {
            const Icon = CARD_ICONS[c.icon] || CheckCircle2;
            return (
              <div key={c.name} className="rounded-2xl bg-[#0b1322] text-white p-6 border border-slate-800">
                <Icon size={26} className="text-[#f9570c]" aria-hidden="true" />
                <div className="mt-4 font-serif font-black text-xl">{c.name}</div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">{c.label}</div>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">{c.desc}</p>
              </div>
            );
          })}
        </div>
      );
    case 'links':
      return (
        <div className="my-8 flex flex-wrap gap-3">
          {block.items.map((l) => (
            <button key={l.tab} onClick={() => setActiveTab?.(l.tab)} className="inline-flex items-center gap-2 rounded-full border border-[#f9570c]/50 bg-orange-50 text-[#0b1322] px-5 py-2.5 text-sm font-bold hover:bg-orange-100 transition-colors cursor-pointer">
              {l.label} <ArrowRight size={15} className="text-[#f9570c]" aria-hidden="true" />
            </button>
          ))}
        </div>
      );
    default:
      return <p className="my-5">{block.text}</p>;
  }
}

export default function BlogPost({ slug, setActiveTab }) {
  const post = getPost(slug);
  const [openFaq, setOpenFaq] = useState(0);
  if (!post) return null;

  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Article header */}
      <section className="bg-[#0b1322] text-white py-16 sm:py-24 px-4 sm:px-6 relative border-b border-slate-800 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-[#f9570c]/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-3xl mx-auto relative">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6">
            <button onClick={() => setActiveTab?.('home')} className="hover:text-[#f9570c] cursor-pointer">Home</button>
            <span className="mx-2">/</span>
            <button onClick={() => setActiveTab?.('blog')} className="hover:text-[#f9570c] cursor-pointer">Blog</button>
            <span className="mx-2">/</span>
            <span className="text-white">{post.category}</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f9570c]/50 bg-[#f9570c]/10 text-[#f9570c] text-[11px] font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f9570c]"></span>
            <span>{post.category}</span>
          </div>
          <h1 className="text-3xl sm:text-[44px] font-serif font-bold tracking-tight leading-[1.18]">{post.title}</h1>
          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">{post.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <img src="/images/zahid-profile.webp" alt="Zahid Hussain" className="w-8 h-8 rounded-full object-cover border border-slate-700" />
              <span className="text-white font-semibold">Zahid Hussain</span>
            </span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} aria-hidden="true" /> {post.dateLabel}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 size={15} aria-hidden="true" /> {post.readingTime}</span>
          </div>
        </div>
      </section>

      {/* Hero image */}
      <div className="px-4 sm:px-6">
        <figure className="max-w-3xl mx-auto -mt-0 pt-10">
          <img src={post.heroImage} alt={post.heroAlt} className="w-full aspect-video object-cover rounded-2xl border border-slate-200" loading="eager" fetchPriority="high" decoding="async" width="2048" height="1152" />
        </figure>
      </div>

      {/* Article body — readability first: 17-18px text, 1.8 line-height, ~72ch measure */}
      <article className="px-4 sm:px-6 pb-4">
        <div className="max-w-3xl mx-auto text-[17px] sm:text-lg leading-[1.8] text-slate-700">
          {post.blocks.map((block, i) => (
            <Block key={i} block={block} setActiveTab={setActiveTab} />
          ))}

          <p className="my-5">
            Related reading:{' '}
            <button onClick={() => setActiveTab?.('core-web-vitals')} className="text-[#f9570c] font-semibold underline decoration-[#f9570c]/40 underline-offset-4 hover:decoration-[#f9570c] cursor-pointer">
              Core Web Vitals fix service
            </button>{' '}
            and{' '}
            <button onClick={() => setActiveTab?.('technical-seo')} className="text-[#f9570c] font-semibold underline decoration-[#f9570c]/40 underline-offset-4 hover:decoration-[#f9570c] cursor-pointer">
              technical SEO services
            </button>
            .
          </p>
        </div>
      </article>

      {/* FAQ */}
      <section className="px-4 sm:px-6 py-14">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0b1322] tracking-tight mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {post.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-[#f9570c] bg-orange-50/20' : 'border-slate-200 bg-white'}`}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : idx)} className="w-full py-5 px-6 sm:px-7 flex items-center justify-between gap-4 text-left cursor-pointer">
                    <span className={`text-base sm:text-lg font-serif font-bold tracking-tight ${isOpen ? 'text-[#f9570c]' : 'text-[#0b1322]'}`}>{faq.q}</span>
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isOpen ? 'bg-[#f9570c] text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 pt-1 text-[15px] sm:text-base text-slate-600 leading-[1.75] border-t border-orange-100/60">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Author bio */}
      <section className="px-4 sm:px-6 pb-14">
        <div className="max-w-3xl mx-auto rounded-2xl bg-[#0b1322] text-white p-7 sm:p-9 flex flex-col sm:flex-row gap-6">
          <img src="/images/zahid-profile.webp" alt="Zahid Hussain, technical SEO consultant and web developer in Karachi" className="w-20 h-20 rounded-2xl object-cover border border-slate-700 shrink-0" loading="lazy" decoding="async" width="80" height="80" />
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#f9570c]">About the author</div>
            <div className="mt-1.5 font-serif font-bold text-xl">Zahid Hussain</div>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-300 leading-[1.75]">
              Technical SEO consultant and full-stack web developer based in Karachi, Pakistan. I help B2B and dental
              businesses in the USA, UK, UAE and Canada fix indexing, Core Web Vitals and slow WordPress sites — and
              build fast, SEO-ready websites when a rebuild is genuinely the right answer.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0b1322] tracking-tight">Want your Core Web Vitals checked?</h2>
          <p className="mt-3 text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Start with a free RankReady audit. I will send a short breakdown of the highest-impact issues on your site — no obligation.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <button onClick={() => setActiveTab?.('contact')} className="inline-flex items-center gap-2 bg-[#f9570c] hover:bg-[#e04a05] text-white px-8 py-3.5 rounded-full text-sm font-bold tracking-wide shadow-md shadow-orange-950/20 transition-all hover:scale-105 active:scale-95 cursor-pointer">
              <CornerDownRight size={15} /><span>Request Free Audit</span>
            </button>
            <a href="https://wa.me/923379814592" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-slate-900 hover:bg-black text-white px-8 py-3.5 rounded-full text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95">
              <span>WhatsApp Me</span>
            </a>
            <a href="mailto:contact@zahidhussainofficial.com" className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 px-8 py-3.5 rounded-full text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95">
              <span>contact@zahidhussainofficial.com</span>
            </a>
          </div>
          <button onClick={() => setActiveTab?.('blog')} className="mt-10 inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-[#f9570c] cursor-pointer">
            Back to all articles <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}
