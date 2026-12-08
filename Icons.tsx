import React from 'react';

interface IconProps {
  className?: string;
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M12 21s-6.5-6.2-6.5-11.3a6.5 6.5 0 1 1 13 0C18.5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.7" r="2.3" />
    </svg>
  );
}

export function PhoneIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M5.2 4.5h3.3l1.4 3.8-1.9 1.5a13 13 0 0 0 6.2 6.2l1.5-1.9 3.8 1.4v3.3a1.5 1.5 0 0 1-1.6 1.5C10.1 19.8 4.2 13.9 3.7 6.1A1.5 1.5 0 0 1 5.2 4.5Z" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function MenuHamburgerIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function ChevronRightIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export function QuoteMarkIcon({ className = 'w-16 h-16' }: IconProps) {
  return (
    <svg viewBox="0 0 72 54" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0 31.2C0 14.5 10.6 3.5 27.6 0l3.2 8.2C21.2 11 16.4 16.6 15.6 24.4h12.2V54H0V31.2Zm41 0C41 14.5 51.6 3.5 68.6 0l3.2 8.2C62.2 11 57.4 16.6 56.6 24.4h12.2V54H41V31.2Z" />
    </svg>
  );
}

export function CoffeeBeanAccent({ className = 'w-12 h-12' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="32" cy="32" rx="18" ry="26" transform="rotate(-24 32 32)" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <path d="M22 12c6 12 4 26 20 40" stroke="currentColor" strokeWidth="2" strokeOpacity="0.55" strokeLinecap="round" />
    </svg>
  );
}

export function RotatingTextRing({
  text = 'COOKIES · ARTISAN ICE CREAM · COFFEE · KALA GHODA · ',
  className = 'w-72 h-72',
  textColor = '#FAF6F1',
}: {
  text?: string;
  className?: string;
  textColor?: string;
}) {
  return (
    <svg viewBox="0 0 300 300" className={`float-ring-spin pointer-events-none select-none ${className}`} aria-hidden="true">
      <defs>
        <path id="ohDoughRingPath" d="M 150,150 m -118,0 a 118,118 0 1,1 236,0 a 118,118 0 1,1 -236,0" />
      </defs>
      <text fill={textColor} fontSize="15.5" fontWeight="700" letterSpacing="4.8" fontFamily="Lato, sans-serif">
        <textPath href="#ohDoughRingPath" startOffset="0%">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
