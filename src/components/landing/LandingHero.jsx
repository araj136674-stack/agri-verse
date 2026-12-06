import { motion, useReducedMotion } from 'framer-motion';
import { fadeRise, staggerContainer, pressOnly } from '../../motion/variants';

function LeafScanIllustration({ shouldReduceMotion }) {
  const sweep = shouldReduceMotion
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.5 },
      };
  const leaf = shouldReduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, scale: 0.92 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <div className="relative">
      <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-200 via-lime-100 to-amber-100 blur-3xl opacity-90" />
      <div className="relative mx-auto max-w-[540px] rounded-[2rem] border border-emerald-200/80 bg-white/70 p-5 shadow-[0_30px_80px_rgba(11,77,45,0.12)] backdrop-blur-xl">
        <svg
          viewBox="0 0 320 320"
          className="w-full max-w-sm mx-auto"
          role="img"
          aria-label="Illustration of a leaf being scanned by AI"
        >
          <circle cx="160" cy="160" r="140" fill="rgba(236, 253, 245, 0.9)" />
          <motion.path
            {...leaf}
            d="M160 60c60 0 96 44 96 96 0 66-44 104-96 104S64 222 64 156c0-52 36-96 96-96Z"
            fill="rgba(255,255,255,0.96)"
            stroke="rgba(15, 118, 110, 0.25)"
            strokeWidth="1.5"
          />
          <motion.path
            {...leaf}
            d="M160 88v144M160 88c-36 20-52 52-52 84M160 88c36 20 52 52 52 84"
            fill="none"
            stroke="rgba(15, 118, 110, 0.7)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.line
            {...sweep}
            x1="70" y1="120" x2="250" y2="120"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <motion.line
            {...sweep}
            x1="70" y1="200" x2="250" y2="200"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: 'Weather', value: '24°C' },
            { label: 'Soil', value: 'Good' },
            { label: 'Price', value: '₹1.8k' },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-emerald-100 bg-emerald-50/80 px-3 py-2 text-center">
              <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{item.label}</div>
              <div className="mt-1 text-sm font-semibold text-slate-800">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LandingHero({ onEnterApp }) {
  const shouldReduceMotion = useReducedMotion();
  const container = staggerContainer(shouldReduceMotion, 0.09);
  const item = fadeRise(shouldReduceMotion);
  const primaryCta = pressOnly(shouldReduceMotion);

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute left-0 top-16 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <div>
            <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-emerald-800 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              AI tools for smarter farming
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display font-bold leading-tight text-slate-900"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.04em' }}
            >
              Your farm, guided by AI in the language you already use.
            </motion.h1>

            <motion.p variants={item} className="mt-5 max-w-[36rem] text-lg leading-8 text-slate-600">
              Capture crop issues, check mandi prices, and get weather and field insights in Hindi or English — all in one practical assistant.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                {...primaryCta}
                onClick={onEnterApp}
                className="px-6 py-3 rounded-lg bg-emerald-700 text-white font-semibold shadow-lg shadow-emerald-700/15 hover:bg-emerald-800 hover:shadow-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-focus min-h-11"
              >
                Open the App
              </motion.button>
              <a
                href="#proof"
                className="px-6 py-3 rounded-lg border border-emerald-700/30 bg-white/80 text-emerald-800 font-semibold hover:border-emerald-700/50 hover:bg-white transition-colors duration-200 min-h-11 flex items-center"
              >
                See How It Works
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600">
              {['5 tools', 'Bilingual', 'Field-ready insights'].map((itemText) => (
                <div key={itemText} className="rounded-full border border-slate-200 bg-white/70 px-3 py-1.5">
                  {itemText}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={item}>
            <LeafScanIllustration shouldReduceMotion={shouldReduceMotion} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
