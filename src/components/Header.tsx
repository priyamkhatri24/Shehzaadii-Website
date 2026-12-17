import { Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_NUMBER } from '../data/catalog';
import { PageRoute } from '../types/shop';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4D9C8] bg-[#FAF6F0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-8">
        {/* Zone 1: Brand Mark (single clean logo element) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('store', 'top');
          }}
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6862C]"
          aria-label="Shehzaadii Home"
        >
          <img
            src="/assets/aistudio/logo_eb871fae.png"
            alt="Shehzaadii"
            className="h-11 w-auto object-contain sm:h-[52px]"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#4A121C] md:flex"
        >
          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('store', 'collections');
            }}
            className="whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors duration-150 hover:border-[#B6862C] hover:text-[#B6862C]"
          >
            Collections
          </a>
          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('store', 'collections');
            }}
            className="whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors duration-150 hover:border-[#B6862C] hover:text-[#B6862C]"
          >
            High-Res Gallery
          </a>
          <a
            href="#heritage"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('store', 'heritage');
            }}
            className="whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors duration-150 hover:border-[#B6862C] hover:text-[#B6862C]"
          >
            Heritage
          </a>
          <a
            href="#reviews"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('store', 'reviews');
            }}
            className="whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors duration-150 hover:border-[#B6862C] hover:text-[#B6862C]"
          >
            Reviews
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className={`whitespace-nowrap shrink-0 border-b pb-0.5 transition-colors duration-150 ${
              activeRoute === 'contact'
                ? 'border-[#B6862C] text-[#B6862C]'
                : 'border-transparent hover:border-[#B6862C] hover:text-[#B6862C]'
            }`}
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Single Primary WhatsApp Action (+ compact mobile menu trigger) */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order via WhatsApp concierge +91 88518 52716"
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#4A121C] px-4 py-2 text-sm font-medium text-[#FAF6F0] transition-colors duration-150 hover:bg-[#5E1825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6862C]"
          >
            <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E4D9C8] text-[#4A121C] transition-colors hover:bg-[#F3ECE1] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E4D9C8] bg-[#FAF6F0] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3 text-sm font-medium text-[#4A121C]">
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('store', 'collections');
              }}
              className="py-1.5"
            >
              Collections
            </a>
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('store', 'collections');
              }}
              className="py-1.5"
            >
              High-Res Gallery
            </a>
            <a
              href="#heritage"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('store', 'heritage');
              }}
              className="py-1.5"
            >
              Heritage
            </a>
            <a
              href="#reviews"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('store', 'reviews');
              }}
              className="py-1.5"
            >
              Reviews
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="py-1.5"
            >
              Contact Us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
