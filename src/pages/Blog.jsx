
export default function Blog({ setActiveTab }) {
  const topics = [
    { title: 'Technical SEO', desc: 'Indexing, sitemaps, canonicals and Search Console fixes explained in plain language.', tab: 'technical-seo' },
    { title: 'Core Web Vitals', desc: 'LCP, INP and CLS: what slows pages down and how to fix it at the source.', tab: 'core-web-vitals' },
    { title: 'Web Development', desc: 'WordPress, Elementor and MERN builds that launch fast and SEO-ready.', tab: 'web-development' },
  ];
  return (
    <div className="min-h-screen bg-[#0b1322] text-white pt-36 pb-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-4">Technical SEO & Web Development Articles</h1>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">
          Practical articles for B2B and dental website owners are on the way. Until then, start with the service guides below — they cover the fixes most sites need first.
        </p>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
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
