import { motion, useReducedMotion } from 'framer-motion';
import { fadeRise } from '../../motion/variants';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#proof', label: 'How it works' },
];

export default function LandingNav({ lang, onToggleLang, onEnterApp }) {
  const shouldReduceMotion = useReducedMotion();
  const variants = fadeRise(shouldReduceMotion);

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={variants}
      className="sticky top-0 z-20 border-b border-emerald-200/80 bg-white/75 backdrop-blur-xl"
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
        <a href="#top" className="flex items-center gap-3 shrink-0 group">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-lime-500 text-white flex items-center justify-center text-sm font-bold font-display shadow-lg shadow-emerald-600/20 transition-transform duration-200 group-hover:scale-105">
            AV
          </span>
          <span className="text-lg font-bold font-display text-slate-900 tracking-tight">
            {lang === 'hi' ? 'एग्री-वर्स' : 'AGRI-VERSE'}
          </span>
        </a>

        <ul className="hidden sm:flex items-center gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLang}
            className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            aria-label={lang === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
          >
            {lang === 'hi' ? 'EN' : 'हिं'}
          </button>
          <button
            onClick={onEnterApp}
            className="shrink-0 px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold shadow-lg shadow-emerald-700/15 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-focus transition-colors duration-200 min-h-11"
          >
            Open App
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
