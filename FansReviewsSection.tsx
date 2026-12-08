import React, { useState } from 'react';
import { BUSINESS, GALLERY_SLIDES, GalleryPhoto, VERIFIED_REVIEWS } from '../data/ohDoughData';
import { ChevronLeftIcon, ChevronRightIcon, QuoteMarkIcon } from './Icons';
import { Reveal } from './Reveal';

interface FansReviewsSectionProps {
  onOpenPhoto: (photo: GalleryPhoto, allPhotos: GalleryPhoto[], index: number) => void;
}

export function FansReviewsSection({ onOpenPhoto }: FansReviewsSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentPhotos = GALLERY_SLIDES[slideIdx];
  const allPhotosFlat = GALLERY_SLIDES.flat();

  const handlePhotoClick = (photo: GalleryPhoto) => {
    const flatIdx = allPhotosFlat.findIndex((p) => p.src === photo.src);
    onOpenPhoto(photo, allPhotosFlat, flatIdx >= 0 ? flatIdx : 0);
  };

  return (
    <section
      id="sectionDepoimentos"
      className="relative overflow-hidden bg-[#000000] text-[#FAF6F1] py-20 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1620px] px-5 sm:px-8 lg:px-14">
        {/* Monumental 2-Line Header + Tilted Crimson Accent matching Duckbill floatDuck */}
        <div className="relative mb-14 lg:mb-24">
          <Reveal as="h2" variant="slide-right" className="monumental-heading text-[54px] sm:text-[92px] lg:text-[136px] xl:text-[164px] text-[#FAF6F1]">
            <span className="text-[#DE313B]">OH</span> DOUGH
          </Reveal>
          <Reveal
            as="h2"
            variant="slide-right"
            delayMs={150}
            className="monumental-heading text-[54px] sm:text-[92px] lg:text-[136px] xl:text-[164px] text-[#FAF6F1]"
          >
            HAS <span className="text-[#DE313B]">FANS</span>
          </Reveal>

          {/* Tilted crimson editorial callout matching Duckbill's (ORNITORRINCO) floatDuck */}
          <p className="font-script text-3xl sm:text-5xl lg:text-6xl text-[#DE313B] mt-3 lg:mt-0 lg:absolute lg:top-20 lg:left-[540px] xl:left-[640px] lg:-rotate-6">
            ({BUSINESS.wallMotto})
          </p>

          {/* Verified aggregate rating summary adjacent to reviews */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm uppercase tracking-[0.14em] text-[#B8AFA7]">
            <span className="font-bold text-[#FAF6F1] tabular-nums">{BUSINESS.rating.score} / 5 Rating</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{BUSINESS.rating.count} Verified Ratings</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Food {BUSINESS.rating.food} / Ambience {BUSINESS.rating.ambience}</span>
            <span aria-hidden="true">·</span>
            <a
              href={BUSINESS.links.district}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DE313B] hover:underline font-bold"
            >
              Read on District by Zomato
            </a>
          </div>
        </div>

        {/* 2-Column Layout: Asymmetric 4-Photo Mosaic Carousel Left | 3 Staggered Review Boxes Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
          {/* Left: Duckbill-Exact Asymmetric 4-Cell Grid Carousel (rows 1/3, 1/2, 3/5, 2/5) */}
          <Reveal variant="slide-up" className="lg:col-span-6">
            <div className="grid grid-cols-2 grid-rows-4 gap-3 sm:gap-4 h-[460px] sm:h-[680px] lg:h-[820px]">
              {/* Cell 1: Left Top Tall (rows 1..3) */}
              <button
                type="button"
                onClick={() => handlePhotoClick(currentPhotos[0])}
                aria-label={`View photo: ${currentPhotos[0].caption}`}
                className="group relative col-start-1 row-start-1 row-span-2 overflow-hidden border border-[#FAF6F1]/12 bg-[#111111] cursor-pointer text-left"
              >
                <img
                  src={currentPhotos[0].src}
                  alt={currentPhotos[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              {/* Cell 2: Right Top Square (row 1) */}
              <button
                type="button"
                onClick={() => handlePhotoClick(currentPhotos[1])}
                aria-label={`View photo: ${currentPhotos[1].caption}`}
                className="group relative col-start-2 row-start-1 row-span-1 overflow-hidden border border-[#FAF6F1]/12 bg-[#111111] cursor-pointer text-left"
              >
                <img
                  src={currentPhotos[1].src}
                  alt={currentPhotos[1].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              {/* Cell 3: Left Bottom Tall (rows 3..5) */}
              <button
                type="button"
                onClick={() => handlePhotoClick(currentPhotos[2])}
                aria-label={`View photo: ${currentPhotos[2].caption}`}
                className="group relative col-start-1 row-start-3 row-span-2 overflow-hidden border border-[#FAF6F1]/12 bg-[#111111] cursor-pointer text-left"
              >
                <img
                  src={currentPhotos[2].src}
                  alt={currentPhotos[2].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              {/* Cell 4: Right Tall Portrait (rows 2..5) */}
              <button
                type="button"
                onClick={() => handlePhotoClick(currentPhotos[3])}
                aria-label={`View photo: ${currentPhotos[3].caption}`}
                className="group relative col-start-2 row-start-2 row-span-3 overflow-hidden border border-[#FAF6F1]/12 bg-[#111111] cursor-pointer text-left"
              >
                <img
                  src={currentPhotos[3].src}
                  alt={currentPhotos[3].alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </div>

            {/* Gallery Controls & Instagram Link */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length)}
                  aria-label="Previous gallery set"
                  className="flex h-11 w-11 items-center justify-center border-2 border-[#FAF6F1] text-[#FAF6F1] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors cursor-pointer"
                >
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % GALLERY_SLIDES.length)}
                  aria-label="Next gallery set"
                  className="flex h-11 w-11 items-center justify-center border-2 border-[#FAF6F1] text-[#FAF6F1] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors cursor-pointer"
                >
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
                <span className="text-xs uppercase tracking-[0.14em] text-[#B8AFA7] tabular-nums ml-1">
                  Set 0{slideIdx + 1} / 0{GALLERY_SLIDES.length} · Click any photo to expand
                </span>
              </div>

              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#DE313B] hover:text-[#FAF6F1] transition-colors whitespace-nowrap"
              >
                @ohdoughmumbai
              </a>
            </div>
          </Reveal>

          {/* Right: 3 Staggered Testimonial Boxes matching Duckbill depoimentoBox + depoimentoAuthor */}
          <div className="lg:col-span-6 lg:pl-10 xl:pl-16 relative">
            <QuoteMarkIcon className="w-16 h-12 sm:w-20 sm:h-16 text-[#DE313B] mb-8" />

            <div className="space-y-16 sm:space-y-20">
              {VERIFIED_REVIEWS.map((review, idx) => {
                const isMiddle = idx === 1;
                return (
                  <Reveal
                    key={review.id}
                    variant="slide-right"
                    delayMs={idx * 140}
                    className={`relative bg-[#111111] border border-[#262626] p-7 sm:p-10 pb-14 sm:pb-16 max-w-[560px] ${
                      isMiddle ? 'lg:ml-14 xl:ml-24' : ''
                    }`}
                  >
                    <p className="text-lg sm:text-xl text-[#FAF6F1] font-normal leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>

                    {/* Overlapping Author Nameplate (Duckbill depoimentoAuthor) */}
                    <div
                      className={`absolute -bottom-8 ${
                        isMiddle ? 'left-4 sm:-left-5' : 'right-4 sm:-right-5'
                      } bg-[#111111] border-[6px] border-[#000000] px-6 py-3.5 min-w-[230px] text-center`}
                    >
                      <p className="font-body font-bold text-base sm:text-lg text-[#FAF6F1] leading-tight">
                        {review.author}
                      </p>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#DE313B] font-bold mt-1 tabular-nums">
                        {review.rating} · {review.source}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="flex justify-end mt-12">
              <QuoteMarkIcon className="w-16 h-12 sm:w-20 sm:h-16 text-[#DE313B] rotate-180" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
