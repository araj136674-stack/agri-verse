import { t } from '../i18n';
import { ScanLine, Sprout, MessageCircle, CloudSun, BadgeIndianRupee, ArrowRight } from 'lucide-react';

const CARDS = [
  {
    id: 'disease',
    icon: ScanLine,
    titleKey: 'diseaseDetector',
    descKey: 'diseaseDesc',
    accent: 'var(--color-accent)',
  },
  {
    id: 'soil',
    icon: Sprout,
    titleKey: 'soilAssistant',
    descKey: 'soilDesc',
    accent: 'var(--color-warning)',
  },
  {
    id: 'chatbot',
    icon: MessageCircle,
    titleKey: 'chatbot',
    descKey: 'chatbotDesc',
    accent: 'var(--color-info)',
  },
  {
    id: 'weather',
    icon: CloudSun,
    titleKey: 'weather',
    descKey: 'weatherDesc',
    accent: 'var(--color-success)',
  },
  {
    id: 'mandi',
    icon: BadgeIndianRupee,
    titleKey: 'mandiPrices',
    descKey: 'mandiDesc',
    accent: 'var(--color-error)',
  },
];

export default function Dashboard({ lang, onNavigate }) {
  return (
    <div className="space-y-6">
      {/* Hero section */}
      <div className="pt-4 pb-2">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--color-accent)' }}>Farm tools</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.03em', color: 'var(--color-ink)' }}>
          {t(lang, 'dashboard')}
        </h2>
        <p className="text-base" style={{ color: 'var(--color-ink-2)' }}>
          {t(lang, 'tagline')}
        </p>
      </div>

      {/* Feature cards - Bento Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => onNavigate?.(card.id)}
              className="group p-5 rounded-xl text-left transition-all duration-200 hover:-translate-y-1 focus:outline-none"
              style={{
                background: 'rgba(255,255,255,0.82)',
                border: '1px solid var(--color-rule)',
                boxShadow: '0 10px 30px rgba(35, 88, 53, 0.06)',
              }}
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: card.accent, color: 'white' }}>
                  <Icon size={21} strokeWidth={2} aria-hidden="true" />
                </div>
                <ArrowRight size={18} className="mt-1 opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
                {t(lang, card.titleKey)}
              </h3>
              <p className="text-sm leading-6" style={{ color: 'var(--color-ink-2)' }}>
                {t(lang, card.descKey)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Info banner */}
      <div className="p-4 rounded-xl text-center" style={{ background: 'var(--color-paper-2)', border: '1px solid var(--color-rule)' }}>
        <p className="font-medium" style={{ color: 'var(--color-accent)' }}>Built for Indian Farmers</p>
        <p className="text-sm mt-1" style={{ color: 'var(--color-ink-2)' }}>Lightweight · Mobile-First · Works Offline-First</p>
      </div>
    </div>
  );
}