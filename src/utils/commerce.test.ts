import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, INITIAL_REVIEWS } from '../data/catalog';
import {
  buildWhatsAppCartUrl,
  buildWhatsAppOrderConfirmationUrl,
  buildWhatsAppProductUrl,
  calculateCartTotals,
  computeReviewStats,
  evaluatePromoCode,
  filterAndSortProducts,
  formatCardNumber,
  formatExpiry,
  formatINR,
  validateCheckoutForm,
  validateReviewForm,
} from './commerce';
import { CartItem, CheckoutFormState } from '../types/shop';

test('filterAndSortProducts filters by category and search query and sorts by price', () => {
  const rings = filterAndSortProducts(PRODUCTS, {
    category: 'Rings',
    query: '',
    sort: 'featured',
  });
  assert.equal(rings.length, 1);
  assert.equal(rings[0].id, 'nizam-ruby-cocktail-ring');

  for (const product of PRODUCTS) {
    assert.ok(
      product.priceInr >= 1000 && product.priceInr <= 5000,
      `${product.name} priceInr (${product.priceInr}) should be within 1000-5000`
    );
    if (product.compareAtInr !== undefined) {
      assert.ok(
        product.compareAtInr >= product.priceInr && product.compareAtInr <= 5000,
        `${product.name} compareAtInr (${product.compareAtInr}) should be within priceInr-5000`
      );
    }
  }

  const polkiMatches = filterAndSortProducts(PRODUCTS, {
    category: 'All',
    query: 'polki',
    sort: 'price-asc',
  });
  assert.ok(polkiMatches.length >= 3);
  for (let i = 1; i < polkiMatches.length; i += 1) {
    assert.ok(polkiMatches[i].priceInr >= polkiMatches[i - 1].priceInr);
  }
});

test('evaluatePromoCode and calculateCartTotals handle discounts and insured shipping thresholds', () => {
  const lowCart: CartItem[] = [
    {
      productId: 'test-ring',
      name: 'Test Ring',
      sku: 'SHZ-1',
      imageUrl: '/img.jpg',
      unitPriceInr: 1450,
      finish: '22K Gold',
      size: 'US 7',
      quantity: 1,
    },
  ];
  const lowTotals = calculateCartTotals(lowCart, null);
  assert.equal(lowTotals.subtotalInr, 1450);
  assert.equal(lowTotals.shippingInr, 150);
  assert.equal(lowTotals.totalInr, 1600);
  assert.equal(lowTotals.qualifiesForFreeShipping, false);

  const royalTotals = calculateCartTotals(lowCart, 'royal10');
  assert.equal(royalTotals.discountInr, 145);
  assert.equal(royalTotals.shippingInr, 150);
  assert.equal(royalTotals.totalInr, 1455);

  const bridalPromoFail = evaluatePromoCode(1450, 'BRIDAL15');
  assert.equal(bridalPromoFail.valid, false);

  const highCart: CartItem[] = [
    { ...lowCart[0], unitPriceInr: 4850, quantity: 1 },
  ];
  const highTotals = calculateCartTotals(highCart, 'BRIDAL15');
  assert.equal(highTotals.discountInr, 728);
  assert.equal(highTotals.shippingInr, 0);
  assert.equal(highTotals.qualifiesForFreeShipping, true);
  assert.equal(highTotals.totalInr, 4122);
});

test('validateCheckoutForm rejects empty fields and accepts valid card or cod payloads', () => {
  const emptyForm: CheckoutFormState = {
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    addressLine1: '',
    city: '',
    state: '',
    postalCode: '12',
    cardHolder: '',
    cardNumber: '4242',
    cardExpiry: '13/99',
    cardCvv: '1',
    upiId: 'badupi',
  };

  const cardErrors = validateCheckoutForm(emptyForm, 'card');
  assert.ok(cardErrors.fullName);
  assert.ok(cardErrors.email);
  assert.ok(cardErrors.phone);
  assert.ok(cardErrors.addressLine1);
  assert.ok(cardErrors.postalCode);
  assert.ok(cardErrors.cardNumber);
  assert.ok(cardErrors.cardExpiry);
  assert.ok(cardErrors.cardCvv);

  const validForm: CheckoutFormState = {
    fullName: 'Ananya Rathore',
    email: 'ananya@example.com',
    phone: '9876543210',
    addressLine1: '18 Civil Lines, Near Raj Bhavan',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302006',
    cardHolder: 'Ananya Rathore',
    cardNumber: formatCardNumber('4242424242424242'),
    cardExpiry: formatExpiry('0829'),
    cardCvv: '842',
    upiId: 'ananya@okhdfcbank',
  };

  assert.deepEqual(validateCheckoutForm(validForm, 'card'), {});
  assert.deepEqual(validateCheckoutForm(validForm, 'upi'), {});
  assert.deepEqual(validateCheckoutForm(validForm, 'cod'), {});
});

test('validateReviewForm and computeReviewStats work accurately', () => {
  const badReview = validateReviewForm({
    authorName: 'A',
    city: '',
    productId: '',
    rating: 0,
    title: 'Hi',
    comment: 'Too short',
  });
  assert.ok(badReview.authorName);
  assert.ok(badReview.productId);
  assert.ok(badReview.rating);
  assert.ok(badReview.title);
  assert.ok(badReview.comment);

  const okReview = validateReviewForm({
    authorName: 'Priya Kapoor',
    city: 'Delhi',
    productId: 'noor-e-jahan-choker',
    rating: 5,
    title: 'Exquisite craftsmanship',
    comment: 'The gold finish and ruby clarity exceeded expectations.',
  });
  assert.deepEqual(okReview, {});

  const stats = computeReviewStats(INITIAL_REVIEWS);
  assert.equal(stats.total, INITIAL_REVIEWS.length);
  assert.ok(stats.average >= 4.5 && stats.average <= 5);
  assert.equal(
    stats.distribution.reduce((s, d) => s + d.count, 0),
    INITIAL_REVIEWS.length
  );
});

test('WhatsApp redirect URLs target 8851852716 with clear product and price details', () => {
  const productUrl = buildWhatsAppProductUrl({
    product: PRODUCTS[0],
    finish: '22K Antique Matte Gold',
    size: '20 in Matinee',
    quantity: 1,
  });
  assert.ok(productUrl.startsWith('https://wa.me/918851852716?text='));
  assert.ok(decodeURIComponent(productUrl).includes(PRODUCTS[0].name));
  assert.ok(decodeURIComponent(productUrl).includes(formatINR(PRODUCTS[0].priceInr)));

  const cartUrl = buildWhatsAppCartUrl(
    [
      {
        productId: PRODUCTS[1].id,
        name: PRODUCTS[1].name,
        sku: PRODUCTS[1].sku,
        imageUrl: PRODUCTS[1].primaryImage,
        unitPriceInr: PRODUCTS[1].priceInr,
        finish: '22K Antique Matte Gold',
        size: '14 in Collar',
        quantity: 1,
      },
    ],
    {
      itemCount: 1,
      subtotalInr: 185000,
      discountInr: 0,
      shippingInr: 0,
      totalInr: 185000,
      qualifiesForFreeShipping: true,
    }
  );
  assert.ok(cartUrl.startsWith('https://wa.me/918851852716?text='));
  assert.ok(decodeURIComponent(cartUrl).includes('Noor-e-Jahan Polki Choker'));

  const orderUrl = buildWhatsAppOrderConfirmationUrl({
    orderId: 'SHZ-991122',
    placedAt: '2026-12-15',
    estimatedDispatch: '2026-12-17',
    customerName: 'Ananya Rathore',
    email: 'ananya@example.com',
    phone: '9876543210',
    shippingSummary: '18 Civil Lines, Jaipur, Rajasthan 302006',
    paymentMethod: 'card',
    paymentLabel: 'Card ending 4242',
    items: [],
    subtotalInr: 185000,
    discountInr: 0,
    shippingInr: 0,
    totalInr: 185000,
    promoCode: null,
  });
  assert.ok(orderUrl.includes('918851852716'));
  assert.ok(decodeURIComponent(orderUrl).includes('SHZ-991122'));
});
