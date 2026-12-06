/* Hallmark · genre: editorial · macrostructure: Workbench · theme: Garden · nav: N5 · footer: Ft5
 * App shell (the tool itself). Marketing entry point is components/landing/LandingPage.jsx
 * (macrostructure: Bento Grid · nav: N1b · footer: Ft1) — see design.md § Per-page allowances. */

import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ScanLine,
  Sprout,
  MessageCircle,
  CloudSun,
  BadgeIndianRupee,
  Languages,
} from 'lucide-react';
import { CONFIG, checkConfig, MISSING_KEYS } from './config';
import { t } from './i18n';
import Dashboard from './components/Dashboard';
import DiseaseDetector from './components/DiseaseDetector';
import SoilAssistant from './components/SoilAssistant';
import Chatbot from './components/Chatbot';
import WeatherPanel from './components/WeatherPanel';
import MandiPrices from './components/MandiPrices';
import LandingPage from './components/landing/LandingPage';
import './index.css';

const FEATURES = [
  { id: 'dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
  { id: 'disease', labelKey: 'diseaseDetector', icon: ScanLine },
  { id: 'soil', labelKey: 'soilAssistant', icon: Sprout },
  { id: 'chatbot', labelKey: 'chatbot', icon: MessageCircle },
  { id: 'weather', labelKey: 'weather', icon: CloudSun },
  { id: 'mandi', labelKey: 'mandiPrices', icon: BadgeIndianRupee },
];

function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'app'
  const [lang, setLang] = useState('en');
  const [activeFeature, setActiveFeature] = useState('dashboard');
  const [configChecked, setConfigChecked] = useState(false);
  const [missingKeys, setMissingKeys] = useState([]);

  const toggleLang = () => setLang((l) => (l === 'hi' ? 'en' : 'hi'));

  const enterApp = (featureId) => {
    if (featureId) setActiveFeature(featureId);
    setView('app');
  };

  useEffect(() => {
    setConfigChecked(true);
    setMissingKeys(MISSING_KEYS);
  }, []);

  if (view === 'landing') {
    return <LandingPage lang={lang} onToggleLang={toggleLang} onEnterApp={enterApp} />;
  }

  if (!configChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-paper)' }}>
        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center text-2xl font-bold" style={{ background: 'var(--color-accent)', color: 'var(--color-accent-ink)' }}>AV</div>
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-accent)' }}>AGRI-VERSE</h1>
          <p style={{ color: 'var(--color-ink-2)' }}>Loading...</p>
        </div>
      </div>
    );
  }

  const renderFeature = () => {
    switch (activeFeature) {
      case 'disease': return <DiseaseDetector lang={lang} />;
      case 'soil': return <SoilAssistant lang={lang} />;
      case 'chatbot': return <Chatbot lang={lang} />;
      case 'weather': return <WeatherPanel lang={lang} />;
      case 'mandi': return <MandiPrices lang={lang} />;
      default: return <Dashboard lang={lang} onNavigate={setActiveFeature} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(180deg, var(--color-paper) 0%, #f8f7f1 100%)' }}>
      {/* Header */}
      <header className="sticky top-0 z-30 px-4 py-3 backdrop-blur-xl" style={{ background: 'rgba(248, 249, 245, 0.92)', borderBottom: '1px solid var(--color-rule)' }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            onClick={() => setView('landing')}
            className="flex items-center gap-3 text-left rounded-lg group"
            aria-label="Back to AGRI-VERSE home"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5" style={{ background: 'var(--color-accent)', color: 'var(--color-accent-ink)' }}>AV</div>
            <div>
              <h1 className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>{t(lang, 'appName')}</h1>
              <p className="hidden sm:block text-xs" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'tagline')}</p>
            </div>
          </button>
          <div className="flex items-center gap-2">
            <Languages size={17} style={{ color: 'var(--color-ink-2)' }} aria-hidden="true" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="px-3 py-2 rounded-lg text-sm font-medium focus:outline-none"
              style={{
                background: 'white',
                color: 'var(--color-ink)',
                border: '1px solid var(--color-rule)',
              }}
              aria-label={t(lang, 'language')}
            >
              <option value="en">{t(lang, 'english')}</option>
              <option value="hi">{t(lang, 'hindi')}</option>
            </select>
          </div>
        </div>
      </header>

      {/* Missing keys warning — end-user-facing copy only; raw env var names
          (GEMINI_API_KEY etc.) are a dev-facing detail and stay out of the UI.
          Check the browser console or .env.example for which keys are missing. */}
      {missingKeys.length > 0 && (
        <div className="px-4 py-2 text-center text-sm" style={{ background: 'var(--color-warning)', color: 'var(--color-ink)', borderBottom: '1px solid var(--color-rule)' }}>
          ! {t(lang, 'missingApiKey')} — {t(lang, 'configureKeys')}
        </div>
      )}

      {/* Floating pill nav (N5) */}
      <nav className="sticky top-[65px] z-20 px-4 py-3 backdrop-blur-xl" style={{ background: 'rgba(248, 249, 245, 0.82)' }}>
        <div className="max-w-6xl mx-auto overflow-x-auto pb-1">
          <div className="flex gap-2 min-w-max sm:min-w-0">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              const isActive = activeFeature === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActiveFeature(f.id)}
                  aria-label={t(lang, f.labelKey)}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200"
                  style={{
                    background: isActive ? 'var(--color-accent)' : 'white',
                    color: isActive ? 'var(--color-accent-ink)' : 'var(--color-ink-2)',
                    border: `1px solid ${isActive ? 'var(--color-accent)' : 'var(--color-rule)'}`,
                    boxShadow: isActive ? '0 8px 20px rgba(35, 88, 53, 0.16)' : 'none',
                  }}
                >
                  <Icon size={17} strokeWidth={2} aria-hidden="true" />
                  <span>{t(lang, f.labelKey)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4">
        {renderFeature()}
      </main>

      {/* Footer (Ft5 Statement) */}
      <footer className="p-6 text-center" style={{ borderTop: '1px solid var(--color-rule)', background: 'var(--color-paper-2)' }}>
        <p className="text-sm font-medium" style={{ color: 'var(--color-ink)' }}>AGRI-VERSE</p>
        <p className="text-xs mt-1" style={{ color: 'var(--color-ink-2)' }}>AI-Powered Farming Assistant for Indian Farmers</p>
        <p className="text-xs mt-2" style={{ color: 'var(--color-ink-2)' }}>Lightweight · Mobile-First</p>
      </footer>
    </div>
  );
}

export default App;