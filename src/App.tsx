import { MotionConfig } from 'motion/react';
import { TopBar } from './components/TopBar';
import { HeroSlider } from './components/HeroSlider';
import { AppInfoSection } from './components/AppInfoSection';
import { WhatsAppSection } from './components/WhatsAppSection';
import { ScreenshotsShowcase } from './components/ScreenshotsShowcase';
import { DownloadSection } from './components/DownloadSection';
import { AboutAndSupportSection } from './components/AboutAndSupportSection';
import { SUPPORT_EMAIL } from './data/appData';
import { AnimatedCrestLogo } from './components/AnimatedIcons';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#F6F8FC] text-[#0F172A]">
        <TopBar />

        <main className="flex-1">
          <HeroSlider />
          <AppInfoSection />
          <WhatsAppSection />
          <ScreenshotsShowcase />
          <DownloadSection />
          <AboutAndSupportSection />
        </main>

        <footer className="bg-[#0B1E4B] text-blue-100 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AnimatedCrestLogo size="sm" />
              <div className="text-sm">
                <span className="font-display font-bold text-white">Dimaag Kharab</span>
                <span className="mx-2 text-blue-300/50" aria-hidden="true">·</span>
                <span className="text-blue-200/80">Nepali Live Quiz &amp; 2D Arcade Arena</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-blue-200/80">
              <a href="#app-info" className="hover:text-white transition-colors">
                App Info
              </a>
              <a href="#whatsapp" className="hover:text-white transition-colors">
                WhatsApp Channel
              </a>
              <a href="#screenshots" className="hover:text-white transition-colors">
                Screenshots
              </a>
              <a href="#download" className="hover:text-white transition-colors">
                Download
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-mono text-[#FBBF24] hover:text-white transition-colors"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
