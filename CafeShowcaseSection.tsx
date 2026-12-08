import React from 'react';
import { ASSETS, BUSINESS, CHEFS_RECOMMENDATIONS, MARQUEE_ROWS } from '../data/ohDoughData';
import { CoffeeBeanAccent, RotatingTextRing } from './Icons';
import { Reveal } from './Reveal';

export function CafeShowcaseSection() {
  return (
    <section
      id="sectionFranquias"
      className="relative overflow-hidden bg-[#000000] text-[#FAF6F1] pt-20 lg:pt-28 pb-16 lg:pb-24"
    >
      <CoffeeBeanAccent className="hidden lg:block absolute right-14 top-28 w-16 h-16 text-[#DE313B] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1620px] px-5 sm:px-8 lg:px-14">
        {/* Monumental 2-Line Header matching Duckbill sectionFranquias */}
        <div className="mb-14 lg:mb-24">
          <Reveal as="h2" variant="slide-right" className="monumental-heading text-[54px] sm:text-[92px] lg:text-[138px] xl:text-[168px] text-[#FAF6F1]">
            KALA GHODA
          </Reveal>
          <Reveal
            as="h2"
            variant="slide-right"
            delayMs={150}
            className="monumental-heading text-[54px] sm:text-[92px] lg:text-[138px] xl:text-[168px] text-[#DE313B]"
          >
            COOKIE BAR
          </Reveal>
        </div>

        {/* 2-Column Split: Chef's Pairings & Store Spirit Left | Storefront Photo + Rotating Ring Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="jump-right">
              <h3 className="font-body font-black text-3xl sm:text-5xl text-[#FAF6F1] leading-tight">
                Warm cookies &amp; cold scoops in South Mumbai
              </h3>
            </Reveal>

            <Reveal variant="slide-up" delayMs={120} className="space-y-4 text-base sm:text-lg text-[#D8CFC6] font-light leading-relaxed max-w-xl">
              <p>
                Tucked into Hind Rajasthan Chambers on Allana Marg, our cozy Fort cafe pairs geometric tiles, warm Edison bulbs, and a red sidewalk bench with the unmistakable scent of baking butter and Belgian chocolate.
              </p>
              <p>
                Every ice cream is churned with zero preservatives or artificial stabilizers, with eggless and coconut-milk vegan choices ready to scoop over your favourite warm bake.
              </p>
            </Reveal>

            {/* Chef's Verified Recommendations straight from Oh Dough's menu */}
            <Reveal variant="slide-up" delayMs={200} className="pt-4 border-t border-[#FAF6F1]/15 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DE313B] mb-4">
                Chef&apos;s Menu Pairings
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#FAF6F1]">
                {CHEFS_RECOMMENDATIONS.map((pair, idx) => (
                  <li key={pair} className="flex items-baseline gap-2.5">
                    <span className="font-bold text-[#DE313B] tabular-nums text-xs">0{idx + 1}.</span>
                    <span>{pair}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="slide-up" delayMs={260} className="pt-4">
              <a
                href={BUSINESS.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-frame"
              >
                Get Directions
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <RotatingTextRing
              text="HIND RAJASTHAN CHAMBERS · FORT · MUMBAI · BAKED DAILY · "
              className="absolute -bottom-10 -right-4 sm:right-2 w-56 h-56 sm:w-72 sm:h-72 opacity-75 z-0"
              textColor="#DE313B"
            />
            <Reveal variant="slide-up" className="relative z-10 w-full max-w-[580px]">
              <div className="overflow-hidden border border-[#FAF6F1]/15 bg-[#111111]">
                <img
                  src={ASSETS.kalaGhodaStorefront}
                  alt="Oh Dough storefront exterior at Hind Rajasthan Chambers in Kala Ghoda, Fort, Mumbai"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.15em] text-[#B8AFA7]">
                <span>6, Hind Rajasthan Chambers, Allana Marg</span>
                <span>{BUSINESS.hours}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Signature Duckbill 3-Row Alternating Infinite Marquee (.localidades) */}
      <div className="marquee-wrapper mt-20 lg:mt-28 space-y-3 border-y border-[#FAF6F1]/10 py-8 overflow-hidden select-none">
        {MARQUEE_ROWS.map((row, rowIdx) => {
          const doubled = [...row, ...row, ...row, ...row];
          const rowClass = rowIdx % 2 === 0 ? 'marquee-row-forward' : 'marquee-row-reverse';
          return (
            <div key={rowIdx} className="overflow-hidden">
              <ul className={`${rowClass} items-center gap-12 sm:gap-20 m-0 p-0 list-none`}>
                {doubled.map((item, idx) => (
                  <li
                    key={`${rowIdx}-${idx}`}
                    className={`font-display text-3xl sm:text-5xl lg:text-[54px] uppercase whitespace-nowrap ${
                      idx % 2 === 1 ? 'text-[#DE313B]' : 'text-[#FAF6F1]'
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
