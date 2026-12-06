export default function LandingFooter({ lang, onToggleLang }) {
  return (
    <footer className="border-t border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-lime-500 text-white flex items-center justify-center text-sm font-bold font-display shadow-lg shadow-emerald-600/20">
            AV
          </span>
          <div>
            <p className="font-display font-semibold text-slate-900">AGRI-VERSE</p>
            <p className="text-sm text-slate-600">AI-powered farming assistant · Lightweight &amp; mobile-first</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200">
            Features
          </a>
          <a href="#proof" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200">
            How it works
          </a>
          <button
            onClick={onToggleLang}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-focus rounded-input px-1"
          >
            {lang === 'hi' ? 'English' : 'हिंदी'}
          </button>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <p className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-xs text-slate-500">
          © 2026 AGRI-VERSE. Built for Indian farmers.
        </p>
      </div>
    </footer>
  );
}
