/* Hallmark · macrostructure: Bento Grid · genre: editorial · theme: Garden (shared, locked)
 * nav: N1b · footer: Ft1 · hero: H2 Split Diptych + H9 illustration centerpiece
 * differs from app shell (Workbench · N5 · Ft5) on: macrostructure, nav, footer
 */
import LandingNav from './LandingNav';
import LandingHero from './LandingHero';
import LandingFeatures from './LandingFeatures';
import LandingProof from './LandingProof';
import LandingFooter from './LandingFooter';

/**
 * onEnterApp(featureId?) — bubbles up to App.jsx, which flips the top-level
 * view to 'app' and (optionally) deep-links straight into the requested tool.
 */
export default function LandingPage({ lang, onToggleLang, onEnterApp }) {
  return (
    <div className="min-h-screen bg-paper">
      <LandingNav lang={lang} onToggleLang={onToggleLang} onEnterApp={() => onEnterApp()} />
      <main>
        <LandingHero onEnterApp={onEnterApp} />
        <LandingFeatures onEnterApp={onEnterApp} />
        <LandingProof onEnterApp={onEnterApp} />
      </main>
      <LandingFooter lang={lang} onToggleLang={onToggleLang} />
    </div>
  );
}
