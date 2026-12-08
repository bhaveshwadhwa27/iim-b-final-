import React, { useEffect, useState } from 'react';
import { ASSETS, BUSINESS } from '../data/ohDoughData';
import { CloseIcon, InstagramIcon, MapPinIcon, MenuHamburgerIcon } from './Icons';

interface HeaderProps {
  onOpenMenuCards: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#sectionBanner' },
  { label: 'Our Story', href: '#sectionSobre' },
  { label: 'Categories', href: '#sectionCategorias' },
  { label: 'Menu', href: '#sectionProdutos' },
  { label: 'Visit Us', href: '#sectionCtaUnidade' },
];

export function Header({ onOpenMenuCards }: HeaderProps) {
  const [scrollState, setScrollState] = useState<'top' | 'down' | 'up'>('top');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 40) {
        setScrollState('top');
      } else if (currentY > lastY && currentY > 140) {
        setScrollState('down');
      } else if (currentY < lastY) {
        setScrollState('up');
      }
      lastY = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const headerPositionClass =
    scrollState === 'down' && !mobileOpen
      ? '-translate-y-full'
      : 'translate-y-0';

  const headerBgClass =
    scrollState === 'top' && !mobileOpen
      ? 'bg-[#171717] lg:bg-transparent border-b border-[#FAF6F1]/10 lg:border-transparent'
      : 'bg-[#171717] border-b border-[#FAF6F1]/12';

  return (
    <>
      <header
        id="jsHeader"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${headerPositionClass} ${headerBgClass}`}
      >
        <div className="mx-auto max-w-[1680px] px-5 sm:px-8 lg:px-12">
          <div className="flex h-[72px] lg:h-[86px] items-center justify-between gap-6">
            {/* Zone 1: Authentic Oh Dough Circular Logo */}
            <a
              href="#sectionBanner"
              aria-label="Oh Dough Home"
              className={`flex items-center gap-3 shrink-0 transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              <img
                src={ASSETS.logo}
                alt="Oh Dough official logo"
                className="h-12 w-12 lg:h-14 lg:w-14 rounded-full object-contain border border-[#FAF6F1]/30 bg-[#000000] transition-transform duration-300 hover:scale-105"
              />
              <span className="font-display text-xl lg:text-2xl tracking-wider text-[#FAF6F1] whitespace-nowrap">
                OH DOUGH
              </span>
            </a>

            {/* Zone 2: Single-Row Desktop Navigation Links (Duckbill Monstro/Anton style) */}
            <nav
              aria-label="Primary Navigation"
              className={`hidden lg:flex items-center gap-8 transition-all duration-700 delay-150 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-[17px] tracking-wider uppercase text-[#FAF6F1] hover:text-[#DE313B] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#DE313B]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Action Links (Social + Order CTA) */}
            <div
              className={`hidden lg:flex items-center gap-4 shrink-0 transition-all duration-700 delay-200 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
            >
              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Oh Dough on Instagram"
                title="Oh Dough Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F1]/25 text-[#FAF6F1] hover:bg-[#DE313B] hover:border-[#DE313B] transition-colors duration-200"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Oh Dough on Google Maps"
                title="Find Oh Dough in Kala Ghoda"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F1]/25 text-[#FAF6F1] hover:bg-[#DE313B] hover:border-[#DE313B] transition-colors duration-200"
              >
                <MapPinIcon className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS.links.swiggyDelivery}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#DE313B] text-[#FAF6F1] font-body font-bold text-xs uppercase tracking-[0.12em] hover:bg-[#C0242D] transition-colors duration-200 whitespace-nowrap shrink-0 rounded-[2px]"
              >
                Order Online
              </a>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden flex h-11 w-11 items-center justify-center text-[#FAF6F1] border border-[#FAF6F1]/25 rounded-[2px] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors"
            >
              {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuHamburgerIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Slide-In Navigation Drawer (Duckbill overlayLeft pattern) */}
      <div
        className={`fixed inset-0 z-40 lg:hidden bg-[#000000] transition-all duration-400 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex flex-col justify-between h-full pt-24 pb-8 px-6 overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-4xl uppercase text-[#FAF6F1] hover:text-[#DE313B] py-2 border-b border-[#FAF6F1]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMenuCards();
              }}
              className="text-left font-display text-4xl uppercase text-[#DE313B] py-2 border-b border-[#FAF6F1]/10"
            >
              Printed Menu
            </button>
          </nav>

          <div className="space-y-4 pt-8">
            <p className="text-xs uppercase tracking-[0.14em] text-[#B8AFA7]">Order &amp; Connect</p>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={BUSINESS.links.swiggyDelivery}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 text-center bg-[#DE313B] text-[#FAF6F1] font-bold text-xs uppercase tracking-widest rounded-[2px]"
              >
                Swiggy
              </a>
              <a
                href={BUSINESS.links.zomato}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 text-center border border-[#FAF6F1]/30 text-[#FAF6F1] font-bold text-xs uppercase tracking-widest rounded-[2px]"
              >
                Zomato
              </a>
              <a
                href={BUSINESS.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 text-center border border-[#FAF6F1]/30 text-[#FAF6F1] font-bold text-xs uppercase tracking-widest rounded-[2px]"
              >
                Instagram
              </a>
              <a
                href={BUSINESS.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 text-center border border-[#FAF6F1]/30 text-[#FAF6F1] font-bold text-xs uppercase tracking-widest rounded-[2px]"
              >
                Google Maps
              </a>
            </div>
            <p className="text-xs text-[#B8AFA7] leading-relaxed">{BUSINESS.address}</p>
          </div>
        </div>
      </div>
    </>
  );
}
