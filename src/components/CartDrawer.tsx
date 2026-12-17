import { Lock, MessageCircle, Minus, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CartItem } from '../types/shop';
import {
  buildWhatsAppCartUrl,
  calculateCartTotals,
  evaluatePromoCode,
  formatINR,
  FREE_INSURED_SHIPPING_THRESHOLD_INR,
} from '../utils/commerce';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  promoCode: string | null;
  onClose: () => void;
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onApplyPromo: (code: string | null) => void;
  onProceedToCheckout: () => void;
  onExploreCollection: () => void;
}

export function CartDrawer({
  open,
  items,
  promoCode,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onProceedToCheckout,
  onExploreCollection,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  useEffect(() => {
    setPromoInput(promoCode ?? '');
  }, [promoCode]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const totals = calculateCartTotals(items, promoCode);
  const whatsAppCartUrl = buildWhatsAppCartUrl(items, totals);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = evaluatePromoCode(totals.subtotalInr, promoInput);
    setPromoFeedback(res.message);
    if (res.valid && res.normalizedCode) {
      onApplyPromo(res.normalizedCode);
    } else {
      onApplyPromo(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C060A]/65 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-[460px] flex-col border-l border-[#D8C7AE] bg-[#FAF6F0] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E4D9C8] px-6 py-4">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-2xl font-semibold text-[#320911]"
            >
              Your Shopping Bag
            </h2>
            <p className="tabular-nums text-xs text-[#6A5357]">
              {totals.itemCount} {totals.itemCount === 1 ? 'heirloom' : 'heirlooms'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D8C7AE] bg-white text-[#4A121C] hover:bg-[#F3ECE1]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cart Items or Empty State */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <p className="font-display text-2xl font-semibold text-[#320911]">
              Your Shehzaadii bag is empty
            </p>
            <p className="mt-2 max-w-[30ch] text-sm text-[#6A5357]">
              Explore our handcrafted necklaces, jhumkas, and bridal pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreCollection();
              }}
              className="mt-6 inline-flex h-11 items-center rounded-md bg-[#4A121C] px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#5E1825]"
            >
              Explore Collection
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              {items.map((item, idx) => (
                <div
                  key={`${item.productId}-${item.finish}-${item.size}`}
                  className="flex gap-4 rounded-lg border border-[#E4D9C8] bg-white p-3.5"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-20 w-24 shrink-0 rounded-md object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-lg leading-tight font-semibold text-[#320911]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6A5357]">
                          {item.finish} · {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="rounded p-1 text-[#6A5357] hover:bg-[#F3ECE1] hover:text-[#9E1C28]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-[#D8C7AE]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(idx, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-[#4A121C] hover:bg-[#F3ECE1]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#241316]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(idx, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center text-[#4A121C] hover:bg-[#F3ECE1]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-semibold text-[#241316]">
                        {formatINR(item.unitPriceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Form */}
              <form
                onSubmit={handlePromoSubmit}
                className="rounded-lg border border-[#E4D9C8] bg-white p-4"
              >
                <label
                  htmlFor="promo-code-input"
                  className="block text-xs font-semibold text-[#4A121C]"
                >
                  Atelier Privilege Code
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try ROYAL10 or BRIDAL15"
                    className="h-9 flex-1 rounded-md border border-[#D8C7AE] px-3 text-xs uppercase placeholder:normal-case text-[#241316] focus:border-[#4A121C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 rounded-md border border-[#4A121C] px-3.5 text-xs font-medium text-[#4A121C] hover:bg-[#F3ECE1]"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className="mt-2 text-xs text-[#6A5357]">{promoFeedback}</p>
                )}
              </form>
            </div>

            {/* Totals & Checkout Actions */}
            <div className="border-t border-[#E4D9C8] bg-white p-6">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#6A5357]">Subtotal</dt>
                  <dd className="tabular-nums font-medium text-[#241316]">
                    {formatINR(totals.subtotalInr)}
                  </dd>
                </div>
                {totals.discountInr > 0 && (
                  <div className="flex justify-between text-[#8E6520]">
                    <dt>Privilege Savings ({promoCode})</dt>
                    <dd className="tabular-nums font-medium">
                      −{formatINR(totals.discountInr)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#6A5357]">Insured Vault Delivery</dt>
                  <dd className="tabular-nums font-medium text-[#241316]">
                    {totals.shippingInr === 0
                      ? 'Complimentary'
                      : formatINR(totals.shippingInr)}
                  </dd>
                </div>
                {!totals.qualifiesForFreeShipping && (
                  <p className="tabular-nums text-xs text-[#8E6520]">
                    Complimentary insured delivery on orders{' '}
                    {formatINR(FREE_INSURED_SHIPPING_THRESHOLD_INR)} &amp; above.
                  </p>
                )}
                <div className="flex justify-between border-t border-[#F0E6D6] pt-3 text-base font-semibold text-[#320911]">
                  <dt>Total Payable</dt>
                  <dd className="tabular-nums" data-testid="cart-total">
                    {formatINR(totals.totalInr)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#4A121C] px-4 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#5E1825]"
                >
                  <Lock className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Proceed to Secure Checkout</span>
                </button>

                <a
                  href={whatsAppCartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#B6862C] bg-[#FAF6F0] px-4 text-sm font-medium text-[#320911] transition-colors hover:bg-[#EFE3CA]"
                >
                  <MessageCircle className="h-4 w-4 text-[#8E6520]" aria-hidden="true" />
                  <span>Buy Bag via WhatsApp (+91 88518 52716)</span>
                </a>
              </div>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#6A5357]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#8E6520]" aria-hidden="true" />
                <span>256-bit TLS Encrypted · 14-Day Return Assurance</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
