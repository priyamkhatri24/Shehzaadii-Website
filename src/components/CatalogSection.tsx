import { Eye, MessageCircle, Search, Star } from 'lucide-react';
import { JewelleryCategory, Product, SortOption } from '../types/shop';
import { buildWhatsAppProductUrl, formatINR } from '../utils/commerce';

const CATEGORIES: JewelleryCategory[] = [
  'All',
  'Necklaces',
  'Earrings',
  'Bangles',
  'Rings',
  'Bridal Sets',
];

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: JewelleryCategory;
  searchQuery: string;
  sortBy: SortOption;
  ratingMap: Record<string, { average: number; count: number }>;
  onCategoryChange: (category: JewelleryCategory) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onInspectProduct: (product: Product) => void;
}

export function CatalogSection({
  products,
  selectedCategory,
  searchQuery,
  sortBy,
  ratingMap,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onInspectProduct,
}: CatalogSectionProps) {
  return (
    <section
      id="collections"
      aria-labelledby="collections-heading"
      className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-14 sm:px-8 lg:py-16"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#E4D9C8] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#8E6520] uppercase">
            Curated Heirloom Catalog &amp; Macro Gallery
          </p>
          <h2
            id="collections-heading"
            className="font-display text-balance mt-2 text-3xl font-semibold text-[#320911] sm:text-4xl"
          >
            The Royal Gold &amp; Ruby Collection
          </h2>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative min-w-[240px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6A5357]"
              aria-hidden="true"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Search jewellery by name, gemstone, or SKU
            </label>
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search ruby, polki, choker..."
              className="h-10 w-full rounded-md border border-[#D8C7AE] bg-white pr-3 pl-9 text-sm text-[#241316] placeholder:text-[#8B7579] focus:border-[#4A121C] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="catalog-sort" className="sr-only">
              Sort collection
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-10 rounded-md border border-[#D8C7AE] bg-white px-3 text-sm font-medium text-[#320911] focus:border-[#4A121C] focus:outline-none"
            >
              <option value="featured">Sort: Atelier Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter jewellery by category"
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(category)}
              className={`h-10 whitespace-nowrap shrink-0 rounded-md px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6862C] ${
                isActive
                  ? 'bg-[#4A121C] text-[#FAF6F0]'
                  : 'border border-[#E4D9C8] bg-white text-[#4A121C] hover:bg-[#F3ECE1]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Grid or Empty State */}
      {products.length === 0 ? (
        <div className="mt-12 rounded-lg border border-[#E4D9C8] bg-white p-12 text-center">
          <p className="font-display text-2xl font-semibold text-[#320911]">
            No pieces match your current selection
          </p>
          <p className="mt-2 text-sm text-[#6A5357]">
            Try clearing your search term or viewing all handcrafted categories.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex h-10 items-center rounded-md bg-[#4A121C] px-5 text-sm font-medium text-[#FAF6F0] hover:bg-[#5E1825]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          data-testid="product-grid"
        >
          {products.map((product) => {
            const ratingInfo = ratingMap[product.id];
            const whatsAppUrl = buildWhatsAppProductUrl({ product });

            return (
              <article
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#E4D9C8] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-14px_rgba(74,18,28,0.22)]"
              >
                {/* 4:3 High-Res Image Showcase */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE1]">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    aria-label={`Inspect high-resolution gallery for ${product.name}`}
                    className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B6862C]"
                  >
                    <img
                      src={product.primaryImage}
                      alt={`${product.name} — ${product.subtitle}`}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="absolute right-3 bottom-3 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/95 px-3 text-xs font-medium text-[#320911] opacity-95 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#B6862C]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#8E6520]" aria-hidden="true" />
                    <span>High-Res Gallery</span>
                  </button>
                </div>

                {/* Card Body — Identical Field Order Across All Cards */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6A5357]">
                      <span className="truncate font-medium tracking-[0.08em] text-[#8E6520] uppercase">
                        {product.category} · {product.weightGrams} g
                      </span>
                      <span className="shrink-0 text-[#6A5357]">
                        {product.stockStatus}
                      </span>
                    </div>

                    <h3 className="font-display mt-2 text-[1.4rem] leading-snug font-semibold text-[#320911]">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="text-left hover:text-[#8E6520] focus-visible:outline-2 focus-visible:outline-[#B6862C]"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-1 line-clamp-2 text-sm text-[#574145]">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#F0E6D6] pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="tabular-nums text-lg font-semibold text-[#241316]">
                          {formatINR(product.priceInr)}
                        </span>
                        {product.compareAtInr && (
                          <span className="tabular-nums text-xs text-[#8B7579] line-through">
                            {formatINR(product.compareAtInr)}
                          </span>
                        )}
                      </div>

                      {ratingInfo && (
                        <span className="tabular-nums inline-flex items-center gap-1 text-xs font-medium text-[#4A121C]">
                          <Star
                            className="h-3.5 w-3.5 fill-[#D4AF37] text-[#B6862C]"
                            aria-hidden="true"
                          />
                          <span>{ratingInfo.average.toFixed(1)}</span>
                          <span className="text-[#8B7579]">({ratingInfo.count})</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-4">
                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buy ${product.name} via WhatsApp concierge`}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#4A121C] px-4 text-xs font-medium text-[#FAF6F0] transition-colors duration-150 hover:bg-[#5E1825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6862C]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                        <span>Buy on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
