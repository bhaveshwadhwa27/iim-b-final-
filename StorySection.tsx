import React from 'react';
import { ASSETS, BUSINESS } from '../data/ohDoughData';
import { CoffeeBeanAccent, RotatingTextRing } from './Icons';
import { Reveal } from './Reveal';

export function StorySection() {
  return (
    <section
      id="sectionSobre"
      className="relative overflow-hidden bg-[#171717] text-[#FAF6F1] py-20 lg:py-32"
    >
      {/* Subtle atmospheric interior photo backdrop matching Duckbill sectionSobre vignette */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src={ASSETS.kalaGhodaInterior}
          alt=""
          className="h-full w-full object-cover opacity-[0.07]"
        />
      </div>

      {/* Subtle floating roasted coffee bean silhouettes matching Duckbill .bean accents */}
      <CoffeeBeanAccent className="hidden lg:block absolute left-8 top-1/3 w-14 h-14 text-[#F0E5DC] pointer-events-none" />
      <CoffeeBeanAccent className="hidden lg:block absolute left-[14%] bottom-24 w-10 h-10 text-[#DE313B] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1620px] px-5 sm:px-8 lg:px-14">
        {/* Signature Duckbill 3-Line Progressively Indented Monumental Display Header */}
        <div className="mb-16 lg:mb-28">
          <Reveal as="h2" variant="slide-right" className="monumental-heading text-[54px] sm:text-[92px] lg:text-[138px] xl:text-[168px] text-[#FAF6F1]">
            OH DOUGH,
          </Reveal>
          <Reveal
            as="h2"
            variant="slide-right"
            delayMs={140}
            className="monumental-heading text-[54px] sm:text-[92px] lg:text-[138px] xl:text-[168px] text-[#FAF6F1] ml-6 sm:ml-16 lg:ml-36"
          >
            LET US <span className="text-[#DE313B]">GET</span>
          </Reveal>
          <Reveal
            as="h2"
            variant="slide-right"
            delayMs={280}
            className="monumental-heading text-[54px] sm:text-[92px] lg:text-[138px] xl:text-[168px] text-[#DE313B] ml-12 sm:ml-28 lg:ml-72"
          >
            INTRODUCED
          </Reveal>
        </div>

        {/* 2-Column Split: Rotating Ring + Authentic Store Photo Left | 2016 Story Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Rotating Circular Typography Ring (Duckbill floatLetters) */}
            <RotatingTextRing
              text="COOKIES · ARTISAN ICE CREAM · COFFEE · KALA GHODA · "
              className="absolute -top-12 -left-4 sm:-left-6 w-56 h-56 sm:w-72 sm:h-72 opacity-80 z-0"
              textColor="#FAF6F1"
            />
            <Reveal variant="slide-up" className="relative z-10 w-full max-w-[540px]">
              <div className="overflow-hidden border border-[#FAF6F1]/15 bg-[#111111]">
                <img
                  src={ASSETS.kalaGhodaInterior}
                  alt="Oh Dough bakery interior in Kala Ghoda with I got baked in Bombay wall script and cookie counter"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[#B8AFA7]">
                Inside our Kala Ghoda bakery · &ldquo;{BUSINESS.wallMotto}&rdquo;
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:max-w-[560px]">
            <Reveal variant="jump-left">
              <p className="font-script text-3xl text-[#DE313B] mb-2">From scratch, every single batch</p>
              <h3 className="font-body font-black text-3xl sm:text-5xl text-[#FAF6F1] tracking-tight mb-8">
                In 2016...
              </h3>
            </Reveal>

            <Reveal variant="slide-up" delayMs={150} className="space-y-5 text-base sm:text-lg text-[#DDD4CB] font-light leading-relaxed">
              <p>
                Oh Dough opened its doors in 2016 in the heritage lanes of Kala Ghoda, Fort, founded by Le Cordon Bleu graduate <strong className="font-bold text-[#FAF6F1]">{BUSINESS.founder}</strong>.
              </p>
              <p>
                Built around the simple comfort of warm, gooey cookies straight from the oven and freshly brewed coffee, everything behind our vintage wooden counter is made from scratch: the doughs, the pralines, the marshmallows, and our small-batch artisan ice creams.
              </p>
              <p>
                From the sweet-and-salty crunch of our signature <strong className="font-bold text-[#FAF6F1]">Chipzel</strong> to scoops of <strong className="font-bold text-[#FAF6F1]">Pistachio Black Truffle</strong> and <strong className="font-bold text-[#FAF6F1]">Dark Chocolate</strong>, every pairing is crafted to be enjoyed warm and cold together.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
