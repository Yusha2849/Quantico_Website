import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Phone } from 'lucide-react';
import { navigateTo } from '../utils/router';

export interface HeroSlideCta {
  label: string;
  action: 'quote' | 'navigate' | 'scroll' | 'tel' | 'whatsapp';
  href?: string;
  quoteService?: string;
  targetId?: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headlinePrefix: string;
  headlineHighlight?: string;
  description: string;
  metaNote?: string;
  image: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  primaryCta: HeroSlideCta;
  secondaryCta?: HeroSlideCta;
}

interface PageHeroCarouselProps {
  slides: HeroSlide[];
  ariaLabel: string;
  onOpenQuoteModal?: (service?: string) => void;
  autoPlayIntervalMs?: number;
}

export function PageHeroCarousel({
  slides,
  ariaLabel,
  onOpenQuoteModal,
  autoPlayIntervalMs = 6500,
}: PageHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      if (slideCount === 0) return;
      const normalized = ((index % slideCount) + slideCount) % slideCount;
      setActiveIndex(normalized);
    },
    [slideCount]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (slideCount <= 1 || isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, autoPlayIntervalMs);

    return () => window.clearInterval(timer);
  }, [slideCount, isPaused, autoPlayIntervalMs]);

  const handleCtaAction = (cta: HeroSlideCta) => {
    if (cta.action === 'quote') {
      if (onOpenQuoteModal) {
        onOpenQuoteModal(cta.quoteService);
      } else {
        navigateTo('/contact');
      }
      return;
    }

    if (cta.action === 'navigate' && cta.href) {
      navigateTo(cta.href);
      return;
    }

    if (cta.action === 'scroll' && cta.targetId) {
      const el = document.getElementById(cta.targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const renderCtaButton = (cta: HeroSlideCta, variant: 'primary' | 'secondary') => {
    const baseClasses =
      variant === 'primary'
        ? 'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#00b8e6] hover:bg-[#14d0fa] text-[#051836] font-bold text-sm shadow-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
        : 'inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/55 bg-[#051836]/55 hover:bg-[#051836]/85 text-white font-semibold text-sm backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14d0fa]';

    const icon =
      cta.action === 'tel' ? (
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
      ) : cta.action === 'whatsapp' ? (
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      ) : (
        <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      );

    if ((cta.action === 'tel' || cta.action === 'whatsapp') && cta.href) {
      return (
        <a
          href={cta.href}
          target={cta.action === 'whatsapp' ? '_blank' : undefined}
          rel={cta.action === 'whatsapp' ? 'noopener noreferrer' : undefined}
          className={baseClasses}
        >
          {icon}
          <span>{cta.label}</span>
        </a>
      );
    }

    return (
      <button type="button" onClick={() => handleCtaAction(cta)} className={baseClasses}>
        <span>{cta.label}</span>
        {icon}
      </button>
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX === 'number') {
      const delta = endX - touchStartX.current;
      if (delta > 48) handlePrev();
      if (delta < -48) handleNext();
    }
    touchStartX.current = null;
  };

  if (slideCount === 0) return null;

  const activeSlide = slides[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-[#051836] text-white min-h-[480px] sm:min-h-[520px] lg:min-h-[560px] flex items-center"
    >
      {/* Background Slides Crossfade Layer */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none -z-10'
              }`}
            >
              <img
                src={slide.image.src}
                alt={slide.image.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-1000 ease-out motion-reduce:transition-none ${
                  slide.image.objectPosition || 'object-center'
                } ${isCurrent ? 'scale-100' : 'scale-[1.03]'}`}
              />
            </div>
          );
        })}

        {/* Responsive Dark Contrast Overlays (Stronger on mobile for clean readability) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#051836]/95 via-[#082452]/85 to-[#051836]/55 md:from-[#051836]/95 md:via-[#082452]/80 md:to-[#051836]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051836]/90 via-[#051836]/20 to-[#051836]/35" />
      </div>

      {/* Desktop Side Arrow Controls */}
      {slideCount > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hidden md:flex items-center justify-center absolute left-4 xl:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#051836]/65 hover:bg-[#0e4da4] text-white border border-white/25 backdrop-blur-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14d0fa]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="hidden md:flex items-center justify-center absolute right-4 xl:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#051836]/65 hover:bg-[#0e4da4] text-white border border-white/25 backdrop-blur-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14d0fa]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Active Slide Content */}
      <div
        aria-live="polite"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-16 lg:px-20 pt-10 pb-20 sm:py-16 lg:py-20 w-full"
      >
        <div key={activeSlide.id} className="max-w-2xl space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-[#14d0fa] shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#14d0fa]">
              {activeSlide.kicker}
            </p>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-balance">
            {activeSlide.headlinePrefix}
            {activeSlide.headlineHighlight && (
              <>
                {' '}
                <span className="text-[#14d0fa]">{activeSlide.headlineHighlight}</span>
              </>
            )}
          </h1>

          <p className="text-sm sm:text-lg text-slate-100 leading-relaxed max-w-xl">
            {activeSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
            {renderCtaButton(activeSlide.primaryCta, 'primary')}
            {activeSlide.secondaryCta && renderCtaButton(activeSlide.secondaryCta, 'secondary')}
          </div>

          {activeSlide.metaNote && (
            <p className="text-xs sm:text-sm font-medium text-slate-200 pt-1">
              {activeSlide.metaNote}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Slide Indicators + Mobile Prev/Next Controls */}
      {slideCount > 1 && (
        <div className="absolute inset-x-0 bottom-4 sm:bottom-6 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 lg:px-20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose a hero slide">
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.headlinePrefix}${
                      slide.headlineHighlight ? ` ${slide.headlineHighlight}` : ''
                    }`}
                    onClick={() => goToSlide(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14d0fa] ${
                      isSelected
                        ? 'w-9 bg-[#14d0fa]'
                        : 'w-2.5 bg-white/45 hover:bg-white/80'
                    }`}
                  />
                );
              })}
              <span className="ml-2 text-xs font-semibold text-slate-200 tabular-nums">
                0{activeIndex + 1} / 0{slideCount}
              </span>
            </div>

            {/* Mobile-only compact arrow buttons so arrows never cover hero copy */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#051836]/80 hover:bg-[#0e4da4] text-white border border-white/30 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#051836]/80 hover:bg-[#0e4da4] text-white border border-white/30 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
