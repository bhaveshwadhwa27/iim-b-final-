import React, { useState } from 'react';
import { FEATURED_PRODUCTS, FeaturedProduct } from '../data/ohDoughData';
import { CoffeeBeanAccent } from './Icons';
import { Reveal } from './Reveal';

interface FeaturedMenuSectionProps {
  onSelectProduct: (product: FeaturedProduct) => void;
  onOpenMenuCards: () => void;
}

const FILTERS: { id: 'all' | 'cookies' | 'ice-cream' | 'pairings'; label: string }[] = [
  { id: 'all', label: 'All Treats' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'ice-cream', label: 'Artisan Ice Cream' },
  { id: 'pairings', label: 'Pairings & Coffee' },
];

export function FeaturedMenuSection({ onSelectProduct, onOpenMenuCards }: FeaturedMenuSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'cookies' | 'ice-cream' | 'pairings'>('all');

  const visibleProducts =
    activeFilter === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="sectionProdutos"
      className="relative overflow-hidden bg-[#F0E5DC] text-[#171717] py-20 lg:py-32"
    >
      <CoffeeBeanAccent className="hidden lg:block absolute left-16 top-20 w-14 h-14 text-[#171717] pointer-events-none" />
      <CoffeeBeanAccent className="hidden lg:block absolute left-48 top-44 w-10 h-10 text-[#DE313B] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1620px] px-5 sm:px-8 lg:px-14">
        {/* Right-Aligned Monumental Header matching Duckbill sectionProdutos */}
        <div className="text-left lg:text-right mb-10 lg:mb-16">
          <Reveal as="h2" variant="slide-right" className="monumental-heading text-[54px] sm:text-[92px] lg:text-[136px] xl:text-[164px] text-[#171717]">
            FEATURED
          </Reveal>
          <Reveal
            as="h2"
            variant="slide-right"
            delayMs={150}
            className="monumental-heading text-[54px] sm:text-[92px] lg:text-[136px] xl:text-[164px] text-[#DE313B]"
          >
            TREATS
          </Reveal>
        </div>

        {/* Interactive Filter Controls + Full Printed Menu Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-[#171717]/15">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter featured treats">
            {FILTERS.map((f) => {
              const isActive = f.id === activeFilter;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-[0.1em] border transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#171717] text-[#FAF6F1] border-[#171717]'
                      : 'bg-[#FAF6F1] text-[#171717] border-[#171717]/20 hover:border-[#DE313B] hover:text-[#DE313B]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenMenuCards}
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#DE313B] hover:text-[#171717] transition-colors cursor-pointer"
          >
            View Original Printed Menu Cards (3 Pages)
          </button>
        </div>

        {/* 4-Column Product Grid matching Duckbill .col-lg-3 .cardProduto */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-[#FAF6F1] border border-[#DFD2C5] hover:border-[#171717] transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="text-left flex flex-col h-full w-full p-3 cursor-pointer"
              >
                {/* Crisp Uniform 4:3 Image Frame */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#E7DBD0]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Clean Unboxed Metadata + Title + Description */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#524B45]">
                      {product.categoryLabel} · {product.dietary}
                    </p>
                    <h3 className="mt-2 font-body font-black text-xl text-[#171717] leading-snug group-hover:text-[#DE313B] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-3 text-sm text-[#4A433E] leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#171717]/10 flex items-center justify-between gap-2">
                    <span className="font-body font-black text-sm text-[#171717] tabular-nums">
                      {product.price}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#DE313B]">
                      Pairing Notes
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
