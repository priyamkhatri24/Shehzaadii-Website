import { WHATSAPP_NUMBER } from '../data/catalog';
import {
  CartItem,
  CheckoutFormState,
  JewelleryCategory,
  OrderConfirmation,
  PaymentMethod,
  Product,
  Review,
  SortOption,
} from '../types/shop';

export const FREE_INSURED_SHIPPING_THRESHOLD_INR = 2500;
export const INSURED_SHIPPING_FEE_INR = 150;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    category: JewelleryCategory;
    query: string;
    sort: SortOption;
    ratingMap?: Record<string, number>;
  }
): Product[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      options.category === 'All' || product.category === options.category;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      product.name,
      product.subtitle,
      product.category,
      product.gemstones,
      product.karat,
      product.sku,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (options.sort) {
      case 'price-asc':
        return a.priceInr - b.priceInr;
      case 'price-desc':
        return b.priceInr - a.priceInr;
      case 'rating-desc': {
        const ratingA = options.ratingMap?.[a.id] ?? 5;
        const ratingB = options.ratingMap?.[b.id] ?? 5;
        if (ratingB !== ratingA) {
          return ratingB - ratingA;
        }
        return a.featuredRank - b.featuredRank;
      }
      case 'featured':
      default:
        return a.featuredRank - b.featuredRank;
    }
  });

  return sorted;
}

export interface PromoEvaluation {
  valid: boolean;
  normalizedCode: string | null;
  discountInr: number;
  message: string;
}

export function evaluatePromoCode(subtotalInr: number, rawCode: string): PromoEvaluation {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return {
      valid: false,
      normalizedCode: null,
      discountInr: 0,
      message: 'Enter a privilege code to apply.',
    };
  }

  if (code === 'ROYAL10') {
    const discountInr = Math.round(subtotalInr * 0.1);
    return {
      valid: true,
      normalizedCode: 'ROYAL10',
      discountInr,
      message: 'ROYAL10 applied — 10% atelier privilege savings.',
    };
  }

  if (code === 'BRIDAL15') {
    if (subtotalInr < 4000) {
      return {
        valid: false,
        normalizedCode: null,
        discountInr: 0,
        message: 'BRIDAL15 requires a bag subtotal of at least ₹4,000.',
      };
    }
    const discountInr = Math.round(subtotalInr * 0.15);
    return {
      valid: true,
      normalizedCode: 'BRIDAL15',
      discountInr,
      message: 'BRIDAL15 applied — 15% bridal trousseau savings.',
    };
  }

  return {
    valid: false,
    normalizedCode: null,
    discountInr: 0,
    message: 'Unrecognized code. Try ROYAL10 or BRIDAL15.',
  };
}

export interface CartTotals {
  itemCount: number;
  subtotalInr: number;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  qualifiesForFreeShipping: boolean;
}

export function calculateCartTotals(
  items: CartItem[],
  promoCode: string | null
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalInr = items.reduce(
    (sum, item) => sum + item.unitPriceInr * item.quantity,
    0
  );

  const promo = promoCode ? evaluatePromoCode(subtotalInr, promoCode) : null;
  const discountInr = promo?.valid ? promo.discountInr : 0;
  const afterDiscount = Math.max(0, subtotalInr - discountInr);

  const qualifiesForFreeShipping =
    afterDiscount === 0 || afterDiscount >= FREE_INSURED_SHIPPING_THRESHOLD_INR;

  const shippingInr =
    items.length === 0 || qualifiesForFreeShipping ? 0 : INSURED_SHIPPING_FEE_INR;

  const totalInr = afterDiscount + shippingInr;

  return {
    itemCount,
    subtotalInr,
    discountInr,
    shippingInr,
    totalInr,
    qualifiesForFreeShipping,
  };
}

export function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutFormState, string>>;

export function validateCheckoutForm(
  form: CheckoutFormState,
  paymentMethod: PaymentMethod
): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the recipient full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address for receipt delivery.';
  }

  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (form.addressLine1.trim().length < 6) {
    errors.addressLine1 = 'Enter your complete street address / haveli / flat number.';
  }

  if (form.city.trim().length < 2) {
    errors.city = 'City is required.';
  }

  if (form.state.trim().length < 2) {
    errors.state = 'State is required.';
  }

  const pinDigits = form.postalCode.replace(/\D/g, '');
  if (pinDigits.length !== 6) {
    errors.postalCode = 'Enter a valid 6-digit PIN code.';
  }

  if (paymentMethod === 'card') {
    if (form.cardHolder.trim().length < 2) {
      errors.cardHolder = 'Enter the name printed on your card.';
    }
    const cardDigits = form.cardNumber.replace(/\D/g, '');
    if (cardDigits.length !== 16) {
      errors.cardNumber = 'Enter a valid 16-digit card number.';
    }
    const expMatch = /^(\d{2})\/(\d{2})$/.exec(form.cardExpiry.trim());
    if (!expMatch) {
      errors.cardExpiry = 'Use MM/YY format.';
    } else {
      const month = Number(expMatch[1]);
      if (month < 1 || month > 12) {
        errors.cardExpiry = 'Invalid expiry month.';
      }
    }
    const cvvDigits = form.cardCvv.replace(/\D/g, '');
    if (cvvDigits.length < 3 || cvvDigits.length > 4) {
      errors.cardCvv = 'Enter 3 or 4 digit CVV.';
    }
  }

  if (paymentMethod === 'upi') {
    const upiRegex = /^[\w.-]{2,}@[a-zA-Z]{2,}$/;
    if (!upiRegex.test(form.upiId.trim())) {
      errors.upiId = 'Enter a valid UPI ID (e.g. name@okaxis).';
    }
  }

  return errors;
}

export interface ReviewFormInput {
  authorName: string;
  city: string;
  productId: string;
  rating: number;
  title: string;
  comment: string;
}

export type ReviewErrors = Partial<Record<keyof ReviewFormInput, string>>;

export function validateReviewForm(input: ReviewFormInput): ReviewErrors {
  const errors: ReviewErrors = {};

  if (input.authorName.trim().length < 2) {
    errors.authorName = 'Please enter your name.';
  }
  if (!input.productId.trim()) {
    errors.productId = 'Please select the jewellery piece you purchased.';
  }
  if (input.rating < 1 || input.rating > 5) {
    errors.rating = 'Select a star rating from 1 to 5.';
  }
  if (input.title.trim().length < 4) {
    errors.title = 'Add a short headline for your review (at least 4 characters).';
  }
  if (input.comment.trim().length < 12) {
    errors.comment = 'Please share at least 12 characters about craftsmanship or fit.';
  }

  return errors;
}

export interface ReviewStats {
  average: number;
  total: number;
  distribution: Array<{ stars: number; count: number; percentage: number }>;
  byProductAverage: Record<string, { average: number; count: number }>;
}

export function computeReviewStats(reviews: Review[]): ReviewStats {
  const total = reviews.length;
  const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  const productBuckets: Record<string, { sum: number; count: number }> = {};

  let totalSum = 0;
  for (const rev of reviews) {
    const clamped = Math.min(5, Math.max(1, Math.round(rev.rating)));
    counts[clamped] += 1;
    totalSum += rev.rating;

    if (!productBuckets[rev.productId]) {
      productBuckets[rev.productId] = { sum: 0, count: 0 };
    }
    productBuckets[rev.productId].sum += rev.rating;
    productBuckets[rev.productId].count += 1;
  }

  const average = total > 0 ? Number((totalSum / total).toFixed(1)) : 0;
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: counts[stars],
    percentage: total > 0 ? Math.round((counts[stars] / total) * 100) : 0,
  }));

  const byProductAverage: Record<string, { average: number; count: number }> = {};
  for (const [productId, bucket] of Object.entries(productBuckets)) {
    byProductAverage[productId] = {
      average: Number((bucket.sum / bucket.count).toFixed(1)),
      count: bucket.count,
    };
  }

  return {
    average,
    total,
    distribution,
    byProductAverage,
  };
}

export function generateOrderId(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `SHZ-${num}`;
}

export function buildWhatsAppProductUrl(params: {
  product: Product;
  finish?: string;
  size?: string;
  quantity?: number;
}): string {
  const qty = params.quantity ?? 1;
  const finish = params.finish ?? params.product.finishes[0];
  const size = params.size ?? params.product.sizes[0];
  const total = formatINR(params.product.priceInr * qty);

  const lines = [
    `Namaste Shehzaadii Concierge,`,
    `I would like to buy the following piece:`,
    `• Piece: ${params.product.name} (${params.product.sku})`,
    `• Finish: ${finish}`,
    `• Size: ${size}`,
    `• Quantity: ${qty}`,
    `• Price: ${total}`,
    `Please guide me with availability and purchase confirmation.`,
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppCartUrl(items: CartItem[], totals: CartTotals): string {
  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.sku}) — ${item.finish}, ${item.size} × ${item.quantity} (${formatINR(item.unitPriceInr * item.quantity)})`
  );

  const lines = [
    `Namaste Shehzaadii Concierge,`,
    `I would like to purchase the following pieces from my Shehzaadii bag:`,
    ...itemLines,
    `Total Payable: ${formatINR(totals.totalInr)}`,
    `Please confirm my order and insured delivery details.`,
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppOrderConfirmationUrl(order: OrderConfirmation): string {
  const itemLines = order.items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.finish}, ${item.size}) × ${item.quantity} — ${formatINR(item.unitPriceInr * item.quantity)}`
  );

  const lines = [
    `Namaste Shehzaadii Concierge,`,
    `I have placed Order #${order.orderId}:`,
    ...itemLines,
    `Total: ${formatINR(order.totalInr)} (${order.paymentLabel})`,
    `Recipient: ${order.customerName} (${order.phone})`,
    `Delivery Address: ${order.shippingSummary}`,
    `Please share my order verification & insured dispatch tracking.`,
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
