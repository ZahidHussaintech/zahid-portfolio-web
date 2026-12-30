import { CornerDownRight } from 'lucide-react';

export default function NotFound({ setActiveTab }) {
  return (
    <div className="min-h-screen bg-[#0b1322] text-white pt-36 pb-24 px-4 text-center">
      <p className="text-[#f9570c] font-mono font-bold tracking-widest text-sm mb-4">404</p>
      <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-4">Page Not Found</h1>
      <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
        The page you are looking for does not exist or has moved. Try the services below, or head back home.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <button
          onClick={() => setActiveTab?.('home')}
          className="inline-flex items-center gap-2 bg-[#f9570c] hover:bg-[#e04a05] text-white px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <CornerDownRight size={15} /><span>Back to Home</span>
        </button>
        <button
          onClick={() => setActiveTab?.('services')}
          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>View Services</span>
        </button>
      </div>
    </div>
  );
}
