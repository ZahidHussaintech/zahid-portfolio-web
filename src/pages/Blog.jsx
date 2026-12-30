import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog.js';

export default function Blog({ setActiveTab }) {
  const topics = [
    { title: 'Technical SEO', desc: 'Indexing, sitemaps, canonicals and Search Console fixes explained in plain language.', tab: 'technical-seo' },
    { title: 'Core Web Vitals', desc: 'LCP, INP and CLS: what slows pages down and how to fix it at the source.', tab: 'core-web-vitals' },
    { title: 'Web Development', desc: 'WordPress, Elementor and MERN builds that launch fast and SEO-ready.', tab: 'web-development' },
  ];
  return (
    <div className="min-h-screen bg-[#0b1322] text-white pt-36 pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-4">Technical SEO & Web Development Articles</h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Practical, plain-language articles for B2B and dental website owners in the USA, UK, UAE and Canada — what actually
            affects your rankings and enquiries, and how to fix it.
          </p>
        </div>

        {/* Published articles */}
        <div className="mt-14 space-y-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="rounded-3xl border border-slate-800 bg-slate-900/60 overflow-hidden hover:border-[#f9570c]/70 transition-all group">
              <button onClick={() => setActiveTab?.(post.slug)} className="block w-full text-left cursor-pointer">
                <img src={post.heroImage} alt={post.heroAlt} className="w-full aspect-video object-cover" loading="lazy" decoding="async" width="2048" height="1152" />
                <div className="p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#f9570c]/50 bg-[#f9570c]/10 text-[#f9570c] font-bold uppercase tracking-widest text-[10px]">{post.category}</span>
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} aria-hidden="true" /> {post.dateLabel}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock3 size={14} aria-hidden="true" /> {post.readingTime}</span>
                  </div>
                  <h2 className="mt-4 text-2xl sm:text-3xl font-serif font-bold leading-snug group-hover:text-[#f9570c] transition-colors">{post.title}</h2>
                  <p className="mt-3.5 text-sm sm:text-base text-slate-400 leading-[1.75]">{post.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#f9570c]">
                    Read article <ArrowRight size={15} />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* Service guides */}
        <h2 className="mt-16 text-xl sm:text-2xl font-serif font-bold text-center">Start with the service guides</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {topics.map((topic) => (
            <button key={topic.tab} onClick={() => setActiveTab?.(topic.tab)} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 hover:border-[#f9570c] transition-all cursor-pointer group">
              <span className="font-serif font-bold text-xl group-hover:text-[#f9570c] transition-colors">{topic.title}</span>
              <span className="block mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">{topic.desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
