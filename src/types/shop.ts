export type JewelleryCategory =
  | 'All'
  | 'Necklaces'
  | 'Earrings'
  | 'Bangles'
  | 'Rings'
  | 'Bridal Sets';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc';

export type PageRoute =
  | 'store'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refund'
  | 'shipping';

export interface GallerySlide {
  id: string;
  label: string;
  caption: string;
  imageUrl: string;
  /** CSS transform origin & scale for macro high-res inspection views */
  cropOrigin?: string;
  cropScale?: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<JewelleryCategory, 'All'>;
  priceInr: number;
  compareAtInr?: number;
  karat: string;
  gemstones: string;
  weightGrams: number;
  deliveryDays: string;
  stockStatus: 'In Stock' | 'Made to Order' | 'Limited Edition';
  description: string;
  craftsmanshipNote: string;
  finishes: string[];
  sizes: string[];
  primaryImage: string;
  gallery: GallerySlide[];
  specs: ProductSpec[];
  featuredRank: number;
}

export interface CartItem {
  productId: string;
  name: string;
  sku: string;
  imageUrl: string;
  unitPriceInr: number;
  finish: string;
  size: string;
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  productName: string;
  authorName: string;
  city: string;
  rating: number; // 1 to 5
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export type PaymentMethod = 'card' | 'upi' | 'cod';

export interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  cardHolder: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  upiId: string;
}

export interface OrderConfirmation {
  orderId: string;
  placedAt: string;
  estimatedDispatch: string;
  customerName: string;
  email: string;
  phone: string;
  shippingSummary: string;
  paymentMethod: PaymentMethod;
  paymentLabel: string;
  items: CartItem[];
  subtotalInr: number;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  promoCode: string | null;
}
