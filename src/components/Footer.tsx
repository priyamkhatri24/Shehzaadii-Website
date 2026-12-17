import { BUSINESS_ENTITY } from '../data/policies';
import { PageRoute } from '../types/shop';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#5E1825] bg-[#320911] text-[#EFE3CA]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Entity & Address */}
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold tracking-wide text-[#FAF6F0]">
              {BUSINESS_ENTITY.brandName}
            </p>
            <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#E4D5C7]">
              {BUSINESS_ENTITY.addressLine1}, {BUSINESS_ENTITY.cityStatePin}
            </p>
            <div className="mt-3 space-y-1 text-sm text-[#E4D5C7]">
              <p className="tabular-nums">
                Phone / WhatsApp:{' '}
                <a
                  href={`https://wa.me/${BUSINESS_ENTITY.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF6F0] underline underline-offset-4 hover:text-[#D4AF37]"
                >
                  {BUSINESS_ENTITY.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${BUSINESS_ENTITY.email}`}
                  className="text-[#FAF6F0] underline underline-offset-4 hover:text-[#D4AF37]"
                >
                  {BUSINESS_ENTITY.email}
                </a>
              </p>
            </div>
          </div>

          {/* Storefront Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37] uppercase">
              Atelier
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('store', 'collections')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Collections &amp; Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('store', 'heritage')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Craftsmanship &amp; Heritage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('store', 'reviews')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Customer Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D4AF37] uppercase">
              Policies &amp; Buyer Protection
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('refund')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Refund, Cancellation &amp; Return Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shipping')}
                  className="text-[#E9DDD2] hover:text-[#D4AF37]"
                >
                  Shipping &amp; Delivery Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#5E1825] pt-6 text-xs text-[#C7B4A5] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_ENTITY.legalEntityName}. All rights
            reserved.
          </p>
          <p>Handcrafted Jaipur Jewellery · Insured Vault Delivery Across India</p>
        </div>
      </div>
    </footer>
  );
}
