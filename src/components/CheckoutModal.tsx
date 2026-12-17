import {
  CheckCircle2,
  CreditCard,
  Lock,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CartItem,
  CheckoutFormState,
  OrderConfirmation,
  PageRoute,
  PaymentMethod,
} from '../types/shop';
import {
  buildWhatsAppOrderConfirmationUrl,
  calculateCartTotals,
  CheckoutErrors,
  formatCardNumber,
  formatExpiry,
  formatINR,
  generateOrderId,
  validateCheckoutForm,
} from '../utils/commerce';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  promoCode: string | null;
  existingConfirmation: OrderConfirmation | null;
  onClose: () => void;
  onOrderConfirmed: (confirmation: OrderConfirmation) => void;
  onOpenPolicy: (route: PageRoute) => void;
}

const INITIAL_FORM: CheckoutFormState = {
  fullName: '',
  email: '',
  phone: '',
  addressLine1: '',
  city: '',
  state: '',
  postalCode: '',
  cardHolder: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvv: '',
  upiId: '',
};

export function CheckoutModal({
  open,
  items,
  promoCode,
  existingConfirmation,
  onClose,
  onOrderConfirmed,
  onOpenPolicy,
}: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormState>(INITIAL_FORM);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(
    existingConfirmation
  );

  useEffect(() => {
    setConfirmedOrder(existingConfirmation);
  }, [existingConfirmation]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const totals = calculateCartTotals(items, promoCode);

  const updateField = (field: keyof CheckoutFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form, paymentMethod);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const last4 = form.cardNumber.replace(/\D/g, '').slice(-4);
    const paymentLabel =
      paymentMethod === 'card'
        ? `Encrypted Card ending ${last4 || 'XXXX'}`
        : paymentMethod === 'upi'
        ? `Verified UPI (${form.upiId.trim()})`
        : 'Insured Cash on Delivery (OTP Verified)';

    const now = new Date();
    const dispatchDate = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);

    const order: OrderConfirmation = {
      orderId: generateOrderId(),
      placedAt: now.toISOString().slice(0, 10),
      estimatedDispatch: dispatchDate.toISOString().slice(0, 10),
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      shippingSummary: `${form.addressLine1.trim()}, ${form.city.trim()}, ${form.state.trim()} ${form.postalCode.trim()}`,
      paymentMethod,
      paymentLabel,
      items: [...items],
      subtotalInr: totals.subtotalInr,
      discountInr: totals.discountInr,
      shippingInr: totals.shippingInr,
      totalInr: totals.totalInr,
      promoCode,
    };

    setConfirmedOrder(order);
    onOrderConfirmed(order);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C060A]/75 p-3 backdrop-blur-sm sm:p-6"
    >
      <div className="relative max-h-[92vh] w-full max-w-[1040px] overflow-y-auto rounded-lg border border-[#D8C7AE] bg-[#FAF6F0] shadow-2xl">
        {/* Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E4D9C8] bg-[#FAF6F0]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-[#8E6520]" aria-hidden="true" />
            <h2
              id="checkout-modal-title"
              className="font-display text-2xl font-semibold text-[#320911]"
            >
              {confirmedOrder
                ? 'Order Confirmed — Insured Dispatch'
                : 'Shehzaadii Secure Checkout'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D8C7AE] bg-white text-[#4A121C] hover:bg-[#F3ECE1]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Confirmed Order Receipt Screen */}
        {confirmedOrder ? (
          <div className="p-6 sm:p-10" data-testid="order-confirmation-screen">
            <div className="mx-auto max-w-[700px] rounded-lg border border-[#D8C7AE] bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-1 h-7 w-7 shrink-0 text-[#8E6520]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#8E6520] uppercase">
                    256-Bit Encrypted Confirmation
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-semibold text-[#320911]">
                    Order #{confirmedOrder.orderId} Confirmed — Preparing Shipment
                  </h3>
                  <p className="mt-2 text-sm text-[#574145]">
                    Thank you, {confirmedOrder.customerName}. Your heirloom order
                    receipt has been generated for {confirmedOrder.email}. Estimated
                    insured vault dispatch: {confirmedOrder.estimatedDispatch}.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#F0E6D6] py-5 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-semibold tracking-[0.08em] text-[#8E6520] uppercase">
                    Insured Delivery Destination
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#241316]">
                    {confirmedOrder.customerName}
                  </p>
                  <p className="mt-0.5 text-[#574145]">
                    {confirmedOrder.shippingSummary}
                  </p>
                  <p className="tabular-nums mt-0.5 text-[#574145]">
                    Phone: {confirmedOrder.phone}
                  </p>
                </div>
                <div>
                  <p className="font-semibold tracking-[0.08em] text-[#8E6520] uppercase">
                    Payment &amp; Craft Verification
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#241316]">
                    {confirmedOrder.paymentLabel}
                  </p>
                  <p className="mt-0.5 text-[#574145]">
                    Authenticity &amp; IGI Certificates Enclosed
                  </p>
                </div>
              </div>

              {/* Itemized Receipt */}
              <div className="mt-5">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                  Ordered Pieces
                </p>
                <ul className="mt-3 divide-y divide-[#F0E6D6] text-sm">
                  {confirmedOrder.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.finish}-${item.size}`}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <div>
                        <p className="font-medium text-[#320911]">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-xs text-[#6A5357]">
                          {item.finish} · {item.size}
                        </p>
                      </div>
                      <span className="tabular-nums font-semibold text-[#241316]">
                        {formatINR(item.unitPriceInr * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-1.5 border-t border-[#E4D9C8] pt-4 text-sm">
                  <div className="flex justify-between text-[#574145]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {formatINR(confirmedOrder.subtotalInr)}
                    </span>
                  </div>
                  {confirmedOrder.discountInr > 0 && (
                    <div className="flex justify-between text-[#8E6520]">
                      <span>Privilege Savings ({confirmedOrder.promoCode})</span>
                      <span className="tabular-nums">
                        −{formatINR(confirmedOrder.discountInr)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#574145]">
                    <span>Insured Vault Courier</span>
                    <span className="tabular-nums">
                      {confirmedOrder.shippingInr === 0
                        ? 'Complimentary'
                        : formatINR(confirmedOrder.shippingInr)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-semibold text-[#320911]">
                    <span>Total Paid / Payable</span>
                    <span className="tabular-nums">
                      {formatINR(confirmedOrder.totalInr)}
                    </span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Concierge Redirect Action */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppOrderConfirmationUrl(confirmedOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#4A121C] px-5 text-sm font-medium text-[#FAF6F0] hover:bg-[#5E1825]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Continue on WhatsApp (+91 88518 52716)</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 items-center justify-center rounded-md border border-[#D8C7AE] px-5 text-sm font-medium text-[#4A121C] hover:bg-[#F3ECE1]"
                >
                  Return to Storefront
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Checkout Form + Summary */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12"
          >
            {/* Left Column: Shipping & Payment */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-lg border border-[#E4D9C8] bg-white p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold text-[#320911]">
                  1. Recipient &amp; Insured Delivery Address
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="chk-fullname"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Full Name (for Govt. ID Verification) *
                    </label>
                    <input
                      id="chk-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="e.g. Ananya Rathore"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#9E1C28]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="chk-email"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#9E1C28]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="chk-phone"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Mobile Number (Courier OTP) *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="10-digit mobile number"
                      className="tabular-nums mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#9E1C28]">{errors.phone}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="chk-address"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Street Address / Apartment / Landmark *
                    </label>
                    <input
                      id="chk-address"
                      type="text"
                      value={form.addressLine1}
                      onChange={(e) => updateField('addressLine1', e.target.value)}
                      placeholder="House / Flat No., Street, Locality"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                    />
                    {errors.addressLine1 && (
                      <p className="mt-1 text-xs text-[#9E1C28]">
                        {errors.addressLine1}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="chk-city"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="Jaipur"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-[#9E1C28]">{errors.city}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="chk-state"
                        className="block text-xs font-semibold text-[#4A121C]"
                      >
                        State *
                      </label>
                      <input
                        id="chk-state"
                        type="text"
                        value={form.state}
                        onChange={(e) => updateField('state', e.target.value)}
                        placeholder="Rajasthan"
                        className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                      />
                      {errors.state && (
                        <p className="mt-1 text-xs text-[#9E1C28]">{errors.state}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="chk-pin"
                        className="block text-xs font-semibold text-[#4A121C]"
                      >
                        PIN Code *
                      </label>
                      <input
                        id="chk-pin"
                        type="text"
                        maxLength={6}
                        value={form.postalCode}
                        onChange={(e) =>
                          updateField(
                            'postalCode',
                            e.target.value.replace(/\D/g, '').slice(0, 6)
                          )
                        }
                        placeholder="302003"
                        className="tabular-nums mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                      />
                      {errors.postalCode && (
                        <p className="mt-1 text-xs text-[#9E1C28]">
                          {errors.postalCode}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="rounded-lg border border-[#E4D9C8] bg-white p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold text-[#320911]">
                  2. Encrypted Payment Method
                </h3>

                <div
                  role="radiogroup"
                  aria-label="Choose payment method"
                  className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'card'}
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#4A121C] bg-[#4A121C] text-[#FAF6F0]'
                        : 'border-[#D8C7AE] bg-[#FAF6F0]/40 text-[#320911] hover:bg-[#F3ECE1]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <span>Card</span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'upi'}
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      paymentMethod === 'upi'
                        ? 'border-[#4A121C] bg-[#4A121C] text-[#FAF6F0]'
                        : 'border-[#D8C7AE] bg-[#FAF6F0]/40 text-[#320911] hover:bg-[#F3ECE1]'
                    }`}
                  >
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                    <span>UPI / Instant</span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'cod'}
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-xs font-semibold transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#4A121C] bg-[#4A121C] text-[#FAF6F0]'
                        : 'border-[#D8C7AE] bg-[#FAF6F0]/40 text-[#320911] hover:bg-[#F3ECE1]'
                    }`}
                  >
                    <Truck className="h-4 w-4" aria-hidden="true" />
                    <span>Insured COD</span>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="chk-cardholder"
                        className="block text-xs font-semibold text-[#4A121C]"
                      >
                        Name on Card *
                      </label>
                      <input
                        id="chk-cardholder"
                        type="text"
                        value={form.cardHolder}
                        onChange={(e) => updateField('cardHolder', e.target.value)}
                        placeholder="Ananya Rathore"
                        className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                      />
                      {errors.cardHolder && (
                        <p className="mt-1 text-xs text-[#9E1C28]">
                          {errors.cardHolder}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="chk-cardnum"
                        className="block text-xs font-semibold text-[#4A121C]"
                      >
                        Card Number *
                      </label>
                      <input
                        id="chk-cardnum"
                        type="text"
                        inputMode="numeric"
                        value={form.cardNumber}
                        onChange={(e) =>
                          updateField('cardNumber', formatCardNumber(e.target.value))
                        }
                        placeholder="4242 4242 4242 4242"
                        className="tabular-nums mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                      />
                      {errors.cardNumber && (
                        <p className="mt-1 text-xs text-[#9E1C28]">
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="chk-expiry"
                        className="block text-xs font-semibold text-[#4A121C]"
                      >
                        Expiry (MM/YY) *
                      </label>
                      <input
                        id="chk-expiry"
                        type="text"
                        inputMode="numeric"
                        value={form.cardExpiry}
                        onChange={(e) =>
                          updateField('cardExpiry', formatExpiry(e.target.value))
                        }
                        placeholder="08/29"
                        className="tabular-nums mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                      />
                      {errors.cardExpiry && (
                        <p className="mt-1 text-xs text-[#9E1C28]">
                          {errors.cardExpiry}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="chk-cvv"
                        className="block text-xs font-semibold text-[#4A121C]"
                      >
                        Security CVV *
                      </label>
                      <input
                        id="chk-cvv"
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={form.cardCvv}
                        onChange={(e) =>
                          updateField(
                            'cardCvv',
                            e.target.value.replace(/\D/g, '').slice(0, 4)
                          )
                        }
                        placeholder="•••"
                        className="tabular-nums mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                      />
                      {errors.cardCvv && (
                        <p className="mt-1 text-xs text-[#9E1C28]">{errors.cardCvv}</p>
                      )}
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="mt-5">
                    <label
                      htmlFor="chk-upi"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Verified UPI ID *
                    </label>
                    <input
                      id="chk-upi"
                      type="text"
                      value={form.upiId}
                      onChange={(e) => updateField('upiId', e.target.value)}
                      placeholder="ananya@okhdfcbank"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                    />
                    {errors.upiId && (
                      <p className="mt-1 text-xs text-[#9E1C28]">{errors.upiId}</p>
                    )}
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <p className="mt-4 rounded-md border border-[#E4D9C8] bg-[#FAF6F0] p-3.5 text-xs leading-relaxed text-[#574145]">
                    Pay by card, UPI, or cash at handover after inspecting the
                    tamper-evident vault seal. Govt. Photo ID and OTP verification
                    required upon delivery.
                  </p>
                )}
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-20 rounded-lg border border-[#E4D9C8] bg-white p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold text-[#320911]">
                  Order Summary
                </h3>

                <ul className="mt-4 divide-y divide-[#F0E6D6]">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.finish}-${item.size}`}
                      className="flex items-center gap-3 py-3"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-14 w-16 shrink-0 rounded object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#320911]">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-[#6A5357]">
                          {item.finish} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="tabular-nums text-sm font-semibold text-[#241316]">
                        {formatINR(item.unitPriceInr * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-2 border-t border-[#E4D9C8] pt-4 text-sm">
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
                  <div className="flex justify-between border-t border-[#F0E6D6] pt-3 text-base font-semibold text-[#320911]">
                    <dt>Total Payable</dt>
                    <dd className="tabular-nums">{formatINR(totals.totalInr)}</dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#4A121C] px-5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#5E1825]"
                >
                  <Lock className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Complete Secure Order — {formatINR(totals.totalInr)}</span>
                </button>

                <div className="mt-4 flex items-start gap-2 text-xs text-[#6A5357]">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6520]"
                    aria-hidden="true"
                  />
                  <p>
                    Protected by Shehzaadii’s{' '}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPolicy('refund');
                      }}
                      className="font-medium text-[#4A121C] underline underline-offset-2"
                    >
                      14-Day Return Policy
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenPolicy('shipping');
                      }}
                      className="font-medium text-[#4A121C] underline underline-offset-2"
                    >
                      Insured Delivery Guarantee
                    </button>
                    .
                  </p>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
