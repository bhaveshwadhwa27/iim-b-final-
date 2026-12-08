import React from 'react';
import { ASSETS, BUSINESS } from '../data/ohDoughData';
import { Reveal } from './Reveal';

export function OrderCtaBanner() {
  return (
    <section id="sectionCtaFranquia" className="bg-[#000000] px-4 sm:px-6 lg:px-10 py-6">
      <Reveal variant="slide-up" className="mx-auto max-w-[1620px]">
        <div className="relative overflow-hidden bg-[#171717] border border-[#FAF6F1]/12 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Text & Direct Ordering Actions */}
          <div className="lg:col-span-7 relative z-10 p-8 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DE313B] mb-3">
              Delivery Across South Mumbai
            </p>
            <h2 className="font-body font-black text-3xl sm:text-5xl text-[#FAF6F1] leading-[1.05] max-w-xl">
              Craving warm cookies &amp; artisan tubs at home?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#D8CFC6] font-light leading-relaxed max-w-lg">
              Order freshly baked cookies, edible cookie dough, and 500 ml ice cream tubs straight from our Kala Ghoda kitchen via Swiggy or Zomato.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS.links.swiggyDelivery}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-frame"
              >
                Order on Swiggy
              </a>
              <a
                href={BUSINESS.links.zomato}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-[18px] border border-[#FAF6F1]/35 text-[#FAF6F1] font-body font-bold text-sm uppercase tracking-[0.12em] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors whitespace-nowrap"
              >
                Order on Zomato
              </a>
            </div>
          </div>

          {/* Right Cropped Full-Height Cookie Showcase Photo (Duckbill rightImg) */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-l border-[#FAF6F1]/10">
            <img
              src={ASSETS.tripleChocolate}
              alt="Freshly baked Oh Dough Triple Chocolate cookies ready for delivery"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
