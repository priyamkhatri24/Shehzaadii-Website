import { ArrowRight, Maximize2, ShieldCheck } from 'lucide-react';
import { Product } from '../types/shop';
import { formatINR } from '../utils/commerce';

interface HeroSectionProps {
  featuredProduct: Product;
  onExploreCollections: () => void;
  onInspectProduct: (product: Product) => void;
}

export function HeroSection({
  featuredProduct,
  onExploreCollections,
  onInspectProduct,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E4D9C8] bg-[#FAF6F0]"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-between py-2 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#8E6520] uppercase">
                Jaipur Heritage Atelier · Fine Kundan &amp; Ruby
              </p>
              <h1
                id="hero-heading"
                className="font-display text-balance mt-4 text-4xl leading-[1.08] font-semibold tracking-tight text-[#320911] sm:text-5xl lg:text-[3.5rem]"
              >
                Heirlooms Crafted in 22K Gold &amp; Burmese Ruby
              </h1>
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#574145]">
                Shehzaadii curates royal Kundan, uncut Polki, and kiln-fired
                maroon Meenakari jewellery handcrafted in Johari Bazaar. Every
                piece is photographed in macro detail and delivered in sealed
                insured vault packaging.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCollections}
                className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-md bg-[#4A121C] px-6 text-sm font-medium text-[#FAF6F0] transition-colors duration-150 hover:bg-[#5E1825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6862C]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onInspectProduct(featuredProduct)}
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-md border border-[#B6862C] bg-transparent px-5 text-sm font-medium text-[#4A121C] transition-colors duration-150 hover:bg-[#F3ECE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6862C]"
              >
                <Maximize2 className="h-4 w-4 text-[#B6862C]" aria-hidden="true" />
                <span>Inspect High-Res Gallery</span>
              </button>
            </div>
          </div>

          {/* Full-Bleed High-Resolution Hero Frame */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onInspectProduct(featuredProduct)}
              aria-label={`Inspect ${featuredProduct.name} in high-resolution gallery`}
              className="group relative block h-full min-h-[300px] w-full overflow-hidden rounded-lg border border-[#D8C7AE] bg-[#320911] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6862C]"
            >
              <img
                src={featuredProduct.primaryImage}
                alt={`${featuredProduct.name} — ${featuredProduct.subtitle}`}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] lg:aspect-[16/10]"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0409]/92 via-[#1A0409]/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:p-7">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#E6C98A] uppercase">
                    Signature Bridal Showcase · {featuredProduct.weightGrams} g
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#FAF6F0] sm:text-3xl">
                    {featuredProduct.name}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="tabular-nums text-lg font-semibold text-[#FAF6F0] sm:text-xl">
                    {formatINR(featuredProduct.priceInr)}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#E6C98A] underline-offset-4 group-hover:underline">
                    Open 2x Macro Gallery
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width Atelier Assurance Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E4D9C8] pt-6 sm:grid-cols-4 sm:gap-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6520] uppercase">
              Craft Standard
            </p>
            <p className="mt-1 text-sm font-semibold text-[#320911]">
              Handcrafted 22K Heritage Finish
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6520] uppercase">
              Gemstone Origin
            </p>
            <p className="mt-1 text-sm font-semibold text-[#320911]">
              Natural Ruby &amp; Polki
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8E6520] uppercase">
              Vault Logistics
            </p>
            <p className="mt-1 text-sm font-semibold text-[#320911]">
              100% Insured Delivery
            </p>
          </div>
          <div className="flex items-start gap-2">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#4A121C]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8E6520] uppercase">
                WhatsApp Concierge
              </p>
              <a
                href="https://wa.me/918851852716"
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums mt-1 block text-sm font-semibold text-[#320911] hover:text-[#B6862C]"
              >
                +91 88518 52716
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
