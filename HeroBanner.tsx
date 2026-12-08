import React, { useEffect, useState } from 'react';
import { BUSINESS, HERO_SLIDES } from '../data/ohDoughData';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

export function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [curtainLifted, setCurtainLifted] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setCurtainLifted(true), 220);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000);
    return () => window.clearInterval(interval);
  }, [activeIndex]);

  const activeSlide = HERO_SLIDES[activeIndex];
  const isExternalCta = activeSlide.ctaHref.startsWith('http');

  return (
    <section
      id="sectionBanner"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#171717] text-[#FAF6F1] flex flex-col justify-between pt-[86px]"
    >
      {/* Initial Page-Load Curtain Reveal (Duckbill section#sectionBanner:after) */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-[#000000] pointer-events-none transition-opacity duration-700 ${
          curtainLifted ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Full-Bleed Darkened Photographic Backdrop per Slide */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.backdropImage}
            alt=""
            className="h-full w-full object-cover opacity-20 scale-105"
          />
          {/* Measured dark vignette scrim preserving high text contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(23,23,23,0.72) 0%, rgba(23,23,23,0.45) 45%, rgba(23,23,23,0.96) 100%)',
            }}
          />
        </div>
      ))}

      {/* Main Split Stage matching Duckbill Circular Spotlight Left + Stacked Script/Monumental Title Right */}
      <div className="relative z-10 mx-auto w-full max-w-[1620px] flex-1 flex items-center px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left Spotlight Photo (Duckbill maskImageBanner circular reveal frame) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="relative w-[290px] h-[290px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] xl:w-[560px] xl:h-[560px]">
              {/* Crisp structural ring accent */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-[#DE313B]/50 pointer-events-none"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#FAF6F1]/15 bg-[#111111]">
                {HERO_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.id}
                    src={slide.image}
                    alt={slide.imageAlt}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${
                      idx === activeIndex
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-110 pointer-events-none'
                    }`}
                  />
                ))}
              </div>

              {/* Clean unboxed location coordinate caption under spotlight */}
              <div className="mt-5 flex items-center justify-center lg:justify-start gap-3 text-xs uppercase tracking-[0.18em] text-[#B8AFA7]">
                <span>Kala Ghoda, Fort</span>
                <span aria-hidden="true">/</span>
                <span>Est. {BUSINESS.foundedYear}</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{BUSINESS.rating.score} Stars ({BUSINESS.rating.count})</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Title Column (Duckbill smallTitle Abuget + bigTitle Monstro + btnBanner) */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div key={activeSlide.id} className="category-panel-enter">
              <p className="font-script text-3xl sm:text-5xl xl:text-[56px] text-[#FAF6F1] leading-none mb-2">
                {activeSlide.scriptKicker}
              </p>
              <h1 className="monumental-heading text-[68px] sm:text-[96px] lg:text-[118px] xl:text-[148px] text-[#DE313B] leading-[0.88] text-balance">
                {activeSlide.displayTitle}
              </h1>
              <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg lg:text-xl text-[#E5DDD5] font-light leading-relaxed">
                {activeSlide.subtitle}
              </p>

              {/* Signature Duckbill Sliding-Fill Framed CTA + Secondary Direct Links */}
              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-5">
                <a
                  href={activeSlide.ctaHref}
                  target={isExternalCta ? '_blank' : undefined}
                  rel={isExternalCta ? 'noopener noreferrer' : undefined}
                  className="btn-frame min-w-[240px]"
                >
                  {activeSlide.ctaLabel}
                </a>
                <a
                  href={BUSINESS.links.zomato}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold uppercase tracking-[0.14em] text-[#FAF6F1] hover:text-[#DE313B] border-b border-[#FAF6F1]/40 hover:border-[#DE313B] pb-1 transition-colors"
                >
                  View on Zomato
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slide Pagination Controls & Live Progress Bar (Duckbill navigationDots) */}
      <div className="relative z-10 mx-auto w-full max-w-[1620px] px-5 sm:px-8 lg:px-14 pb-8 pt-2">
        <div className="flex items-center justify-between gap-4 border-t border-[#FAF6F1]/12 pt-5">
          <div className="flex items-center gap-4" role="tablist" aria-label="Hero showcase slides">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${slide.displayTitle}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex items-center gap-3 py-2 cursor-pointer"
                >
                  <span
                    className={`text-xs font-bold tabular-nums transition-colors ${
                      isActive ? 'text-[#DE313B]' : 'text-[#B8AFA7] group-hover:text-[#FAF6F1]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="relative block h-[3px] w-12 sm:w-20 bg-[#FAF6F1]/20 overflow-hidden">
                    {isActive && (
                      <span
                        key={`prog-${activeIndex}`}
                        className="hero-progress-bar absolute inset-0 bg-[#DE313B]"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous hero slide"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF6F1]/25 text-[#FAF6F1] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors cursor-pointer"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next hero slide"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF6F1]/25 text-[#FAF6F1] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors cursor-pointer"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
