import { useEffect, useMemo, useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { PolicyPage } from './components/PolicyPage';
import { ProductGalleryModal } from './components/ProductGalleryModal';
import { ReviewsSection } from './components/ReviewsSection';
import { INITIAL_REVIEWS, PRODUCTS } from './data/catalog';
import {
  JewelleryCategory,
  PageRoute,
  Product,
  Review,
  SortOption,
} from './types/shop';
import { computeReviewStats, filterAndSortProducts } from './utils/commerce';

const REVIEWS_STORAGE_KEY = 'shehzaadii_reviews_v1';

function readReviewsStorage(fallback: Review[]): Review[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as Review[];
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('store');
  const [selectedCategory, setSelectedCategory] = useState<JewelleryCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [reviews, setReviews] = useState<Review[]>(() =>
    readReviewsStorage(INITIAL_REVIEWS)
  );
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const reviewStats = useMemo(() => computeReviewStats(reviews), [reviews]);

  const productRatingNumbers = useMemo(() => {
    const map: Record<string, number> = {};
    for (const [id, info] of Object.entries(reviewStats.byProductAverage)) {
      map[id] = info.average;
    }
    return map;
  }, [reviewStats.byProductAverage]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(PRODUCTS, {
        category: selectedCategory,
        query: searchQuery,
        sort: sortBy,
        ratingMap: productRatingNumbers,
      }),
    [selectedCategory, searchQuery, sortBy, productRatingNumbers]
  );

  const handleNavigate = (route: PageRoute, sectionId?: string) => {
    setActiveRoute(route);
    if (route === 'store') {
      if (sectionId && sectionId !== 'top') {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitReview = (review: Review) => {
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#241316]">
      <Header activeRoute={activeRoute} onNavigate={handleNavigate} />

      {activeRoute === 'store' ? (
        <main>
          <HeroSection
            featuredProduct={PRODUCTS[0]}
            onExploreCollections={() => handleNavigate('store', 'collections')}
            onInspectProduct={(p) => setInspectedProduct(p)}
          />

          <CatalogSection
            products={filteredProducts}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
            ratingMap={reviewStats.byProductAverage}
            onCategoryChange={setSelectedCategory}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onResetFilters={() => {
              setSelectedCategory('All');
              setSearchQuery('');
              setSortBy('featured');
            }}
            onInspectProduct={(p) => setInspectedProduct(p)}
          />

          <HeritageSection />

          <ReviewsSection
            reviews={reviews}
            products={PRODUCTS}
            onSubmitReview={handleSubmitReview}
          />
        </main>
      ) : (
        <PolicyPage route={activeRoute} onNavigate={handleNavigate} />
      )}

      <Footer onNavigate={handleNavigate} />

      <ProductGalleryModal
        product={inspectedProduct}
        reviews={reviews}
        onClose={() => setInspectedProduct(null)}
      />
    </div>
  );
}
