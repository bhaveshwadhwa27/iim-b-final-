import React, { useState } from 'react';
import { BUSINESS, CATEGORY_TABS } from '../data/ohDoughData';
import { Reveal } from './Reveal';

interface CategoriesSectionProps {
  onOpenMenuCards: () => void;
}

export function CategoriesSection({ onOpenMenuCards }: CategoriesSectionProps) {
  const [activeId, setActiveId] = useState(CATEGORY_TABS[0].id);
  const activeTab = CATEGORY_TABS.find((t) => t.id === activeId) ?? CATEGORY_TABS[0];

  return (
    <section
      id="sectionCategorias"
      className="relative overflow-hidden bg-[#F0E5DC] text-[#171717] py-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1620px] px-5 sm:px-8 lg:px-14">
        {/* Monumental 2-Line Header matching Duckbill sectionCategorias */}
        <div className="mb-12 lg:mb-20">
          <Reveal as="h2" variant="slide-right" className="monumental-heading text-[54px] sm:text-[92px] lg:text-[136px] xl:text-[164px] text-[#171717]">
            BROWSE
          </Reveal>
          <Reveal
            as="h2"
            variant="slide-right"
            delayMs={150}
            className="monumental-heading text-[54px] sm:text-[92px] lg:text-[136px] xl:text-[164px] text-[#DE313B]"
          >
            BY CATEGORY
          </Reveal>
        </div>

        {/* Mobile Horizontal Scrollable Category Tabs (< lg) */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex lg:hidden items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#171717]/15"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`px-4 py-2.5 text-sm font-bold uppercase tracking-wider whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#171717] text-[#FAF6F1] border-[#171717]'
                    : 'bg-[#FAF6F1] text-[#171717] border-[#171717]/20 hover:border-[#DE313B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Interactive Grid: Left 2-Column Content Stage | Right Expanding Horizontal-Rule Tabs (Duckbill navTabs) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Active Category Content Stage */}
          <div key={activeTab.id} className="lg:col-span-9 category-panel-enter">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Category Authentic Photo */}
              <div className="md:col-span-5">
                <div className="overflow-hidden border border-[#171717]/15 bg-[#FAF6F1]">
                  <img
                    src={activeTab.image}
                    alt={activeTab.imageAlt}
                    loading="lazy"
                    className="w-full aspect-[4/4] sm:aspect-[4/5] object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-xs text-[#524B45] leading-relaxed">
                  {activeTab.dietaryNote}
                </p>
              </div>

              {/* Category Description + Real Verified Menu Price List */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-body font-black text-3xl sm:text-5xl text-[#171717] leading-tight">
                    {activeTab.heading}
                  </h3>
                  <p className="mt-4 text-base sm:text-lg text-[#3D3732] leading-relaxed">
                    {activeTab.description}
                  </p>

                  {/* Authentic Menu Table with Tabular Numerals */}
                  <div className="mt-7 border-t border-[#171717]/15 divide-y divide-[#171717]/10">
                    {activeTab.items.map((item) => (
                      <div key={item.name} className="py-3 flex items-baseline justify-between gap-4">
                        <div>
                          <span className="font-bold text-[#171717] text-sm sm:text-base uppercase tracking-wide">
                            {item.name}
                          </span>
                          {item.note && (
                            <span className="block sm:inline sm:ml-2.5 text-xs text-[#524B45]">
                              {item.note}
                            </span>
                          )}
                        </div>
                        <span className="font-bold text-[#DE313B] text-sm sm:text-base tabular-nums whitespace-nowrap shrink-0">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS.links.swiggyDelivery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-frame btn-frame-dark"
                  >
                    Order This Category
                  </a>
                  <button
                    type="button"
                    onClick={onOpenMenuCards}
                    className="text-sm font-bold uppercase tracking-[0.12em] text-[#171717] hover:text-[#DE313B] border-b border-[#171717]/40 hover:border-[#DE313B] pb-1 transition-colors cursor-pointer"
                  >
                    Inspect Printed Menu
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right-Aligned Expanding Horizontal-Rule Tabs (Duckbill .navTabs desktop signature) */}
          <div
            role="tablist"
            aria-label="Menu categories desktop"
            className="hidden lg:flex lg:col-span-3 flex-col items-end justify-start pt-4 space-y-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(tab.id)}
                  className={`category-tab-item ${isActive ? 'is-active' : ''}`}
                >
                  <span
                    className={`font-body font-bold text-base uppercase tracking-wider whitespace-nowrap transition-colors ${
                      isActive ? 'text-[#DE313B]' : 'text-[#171717] hover:text-[#DE313B]'
                    }`}
                  >
                    {tab.label}
                  </span>
                  <span className="category-tab-line" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
