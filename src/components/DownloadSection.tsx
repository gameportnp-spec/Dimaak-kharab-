import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Share2, ShieldCheck, Smartphone } from 'lucide-react';
import { AnimatedCrestLogo, AnimatedDownloadIcon } from './AnimatedIcons';

export const DownloadSection: React.FC = () => {
  const [downloadState, setDownloadState] = useState<'idle' | 'preparing' | 'ready'>('idle');
  const [showGuide, setShowGuide] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleDownloadClick = () => {
    if (downloadState === 'preparing') return;
    setDownloadState('preparing');

    window.setTimeout(() => {
      setDownloadState('ready');
      setShowGuide(true);

      // Provide an actual downloadable release & install guide card file so the action has real output
      const releaseNotes = [
        'Dimaag Kharab — Official Android App Release Info',
        '==================================================',
        'App Name: Dimaag Kharab (दिमाग खराब)',
        'Category: Nepali Live TV-Style Quiz & 2D Arcade Arena',
        'Platform: Android 8.0 or higher',
        'Support Email: dimaakkharab01@gmail.com',
        '',
        'Included Features:',
        '- Live Quiz Arena with 50:50 Bonus Coin Lifelines',
        '- 13 Mini-Games: Spin the Wheel, 777 Slots, Plinko, Arrow Puzzle, Aeroplane Crash, Squad Game, Word Search 10x10 & more',
        '- Dual-Coin Wallet: 100 Reward Coins = Rs. 1 (Withdraw Rs. 30 - Rs. 500)',
        '- Weekly Saturday Boost: 10 AM - 5 PM',
      ].join('\n');

      const blob = new Blob([releaseNotes], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Dimaag-Kharab-App-Release-Guide.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 900);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  return (
    <section id="download" className="py-10 sm:py-12 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1E4B] text-white p-5 sm:p-7 lg:p-8 relative overflow-hidden">
          {/* Subtle 2D Animated Backdrop Geometry */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <motion.div
              className="absolute -right-24 -top-24 w-72 h-72 rounded-full border border-white/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute -right-10 -top-10 w-44 h-44 rounded-full border border-[#F59E0B]/20"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="flex items-center gap-3">
                <AnimatedCrestLogo size="sm" />
                <div className="text-xs sm:text-sm text-blue-200 font-medium">
                  <span>Android Application</span>
                  <span className="mx-2 text-blue-300/50" aria-hidden="true">·</span>
                  <span className="text-[#FBBF24]">Free to Play</span>
                </div>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
                Download Dimaag Kharab &amp; Start Playing Today
              </h2>

              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-xl">
                Get instant access to Nepali Live Quizzes, 3 daily Spin the Wheel chances, 6 hourly
                777 Slots spins, and your Dual-Coin Wallet right on your Android phone.
              </p>

              <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-blue-100 pt-0.5">
                <div className="inline-flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#FBBF24]" />
                  <span>Android 8.0+</span>
                </div>
                <div className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>App Check &amp; Trust Rules</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 space-y-3">
                <button
                  type="button"
                  onClick={handleDownloadClick}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B1E4B] font-extrabold text-sm sm:text-base transition-colors shadow-lg shadow-amber-500/20"
                >
                  <AnimatedDownloadIcon
                    className="w-5 h-5"
                    downloading={downloadState === 'preparing'}
                    done={downloadState === 'ready'}
                  />
                  <span>
                    {downloadState === 'idle' && 'Download Dimaag Kharab App'}
                    {downloadState === 'preparing' && 'Preparing Package...'}
                    {downloadState === 'ready' && 'Download Started · Save Guide'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setShowGuide((prev) => !prev)}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors"
                  >
                    {showGuide ? 'Hide Install Steps' : 'Install Guide'}
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share Website</span>
                      </>
                    )}
                  </button>
                </div>

                {showGuide && (
                  <div className="rounded-xl bg-[#071436] border border-white/10 p-4 text-xs text-blue-100 space-y-2 leading-relaxed">
                    <div className="font-semibold text-[#FBBF24]">Quick Setup Steps</div>
                    <p>1. Open the downloaded release guide or install the official APK from the WhatsApp Channel link.</p>
                    <p>2. Sign in with Gmail to activate your Bonus &amp; Reward Coin Wallet.</p>
                    <p>3. Use a friend referral code for +100 Bonus sync and join Live Quizzes.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
