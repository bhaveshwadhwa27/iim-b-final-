import React from 'react';
import { ASSETS, BUSINESS } from '../data/ohDoughData';
import { InstagramIcon, MapPinIcon, PhoneIcon } from './Icons';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenMenuCards: () => void;
}

export function Footer({ onOpenPrivacy, onOpenTerms, onOpenMenuCards }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#000000] text-[#FAF6F1]">
      {/* Institutional Upper Block matching Duckbill boxInstitutional */}
      <div className="relative mx-auto max-w-[1620px] px-5 sm:px-8 lg:px-14 pt-16 lg:pt-24 pb-16 lg:pb-24">
        {/* Authentic Oh Dough Emblem Positioned on Right Edge (mirroring Duckbill sideCookie accent) */}
        <img
          src={ASSETS.logo}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="hidden md:block pointer-events-none select-none absolute right-6 lg:right-14 top-12 lg:top-16 w-44 h-44 lg:w-64 lg:h-64 opacity-25 lg:opacity-90 rounded-full border border-[#FAF6F1]/25"
        />

        {/* Colossal Display Sign-Off matching Duckbill "BOM APETITE" */}
        <h2 className="monumental-heading text-[60px] sm:text-[108px] lg:text-[156px] xl:text-[196px] text-[#FAF6F1] leading-[0.9] max-w-[1150px]">
          FRESHLY BAKED
        </h2>

        {/* Horizontal Dot-Separated Nav List (Duckbill footer ul) */}
        <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm sm:text-base font-light text-[#FAF6F1]">
          <li>
            <a href="#sectionBanner" className="hover:text-[#DE313B] transition-colors">
              Home
            </a>
          </li>
          <li className="before:content-['·'] before:mr-8 before:text-[#DE313B] before:hidden sm:before:inline">
            <a href="#sectionSobre" className="hover:text-[#DE313B] transition-colors">
              Our Story
            </a>
          </li>
          <li className="before:content-['·'] before:mr-8 before:text-[#DE313B] before:hidden sm:before:inline">
            <a href="#sectionCategorias" className="hover:text-[#DE313B] transition-colors">
              Categories
            </a>
          </li>
          <li className="before:content-['·'] before:mr-8 before:text-[#DE313B] before:hidden sm:before:inline">
            <a href="#sectionProdutos" className="hover:text-[#DE313B] transition-colors">
              Featured Menu
            </a>
          </li>
          <li className="before:content-['·'] before:mr-8 before:text-[#DE313B] before:hidden sm:before:inline">
            <button
              type="button"
              onClick={onOpenMenuCards}
              className="hover:text-[#DE313B] transition-colors cursor-pointer"
            >
              Printed Menu
            </button>
          </li>
          <li className="before:content-['·'] before:mr-8 before:text-[#DE313B] before:hidden sm:before:inline">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#DE313B] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </li>
          <li className="before:content-['·'] before:mr-8 before:text-[#DE313B] before:hidden sm:before:inline">
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-[#DE313B] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </li>
        </ul>

        {/* Address, Hours & Direct Phone Links */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-[#FAF6F1]/12 pt-8">
          <div className="md:col-span-6 space-y-3">
            <a
              href={BUSINESS.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2.5 text-base sm:text-lg text-[#FAF6F1] hover:text-[#DE313B] transition-colors max-w-md leading-snug"
            >
              <MapPinIcon className="w-5 h-5 mt-1 shrink-0 text-[#DE313B]" />
              <span>{BUSINESS.address}</span>
            </a>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-[#D8CFC6]">
              {BUSINESS.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center gap-2 hover:text-[#DE313B] transition-colors tabular-nums"
                >
                  <PhoneIcon className="w-4 h-4 text-[#DE313B]" />
                  <span>{phone.label}</span>
                </a>
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#B8AFA7]">
              {BUSINESS.hours}
            </p>
          </div>

          {/* Verified Social & Ordering Links Row */}
          <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-3">
            <a
              href={BUSINESS.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#FAF6F1]/25 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6F1] hover:bg-[#DE313B] hover:border-[#DE313B] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram</span>
            </a>
            <a
              href={BUSINESS.links.swiggyDelivery}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 border border-[#FAF6F1]/25 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6F1] hover:bg-[#DE313B] hover:border-[#DE313B] transition-colors"
            >
              Swiggy Delivery
            </a>
            <a
              href={BUSINESS.links.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 border border-[#FAF6F1]/25 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6F1] hover:bg-[#DE313B] hover:border-[#DE313B] transition-colors"
            >
              Zomato
            </a>
            <a
              href={BUSINESS.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 border border-[#FAF6F1]/25 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF6F1] hover:bg-[#DE313B] hover:border-[#DE313B] transition-colors"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>

      {/* Signature Duckbill Full-Width Crimson Bottom Copyright Bar */}
      <div className="bg-[#DE313B] text-[#FAF6F1] py-4 px-5">
        <div className="mx-auto max-w-[1620px] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-center sm:text-left">
          <p className="font-normal">
            &copy; {currentYear} Oh Dough · Kala Ghoda, Fort, Mumbai. All rights reserved.
          </p>
          <p className="font-light text-[#FAF6F1]/90">
            Scratch-baked cookies, artisan ice cream &amp; coffee since {BUSINESS.foundedYear}.
          </p>
        </div>
      </div>
    </footer>
  );
}
