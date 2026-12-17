import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Star,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MouseEvent, useEffect, useState } from 'react';
import { Product, Review } from '../types/shop';
import { buildWhatsAppProductUrl, formatINR } from '../utils/commerce';

interface ProductGalleryModalProps {
  product: Product | null;
  reviews: Review[];
  onClose: () => void;
}

export function ProductGalleryModal({
  product,
  reviews,
  onClose,
}: ProductGalleryModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [loupeActive, setLoupeActive] = useState(false);
  const [panOrigin, setPanOrigin] = useState({ x: 50, y: 50 });
  const [selectedFinish, setSelectedFinish] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) {
      return;
    }
    setSlideIndex(0);
    setLoupeActive(false);
    setPanOrigin({ x: 50, y: 50 });
    setSelectedFinish(product.finishes[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => (prev + 1) % product.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex(
          (prev) => (prev - 1 + product.gallery.length) % product.gallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const activeSlide = product.gallery[slideIndex] ?? product.gallery[0];
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const whatsAppUrl = buildWhatsAppProductUrl({
    product,
    finish: selectedFinish || product.finishes[0],
    size: selectedSize || product.sizes[0],
    quantity,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!loupeActive) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setPanOrigin({ x, y });
  };

  const baseScale = activeSlide.cropScale ?? 1;
  const effectiveScale = loupeActive ? Math.max(2.15, baseScale * 1.35) : baseScale;
  const effectiveOrigin = loupeActive
    ? `${panOrigin.x.toFixed(1)}% ${panOrigin.y.toFixed(1)}%`
    : activeSlide.cropOrigin ?? '50% 50%';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C060A]/75 p-3 backdrop-blur-sm sm:p-6"
    >
      <div className="relative max-h-[92vh] w-full max-w-[1160px] overflow-y-auto rounded-lg border border-[#D8C7AE] bg-[#FAF6F0] shadow-2xl">
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E4D9C8] bg-[#FAF6F0]/95 px-5 py-3.5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#8E6520] uppercase">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product gallery"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D8C7AE] bg-white text-[#4A121C] hover:bg-[#F3ECE1]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
          {/* Left Column: High-Resolution Interactive Gallery */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-20">
              <div
                onMouseMove={handleMouseMove}
                onClick={() => setLoupeActive((prev) => !prev)}
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#D8C7AE] bg-[#F3ECE1] ${
                  loupeActive ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              >
                <img
                  src={activeSlide.imageUrl}
                  alt={`${product.name} — ${activeSlide.label}`}
                  style={{
                    transform: `scale(${effectiveScale})`,
                    transformOrigin: effectiveOrigin,
                  }}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Bottom Caption Scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24060C]/80 via-[#24060C]/30 to-transparent p-4">
                  <p className="text-xs font-medium text-[#EFE3CA]">
                    {activeSlide.label} — {activeSlide.caption}
                  </p>
                </div>

                {/* Zoom Toggle Control */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLoupeActive((prev) => !prev);
                  }}
                  aria-label={loupeActive ? 'Exit 2x macro zoom' : 'Activate 2x macro zoom'}
                  className="absolute top-3 right-3 inline-flex h-9 items-center gap-1.5 rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/95 px-3 text-xs font-medium text-[#320911] shadow-sm hover:bg-white"
                >
                  {loupeActive ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5 text-[#4A121C]" aria-hidden="true" />
                      <span>Reset Zoom</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5 text-[#8E6520]" aria-hidden="true" />
                      <span>2x Macro Zoom</span>
                    </>
                  )}
                </button>

                {/* Prev / Next Gallery Slide Controls */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIndex(
                      (prev) =>
                        (prev - 1 + product.gallery.length) % product.gallery.length
                    );
                  }}
                  aria-label="Previous gallery view"
                  className="absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/90 text-[#320911] hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIndex((prev) => (prev + 1) % product.gallery.length);
                  }}
                  aria-label="Next gallery view"
                  className="absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/90 text-[#320911] hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Thumbnail Gallery Strip */}
              <div
                className="mt-3 grid grid-cols-3 gap-3"
                role="listbox"
                aria-label="Select gallery view"
              >
                {product.gallery.map((slide, idx) => {
                  const selected = idx === slideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setSlideIndex(idx);
                        setLoupeActive(false);
                      }}
                      className={`group overflow-hidden rounded-md border text-left transition-all ${
                        selected
                          ? 'border-[#4A121C] ring-2 ring-[#B6862C]/50'
                          : 'border-[#E4D9C8] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECE1]">
                        <img
                          src={slide.imageUrl}
                          alt={slide.label}
                          style={{
                            transform: `scale(${slide.cropScale ?? 1})`,
                            transformOrigin: slide.cropOrigin ?? '50% 50%',
                          }}
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <p className="truncate bg-white px-2.5 py-1.5 text-xs font-medium text-[#320911]">
                        {slide.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <h2
                id="pdp-modal-title"
                className="font-display text-3xl leading-tight font-semibold text-[#320911]"
              >
                {product.name}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#6A5357]">
                {product.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E4D9C8] pb-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="tabular-nums text-2xl font-semibold text-[#241316]">
                    {formatINR(product.priceInr)}
                  </span>
                  {product.compareAtInr && (
                    <span className="tabular-nums text-sm text-[#8B7579] line-through">
                      {formatINR(product.compareAtInr)}
                    </span>
                  )}
                  <span className="text-xs text-[#6A5357]">Incl. All Taxes</span>
                </div>

                {productReviews.length > 0 && (
                  <span className="tabular-nums inline-flex items-center gap-1 text-xs font-medium text-[#4A121C]">
                    <Star
                      className="h-3.5 w-3.5 fill-[#D4AF37] text-[#B6862C]"
                      aria-hidden="true"
                    />
                    <span>
                      {(
                        productReviews.reduce((s, r) => s + r.rating, 0) /
                        productReviews.length
                      ).toFixed(1)}
                    </span>
                    <span className="text-[#6A5357]">
                      ({productReviews.length}{' '}
                      {productReviews.length === 1 ? 'review' : 'reviews'})
                    </span>
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#463337]">
              {product.description}
            </p>
            <p className="rounded-md border border-[#E4D9C8] bg-white p-3.5 text-xs leading-relaxed text-[#574145]">
              <strong className="font-semibold text-[#4A121C]">Atelier Note:</strong>{' '}
              {product.craftsmanshipNote}
            </p>

            {/* Variant Selectors */}
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                  Gold Finish
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.finishes.map((finish) => (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`h-9 rounded-md px-3.5 text-xs font-medium transition-colors ${
                        selectedFinish === finish
                          ? 'bg-[#4A121C] text-[#FAF6F0]'
                          : 'border border-[#D8C7AE] bg-white text-[#320911] hover:bg-[#F3ECE1]'
                      }`}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                  Size / Fit
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-9 rounded-md px-3.5 text-xs font-medium transition-colors ${
                        selectedSize === size
                          ? 'bg-[#4A121C] text-[#FAF6F0]'
                          : 'border border-[#D8C7AE] bg-white text-[#320911] hover:bg-[#F3ECE1]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                  Quantity
                </span>
                <div className="inline-flex items-center rounded-md border border-[#D8C7AE] bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="h-9 w-9 text-sm font-medium text-[#4A121C] hover:bg-[#F3ECE1]"
                  >
                    −
                  </button>
                  <span className="tabular-nums w-10 text-center text-sm font-semibold text-[#241316]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    className="h-9 w-9 text-sm font-medium text-[#4A121C] hover:bg-[#F3ECE1]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Primary WhatsApp Purchase Action */}
            <div className="pt-1">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#4A121C] px-5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#5E1825]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>
                  Buy on WhatsApp — {formatINR(product.priceInr * quantity)} (+91 88518 52716)
                </span>
              </a>
            </div>

            {/* Specifications Table */}
            <div className="rounded-lg border border-[#E4D9C8] bg-white p-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#8E6520] uppercase">
                Craftsmanship &amp; Gemmological Specifications
              </p>
              <dl className="mt-3 divide-y divide-[#F0E6D6] text-xs">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 py-2"
                  >
                    <dt className="text-[#6A5357]">{spec.label}</dt>
                    <dd className="tabular-nums font-medium text-[#241316]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 py-2">
                  <dt className="text-[#6A5357]">Dispatch Window</dt>
                  <dd className="font-medium text-[#241316]">{product.deliveryDays}</dd>
                </div>
              </dl>
              <div className="mt-3 flex items-center gap-2 border-t border-[#F0E6D6] pt-3 text-xs text-[#4A121C]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#B6862C]" aria-hidden="true" />
                <span>Ships with sealed tamper-evident vault box &amp; authenticity certificate.</span>
              </div>
            </div>

            {/* Piece-Specific Verified Reviews */}
            {productReviews.length > 0 && (
              <div className="border-t border-[#E4D9C8] pt-4">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#8E6520] uppercase">
                  Client Impressions for This Piece
                </p>
                <div className="mt-3 space-y-3">
                  {productReviews.slice(0, 2).map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-md border border-[#E4D9C8] bg-white p-3.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#320911]">
                          {rev.authorName} · {rev.city}
                        </span>
                        <span className="tabular-nums font-medium text-[#8E6520]">
                          {rev.rating}.0 / 5
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#241316]">
                        {rev.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#574145]">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
