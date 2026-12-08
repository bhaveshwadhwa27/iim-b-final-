import React, { useState } from 'react';
import { CafeShowcaseSection } from './components/CafeShowcaseSection';
import { CategoriesSection } from './components/CategoriesSection';
import { FansReviewsSection } from './components/FansReviewsSection';
import { FeaturedMenuSection } from './components/FeaturedMenuSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import {
  LegalDocModal,
  PhotoLightboxModal,
  PrintedMenuModal,
  ProductDetailModal,
} from './components/Modals';
import { OrderCtaBanner } from './components/OrderCtaBanner';
import { StorySection } from './components/StorySection';
import { VisitCtaBanner } from './components/VisitCtaBanner';
import { FeaturedProduct, GalleryPhoto } from './data/ohDoughData';

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[];
    index: number;
  } | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<FeaturedProduct | null>(null);
  const [showMenuCards, setShowMenuCards] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <div className="min-h-screen bg-[#171717] text-[#FAF6F1]">
      <Header onOpenMenuCards={() => setShowMenuCards(true)} />

      <main>
        <HeroBanner />
        <StorySection />
        <CafeShowcaseSection />
        <OrderCtaBanner />
        <FansReviewsSection
          onOpenPhoto={(_photo, allPhotos, index) => setLightboxState({ photos: allPhotos, index })}
        />
        <CategoriesSection onOpenMenuCards={() => setShowMenuCards(true)} />
        <VisitCtaBanner />
        <FeaturedMenuSection
          onSelectProduct={(product) => setSelectedProduct(product)}
          onOpenMenuCards={() => setShowMenuCards(true)}
        />
      </main>

      <Footer
        onOpenPrivacy={() => setLegalModal('privacy')}
        onOpenTerms={() => setLegalModal('terms')}
        onOpenMenuCards={() => setShowMenuCards(true)}
      />

      {lightboxState && (
        <PhotoLightboxModal
          photos={lightboxState.photos}
          index={lightboxState.index}
          onNavigate={(nextIdx) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
          onClose={() => setLightboxState(null)}
        />
      )}

      {showMenuCards && <PrintedMenuModal onClose={() => setShowMenuCards(false)} />}

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {legalModal && (
        <LegalDocModal docType={legalModal} onClose={() => setLegalModal(null)} />
      )}
    </div>
  );
}
