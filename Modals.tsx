import React, { useEffect } from 'react';
import { ASSETS, BUSINESS, FeaturedProduct, GalleryPhoto, LEGAL_DOCS } from '../data/ohDoughData';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

interface ModalShellProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalShell({ onClose, title, children, maxWidthClass = 'max-w-3xl' }: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#000000]/85 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto bg-[#171717] text-[#FAF6F1] border border-[#FAF6F1]/20`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#171717] border-b border-[#FAF6F1]/12 px-6 py-4">
          <h3 className="font-display text-2xl uppercase tracking-wider text-[#FAF6F1]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center border border-[#FAF6F1]/25 text-[#FAF6F1] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

export function PhotoLightboxModal({
  photos,
  index,
  onNavigate,
  onClose,
}: {
  photos: GalleryPhoto[];
  index: number;
  onNavigate: (nextIdx: number) => void;
  onClose: () => void;
}) {
  const current = photos[index];
  if (!current) return null;

  return (
    <ModalShell onClose={onClose} title={`Oh Dough Gallery (${index + 1} / ${photos.length})`} maxWidthClass="max-w-4xl">
      <div className="space-y-4">
        <div className="relative bg-[#000000] border border-[#FAF6F1]/12 flex items-center justify-center">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[65vh] w-auto object-contain mx-auto"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[#E2D9D0]">{current.caption}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate((index - 1 + photos.length) % photos.length)}
              aria-label="Previous photo"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF6F1]/30 text-[#FAF6F1] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors cursor-pointer"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((index + 1) % photos.length)}
              aria-label="Next photo"
              className="flex h-10 w-10 items-center justify-center border border-[#FAF6F1]/30 text-[#FAF6F1] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors cursor-pointer"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

export function PrintedMenuModal({ onClose }: { onClose: () => void }) {
  return (
    <ModalShell onClose={onClose} title="Oh Dough Printed Menu Cards" maxWidthClass="max-w-5xl">
      <p className="text-sm text-[#B8AFA7] mb-6 leading-relaxed">
        Original menu cards from Oh Dough&apos;s verified Zomato / District listing. Base prices exclude GST (5% bakery / 18% artisan ice cream); live dine-in and delivery prices may vary on Swiggy and Zomato.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ASSETS.menuCards.map((card) => (
          <figure key={card.title} className="border border-[#FAF6F1]/15 bg-[#000000]">
            <img src={card.src} alt={card.title} className="w-full h-auto object-contain" />
            <figcaption className="p-3 text-xs text-[#B8AFA7] border-t border-[#FAF6F1]/10">
              {card.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </ModalShell>
  );
}

export function ProductDetailModal({
  product,
  onClose,
}: {
  product: FeaturedProduct;
  onClose: () => void;
}) {
  return (
    <ModalShell onClose={onClose} title={product.name} maxWidthClass="max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
        <div className="sm:col-span-5 border border-[#FAF6F1]/15 bg-[#000000]">
          <img src={product.image} alt={product.imageAlt} className="w-full aspect-square object-cover" />
        </div>
        <div className="sm:col-span-7 space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DE313B]">
            {product.categoryLabel} · {product.dietary}
          </p>
          <p className="text-xl font-black text-[#FAF6F1] tabular-nums">{product.price}</p>
          <p className="text-sm sm:text-base text-[#DDD4CB] leading-relaxed">{product.description}</p>
          <div className="border border-[#FAF6F1]/15 bg-[#111111] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#DE313B] mb-1">
              Pairing Suggestion
            </p>
            <p className="text-sm text-[#FAF6F1] leading-relaxed">{product.pairingTip}</p>
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={BUSINESS.links.swiggyDelivery}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-[#DE313B] text-[#FAF6F1] font-bold text-xs uppercase tracking-[0.12em] hover:bg-[#C0242D] transition-colors"
            >
              Order on Swiggy
            </a>
            <a
              href={BUSINESS.links.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 border border-[#FAF6F1]/30 text-[#FAF6F1] font-bold text-xs uppercase tracking-[0.12em] hover:border-[#DE313B] hover:text-[#DE313B] transition-colors"
            >
              View on Zomato
            </a>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

export function LegalDocModal({
  docType,
  onClose,
}: {
  docType: 'privacy' | 'terms';
  onClose: () => void;
}) {
  const doc = LEGAL_DOCS[docType];
  return (
    <ModalShell onClose={onClose} title={doc.title} maxWidthClass="max-w-2xl">
      <p className="text-xs uppercase tracking-[0.14em] text-[#DE313B] font-bold mb-6">{doc.updated}</p>
      <div className="space-y-6">
        {doc.sections.map((section) => (
          <div key={section.heading} className="space-y-2 border-b border-[#FAF6F1]/10 pb-5 last:border-b-0">
            <h4 className="font-bold text-base text-[#FAF6F1]">{section.heading}</h4>
            <p className="text-sm text-[#D8CFC6] leading-relaxed">{section.body}</p>
          </div>
        ))}
      </div>
    </ModalShell>
  );
}
