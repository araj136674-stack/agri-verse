import { motion, useReducedMotion } from 'framer-motion';
import { Leaf, Sprout, MessageCircle, CloudSun, IndianRupee, Languages } from 'lucide-react';
import { fadeRise, staggerContainer, liftOnHover, viewport } from '../../motion/variants';

const TILES = [
  {
    id: 'disease',
    icon: Leaf,
    title: 'Crop Disease Detector',
    desc: 'Photograph a leaf and get the disease, its severity, and treatment guidance tailored to your crop.',
    accent: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
    big: true,
  },
  {
    id: 'soil',
    icon: Sprout,
    title: 'Soil Assistant',
    desc: 'Review soil health signals and recommended crop choices for better field planning.',
    accent: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  },
  {
    id: 'weather',
    icon: CloudSun,
    title: 'Weather & Alerts',
    desc: 'Track live conditions, a 5-day forecast, and crop-specific alerts in your region.',
    accent: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
  },
  {
    id: 'chatbot',
    icon: MessageCircle,
    title: 'AI Farming Chatbot',
    desc: 'Ask any farming question by text or voice, in Hindi or English, without switching apps.',
    accent: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
  },
  {
    id: 'mandi',
    icon: IndianRupee,
    title: 'Mandi Price Checker',
    desc: "Today's market prices for your crop, grouped by state and mandi for fast decisions.",
    accent: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
  },
  {
    id: 'bilingual',
    icon: Languages,
    title: 'Built Bilingual',
    desc: 'Every tool is designed for Hindi and English, with a smooth mobile-first experience.',
    accent: 'linear-gradient(135deg, #16a34a 0%, #4ade80 100%)',
  },
];

function Tile({ tile, shouldReduceMotion, onEnterApp }) {
  const item = fadeRise(shouldReduceMotion);
  const hover = liftOnHover(shouldReduceMotion);
  const Icon = tile.icon;

  return (
    <motion.button
      variants={item}
      {...hover}
      onClick={() => onEnterApp(tile.id === 'bilingual' ? 'dashboard' : tile.id)}
      className={`group relative overflow-hidden text-left rounded-[1.75rem] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_40px_rgba(15,23,42,0.04)] hover:shadow-[0_26px_50px_rgba(15,23,42,0.08)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-focus ${
        tile.big ? 'sm:col-span-2 sm:row-span-2 flex flex-col justify-between' : ''
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1" style={{ background: tile.accent }} />
      <div>
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
          style={{ background: tile.accent }}
        >
          <Icon size={20} strokeWidth={2} />
        </div>
        <h3 className={`font-display font-semibold text-slate-900 ${tile.big ? 'text-2xl' : 'text-lg'}`}>
          {tile.title}
        </h3>
        <p className={`mt-2 text-slate-600 ${tile.big ? 'max-w-sm text-base' : 'text-sm'}`}>
          {tile.desc}
        </p>
      </div>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors duration-200">
        Try it <span aria-hidden="true">→</span>
      </span>
    </motion.button>
  );
}

export default function LandingFeatures({ onEnterApp }) {
  const shouldReduceMotion = useReducedMotion();
  const container = staggerContainer(shouldReduceMotion);

  return (
    <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeRise(shouldReduceMotion)}
        className="max-w-[36rem] mb-12"
      >
        <h2 className="font-display font-bold text-slate-900 text-3xl sm:text-4xl">
          Five tools, one field visit
        </h2>
        <p className="mt-3 text-lg leading-8 text-slate-600">
          Everything is designed to run from a single phone, with clean monitoring and practical guidance for real farm decisions.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={container}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-flow-row-dense gap-4"
      >
        {TILES.map((tile) => (
          <Tile key={tile.id} tile={tile} shouldReduceMotion={shouldReduceMotion} onEnterApp={onEnterApp} />
        ))}
      </motion.div>
    </section>
  );
}
