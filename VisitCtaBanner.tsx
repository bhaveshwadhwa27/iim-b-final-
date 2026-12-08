import React from 'react';
import { ASSETS, BUSINESS } from '../data/ohDoughData';
import { Reveal } from './Reveal';

export function VisitCtaBanner() {
  return (
    <section id="sectionCtaUnidade" className="bg-[#F0E5DC] px-4 sm:px-6 lg:px-10 py-6">
      <Reveal variant="slide-up" className="mx-auto max-w-[1620px]">
        <div className="relative overflow-hidden bg-[#171717] text-[#FAF6F1] border border-[#171717] p-8 sm:p-12 lg:p-16 xl:p-20">
          {/* Atmospheric Cafe Nook Photo Background on Right Side */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <img
              src={ASSETS.cafeSeatingNook}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-right opacity-25"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(23,23,23,0.96) 0%, rgba(23,23,23,0.88) 55%, rgba(23,23,23,0.45) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DE313B] mb-3">
              Visit Our Flagship Store
            </p>
            <h2 className="font-body font-black text-3xl sm:text-5xl text-[#FAF6F1] leading-[1.06]">
              Find us in the lanes of Kala Ghoda
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#E2D9D0] leading-relaxed">
              {BUSINESS.address}
            </p>
            <p className="mt-2 text-sm sm:text-base font-bold text-[#FAF6F1]">
              {BUSINESS.hours}
            </p>
            <p className="mt-1 text-xs text-[#B8AFA7]">
              {BUSINESS.hoursNote}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-frame"
              >
                Open Google Maps
              </a>
              <a
                href={BUSINESS.links.swiggyDineout}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-[18px] border border-[#FAF6F1]/35 text-[#FAF6F1] font-body font-bold text-sm uppercase tracking-[0.12em] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors whitespace-nowrap"
              >
                Swiggy Dineout
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
