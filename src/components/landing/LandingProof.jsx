import { motion, useReducedMotion } from 'framer-motion';
import { fadeRise, staggerContainer, viewport } from '../../motion/variants';

const PARTNERS = ['Google Gemini', 'OpenWeatherMap', 'data.gov.in Mandi Data'];
const METRICS = [
  { value: '5', label: 'Core tools' },
  { value: '24/7', label: 'Field support' },
  { value: '2', label: 'Languages' },
];

export default function LandingProof({ onEnterApp }) {
  const shouldReduceMotion = useReducedMotion();
  const container = staggerContainer(shouldReduceMotion);
  const item = fadeRise(shouldReduceMotion);

  return (
    <section id="proof" className="border-y border-slate-200 bg-slate-50/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={item}
          className="text-center"
        >
          <p className="text-sm font-medium tracking-[0.18em] text-slate-500 uppercase">
            Grounded in real data
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-700">
            {PARTNERS.map((name, i) => (
              <span key={name} className="flex items-center gap-8">
                <span className="text-lg font-display font-semibold text-slate-800">{name}</span>
                {i < PARTNERS.length - 1 && (
                  <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
                )}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={container}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {METRICS.map(({ value, label }) => (
            <motion.div
              key={label}
              variants={item}
              className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-center shadow-sm"
            >
              <div className="font-display text-4xl font-bold text-emerald-700">{value}</div>
              <div className="mt-2 text-sm text-slate-600">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={container}
          className="mt-16"
        >
          <motion.p variants={item} className="text-center text-sm text-slate-500 mb-6">
            Farmer testimonials — add yours after your first pilot users
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[1, 2].map((n) => (
              <motion.div
                key={n}
                variants={item}
                className="rounded-[1.5rem] border border-dashed border-slate-300 bg-white/60 p-6 text-slate-600"
              >
                <p className="italic text-sm leading-7">
                  “Add a real quote from a farmer or pilot user here once your first feedback is collected.”
                </p>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                  [Name, district/state]
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={item}
          className="mt-16 text-center"
        >
          <button
            onClick={() => onEnterApp('dashboard')}
            className="px-7 py-3.5 rounded-lg bg-emerald-700 text-white font-semibold shadow-lg shadow-emerald-700/15 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-focus transition-colors duration-200 min-h-11"
          >
            Open AGRI-VERSE
          </button>
        </motion.div>
      </div>
    </section>
  );
}
