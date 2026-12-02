import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { HERO_SLIDES } from '../data/appData';
import { AnimatedCrestLogo, AnimatedGameIcon, SafeImage } from './AnimatedIcons';

export const HeroSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isHovered) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isHovered]);

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -40 || info.velocity.x < -280) {
      goNext();
    } else if (info.offset.x > 40 || info.velocity.x > 280) {
      goPrev();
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
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  return (
    <section
      id="hero"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Featured Dimaag Kharab highlights slider"
      className="relative overflow-hidden bg-[#0B1E4B] text-white focus-visible:outline-none"
    >
      {/* 2D Cel-Animated Sunburst Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#071538] via-[#0F2761] to-[#173B8F]" />
        <svg
          viewBox="0 0 1200 1200"
          className="absolute -right-40 -top-48 w-[960px] h-[960px] opacity-[0.12] animate-cel-sunburst"
        >
          {Array.from({ length: 18 }).map((_, idx) => {
            const angle = idx * 20;
            return (
              <polygon
                key={idx}
                points="600,600 560,0 640,0"
                fill="#FFFFFF"
                transform={`rotate(${angle} 600 600)`}
              />
            );
          })}
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071538]/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Slide Copy */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="flex items-center gap-3">
              <AnimatedCrestLogo size="sm" />
              <div className="text-xs sm:text-sm text-blue-100/90 font-medium">
                <span>दिमाग खराब</span>
                <span className="mx-1.5 text-blue-300/60" aria-hidden="true">·</span>
                <span className="text-[#FBBF24]">{slide.eyebrow}</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3.5"
              >
                <h1 className="font-display text-[clamp(1.65rem,3vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight text-white text-balance max-w-xl">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-lg">
                  {slide.subtitle}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-4 sm:gap-5">
                  <a
                    href={slide.ctaTarget}
                    className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#F59E0B] text-[#0B1E4B] font-bold text-xs sm:text-sm hover:bg-[#FBBF24] transition-colors shadow-md shadow-amber-500/20 whitespace-nowrap shrink-0"
                  >
                    {slide.ctaLabel}
                  </a>

                  <div className="flex items-center gap-4 text-xs sm:text-sm">
                    <div>
                      <div className="text-[11px] text-blue-200/80">{slide.highlightLabel}</div>
                      <div className="font-mono font-bold text-white tabular-nums">
                        {slide.highlightValue}
                      </div>
                    </div>
                    <div className="h-7 w-px bg-white/15" aria-hidden="true" />
                    <div>
                      <div className="text-[11px] text-blue-200/80">{slide.secondaryLabel}</div>
                      <div className="font-mono font-bold text-[#FBBF24] tabular-nums">
                        {slide.secondaryValue}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Clean Visual Progress Indicator (No Slider Buttons) */}
            <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1" aria-label={`Slide ${activeIndex + 1} of ${HERO_SLIDES.length}`}>
                {HERO_SLIDES.map((s, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <span
                      key={s.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active ? 'w-6 bg-[#F59E0B]' : 'w-1.5 bg-white/30'
                      }`}
                    />
                  );
                })}
                <span className="ml-2 font-mono text-[11px] text-blue-200 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
                </span>
              </div>
              <span className="text-[11px] text-blue-200/80">Swipe image to slide</span>
            </div>
          </div>

          {/* Right Column: Swipeable Compact 2D Animated Phone Stage */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="lg:col-span-5 flex items-center justify-center relative min-h-[290px] sm:min-h-[330px] select-none"
          >
            {/* Floating 2D Animated Game Prop Badges */}
            <motion.div
              className="hidden sm:flex absolute left-3 top-4 z-20 items-center gap-2 bg-white text-[#0B1E4B] px-3 py-2 rounded-xl shadow-lg border border-slate-200 pointer-events-none"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <AnimatedGameIcon type="wheel" className="w-6 h-6" />
              <div className="text-left">
                <div className="text-[11px] font-bold leading-tight">Spin &amp; Win</div>
                <div className="text-[10px] font-mono text-amber-700 font-semibold">5,000 Big Win</div>
              </div>
            </motion.div>

            <motion.div
              className="hidden sm:flex absolute right-2 bottom-6 z-20 items-center gap-2 bg-white text-[#0B1E4B] px-3 py-2 rounded-xl shadow-lg border border-slate-200 pointer-events-none"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            >
              <AnimatedGameIcon type="quiz" className="w-6 h-6" />
              <div className="text-left">
                <div className="text-[11px] font-bold leading-tight">Live Quiz</div>
                <div className="text-[10px] font-mono text-blue-700 font-semibold">50:50 Lifelines</div>
              </div>
            </motion.div>

            {/* Swipe/Drag Animated 2D Phone Frame */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={slide.screenshot}
                custom={direction}
                initial={{ opacity: 0, x: direction * 42, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -42, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                whileDrag={{ scale: 0.98 }}
                className="relative z-10 w-[165px] sm:w-[195px] rounded-[1.8rem] bg-[#07112B] p-2 shadow-[0_22px_45px_rgba(3,9,28,0.6)] border-2 border-white/20 cursor-grab active:cursor-grabbing"
              >
                <div className="rounded-[1.4rem] overflow-hidden bg-[#0B1E4B] aspect-[9/19.5] pointer-events-none">
                  <SafeImage
                    src={slide.screenshot}
                    alt={slide.screenshotAlt}
                    fallbackTitle={slide.title}
                    draggable={false}
                    className="w-full h-full object-cover object-top select-none"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
