import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { CheckCircle2, Maximize2, X } from 'lucide-react';
import { GAME_MODES, SCREENSHOTS, type ScreenshotItem } from '../data/appData';
import { AnimatedGameIcon, SafeImage } from './AnimatedIcons';

type FilterCategory = 'all' | ScreenshotItem['category'];

export const ScreenshotsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(SCREENSHOTS[0].id);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [isHoveringSlider, setIsHoveringSlider] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeGameId, setActiveGameId] = useState<string>(GAME_MODES[0].id);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  const filteredScreens =
    filter === 'all'
      ? SCREENSHOTS
      : SCREENSHOTS.filter((item) => item.category === filter);

  const currentScreen =
    filteredScreens.find((s) => s.id === selectedId) || filteredScreens[0] || SCREENSHOTS[0];

  const currentIndex = filteredScreens.findIndex((s) => s.id === currentScreen.id);

  useEffect(() => {
    if (isHoveringSlider || lightboxOpen || filteredScreens.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideDir(1);
      setSelectedId((prevId) => {
        const idx = filteredScreens.findIndex((s) => s.id === prevId);
        const nextIdx = idx >= 0 ? (idx + 1) % filteredScreens.length : 0;
        return filteredScreens[nextIdx].id;
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isHoveringSlider, lightboxOpen, filteredScreens]);

  const handleFilterChange = (nextFilter: FilterCategory) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? SCREENSHOTS
        : SCREENSHOTS.filter((item) => item.category === nextFilter);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const stepScreen = (dir: -1 | 1) => {
    if (filteredScreens.length === 0) return;
    setSlideDir(dir);
    const nextIdx = (currentIndex + dir + filteredScreens.length) % filteredScreens.length;
    setSelectedId(filteredScreens[nextIdx].id);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 10) {
      didDragRef.current = true;
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 150);
    }
    if (info.offset.x < -36 || info.velocity.x < -260) {
      stepScreen(1);
    } else if (info.offset.x > 36 || info.velocity.x > 260) {
      stepScreen(-1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      didDragRef.current = true;
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 150);
      if (dx < 0) stepScreen(1);
      else stepScreen(-1);
    }
  };

  const activeGame = GAME_MODES.find((g) => g.id === activeGameId) || GAME_MODES[0];

  const categories: { key: FilterCategory; label: string }[] = [
    { key: 'all', label: `All Screens (${SCREENSHOTS.length})` },
    { key: 'quiz', label: 'Quiz & Home' },
    { key: 'arcade', label: '2D Arcade' },
    { key: 'wallet', label: 'Wallet & Rank' },
    { key: 'profile', label: 'Profile & Rules' },
  ];

  return (
    <section id="screenshots" className="py-10 sm:py-12 bg-[#F6F8FC] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold text-[#1D4ED8]">
              App Details &amp; Automatic Screenshot Slider
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1E4B] text-balance">
              Explore Every Screen Inside Dimaag Kharab
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Screenshots advance automatically or swipe directly on the phone preview to inspect
              its interface, coin mechanics, and 2D rules.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-xl self-start max-w-full"
            role="tablist"
            aria-label="Filter app screenshots"
          >
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={filter === cat.key}
                onClick={() => handleFilterChange(cat.key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  filter === cat.key
                    ? 'bg-white text-[#0B1E4B] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1E4B]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Automatic Screenshot Slider Inspector */}
        <div
          onMouseEnter={() => setIsHoveringSlider(true)}
          onMouseLeave={() => setIsHoveringSlider(false)}
          className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
        >
          {/* Swipeable Device Preview (No Slider Buttons) */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="lg:col-span-5 flex flex-col items-center gap-3 select-none"
          >
            <div className="relative group">
              <AnimatePresence mode="wait" custom={slideDir}>
                <motion.div
                  key={currentScreen.id}
                  custom={slideDir}
                  initial={{ opacity: 0, x: slideDir * 36, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: slideDir * -36, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleDragEnd}
                  whileDrag={{ scale: 0.98 }}
                  onClick={() => {
                    if (!didDragRef.current) setLightboxOpen(true);
                  }}
                  className="w-[175px] sm:w-[205px] rounded-[1.85rem] bg-[#0B1E4B] p-2 shadow-lg border border-slate-300 cursor-grab active:cursor-grabbing"
                >
                  <div className="block w-full rounded-[1.45rem] overflow-hidden aspect-[9/19.5] bg-slate-900 relative">
                    <SafeImage
                      src={currentScreen.image}
                      alt={currentScreen.title}
                      fallbackTitle={currentScreen.title}
                      draggable={false}
                      className="w-full h-full object-cover object-top pointer-events-none select-none"
                    />
                    <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0B1E4B]/85 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean Visual Progress Indicator (No Slider Buttons) */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-1.5" aria-label={`Screenshot ${currentIndex + 1} of ${filteredScreens.length}`}>
                {filteredScreens.map((screen) => {
                  const active = screen.id === currentScreen.id;
                  return (
                    <span
                      key={screen.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active ? 'w-6 bg-[#1D4ED8]' : 'w-1.5 bg-slate-300'
                      }`}
                    />
                  );
                })}
              </div>
              <div className="text-[11px] text-slate-500 font-medium">
                <span className="font-mono font-semibold text-[#0B1E4B] tabular-nums">
                  {currentIndex + 1} / {filteredScreens.length}
                </span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>Swipe image to slide · Tap to zoom</span>
              </div>
            </div>
          </div>

          {/* Screenshot-Matched Details */}
          <div className="lg:col-span-7 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="text-[#1D4ED8] font-semibold">{currentScreen.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{currentScreen.screenName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isHoveringSlider ? 'Paused on hover' : 'Auto-sliding'}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1E4B]">
                  {currentScreen.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {currentScreen.summary}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {currentScreen.keyHighlights.map((hl) => (
                    <div
                      key={hl.label}
                      className="rounded-xl bg-[#F6F8FC] border border-slate-200 p-3"
                    >
                      <div className="text-[11px] text-slate-500">{hl.label}</div>
                      <div className="font-mono text-xs sm:text-sm font-bold text-[#0B1E4B] mt-0.5 tabular-nums">
                        {hl.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-1">
                  <div className="text-xs font-semibold text-slate-500">
                    What is inside this screen
                  </div>
                  <ul className="space-y-2.5">
                    {currentScreen.details.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-1" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* All 10 Screenshots Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {filteredScreens.map((screen) => {
            const isSelected = screen.id === currentScreen.id;
            return (
              <motion.button
                key={screen.id}
                type="button"
                onClick={() => setSelectedId(screen.id)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className={`text-left rounded-2xl p-2.5 border transition-colors bg-white ${
                  isSelected
                    ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="rounded-xl overflow-hidden bg-slate-900 aspect-[9/17] mb-2.5">
                  <SafeImage
                    src={screen.image}
                    alt={screen.title}
                    fallbackTitle={screen.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="px-1">
                  <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {String(screen.index).padStart(2, '0')} · {screen.categoryLabel}
                  </div>
                  <div className="text-xs font-bold text-[#0B1E4B] truncate mt-0.5">
                    {screen.title}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive 2D Games & Modes Directory (From Screenshots 3, 4, 5, 6) */}
        <div className="pt-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-[#1D4ED8]">
                Included Mini-Games &amp; Quiz Modes
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1E4B] mt-1">
                13 Live Quiz &amp; 2D Arcade Experiences
              </h3>
            </div>
            <div className="text-sm text-slate-600">
              Selected: <span className="font-semibold text-[#0B1E4B]">{activeGame.name}</span> —{' '}
              <span className="text-slate-500">{activeGame.ruleNote}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GAME_MODES.map((mode) => {
              const selected = mode.id === activeGame.id;
              return (
                <motion.button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveGameId(mode.id)}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16 }}
                  className={`text-left rounded-2xl p-5 border bg-white transition-colors flex flex-col gap-3 ${
                    selected
                      ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/15'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${mode.tint}`}>
                      <AnimatedGameIcon type={mode.iconType} className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-500">
                      {mode.tag}
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-bold text-base text-[#0B1E4B]">
                      {mode.name}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {mode.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Inspecting Full Screenshot */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#07112B]/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-white rounded-3xl p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 px-1">
                <div>
                  <div className="text-xs font-mono text-slate-500">{currentScreen.screenName}</div>
                  <div className="font-display font-bold text-base text-[#0B1E4B]">
                    {currentScreen.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close screenshot preview"
                  className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 inline-flex items-center justify-center text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="rounded-2xl overflow-hidden bg-slate-950 max-h-[75vh] flex items-center justify-center">
                <SafeImage
                  src={currentScreen.image}
                  alt={currentScreen.title}
                  fallbackTitle={currentScreen.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
