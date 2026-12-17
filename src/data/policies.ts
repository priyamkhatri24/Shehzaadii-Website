export const BUSINESS_ENTITY = {
  brandName: 'Shehzaadii',
  legalEntityName: 'Shehzaadii',
  legalDescriptor: 'Shehzaadii — Fine Jewellery Atelier',
  addressLine1: 'Haveli No. 42, Johari Bazaar, Badi Chaupar',
  cityStatePin: 'Jaipur, Rajasthan 302003, India',
  phoneDisplay: '+91 88518 52716',
  phoneHref: 'tel:+918851852716',
  whatsappNumber: '918851852716',
  email: 'concierge@shehzaadii.com',
  hours: 'Monday – Saturday, 10:30 AM – 7:30 PM IST',
};

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export interface PolicyDocument {
  id: 'privacy' | 'terms' | 'refund' | 'shipping';
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: PolicySection[];
}

export const POLICY_DOCUMENTS: Record<PolicyDocument['id'], PolicyDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'How Shehzaadii collects, protects, and uses your personal and order information.',
    lastUpdated: 'December 1, 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          'When you browse Shehzaadii, place an order, submit a customer review, or contact our atelier concierge, we collect only the information necessary to fulfill your request: your full name, email address, phone number, shipping address, and selected jewellery specifications.',
          'Payment card numbers and UPI credentials entered during checkout are transmitted over encrypted TLS sessions and are never stored in plain text in our application records.',
        ],
      },
      {
        heading: '2. How We Use Your Information',
        paragraphs: [
          'We use your contact and shipping details strictly to verify orders, arrange insured vault courier delivery, provide gemmological and authenticity certificates, and communicate order status updates via email or WhatsApp (+91 88518 52716).',
          'We do not sell, rent, or trade your personal information to third-party advertisers or data brokers.',
        ],
      },
      {
        heading: '3. Data Security & Retention',
        paragraphs: [
          'All customer order confirmations and shipping manifests are protected with access controls and retained only for statutory accounting, warranty, and authenticity verification obligations under Indian law.',
          'You may request access, correction, or deletion of your personal records at any time by writing to concierge@shehzaadii.com.',
        ],
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    subtitle: 'Governing terms for purchasing fine jewellery and bespoke services from Shehzaadii.',
    lastUpdated: 'December 1, 2026',
    sections: [
      {
        heading: '1. Entity & Authenticity',
        paragraphs: [
          'This digital storefront is operated by Shehzaadii (Haveli No. 42, Johari Bazaar, Jaipur, Rajasthan 302003). Every piece sold on this website undergoes strict quality inspection and ships with an authenticity certificate.',
        ],
      },
      {
        heading: '2. Pricing, Taxes & Availability',
        paragraphs: [
          'All listed prices are displayed clearly in Indian Rupees (INR) inclusive of standard artisan making charges. Because bullion and natural gemstone availability fluctuate, limited-edition and made-to-order heirlooms are confirmed upon order verification.',
          'In the rare event of a pricing or stock discrepancy, Shehzaadii will contact you prior to dispatch via phone or WhatsApp (+91 88518 52716) for confirmation or an immediate full refund.',
        ],
      },
      {
        heading: '3. Orders & Governing Law',
        paragraphs: [
          'Orders placed through our secure checkout or WhatsApp concierge constitute an offer to purchase subject to identity and address verification for insured courier dispatch. These terms are governed by the laws of India with exclusive jurisdiction in Jaipur, Rajasthan.',
        ],
      },
    ],
  },
  refund: {
    id: 'refund',
    title: 'Refund, Cancellation & Return Policy',
    subtitle: 'Transparent cancellation windows, quality inspection returns, and lifetime buyback terms.',
    lastUpdated: 'December 1, 2026',
    sections: [
      {
        heading: '1. Order Cancellation',
        paragraphs: [
          'In-stock orders may be cancelled within 24 hours of placement—or prior to insured courier handover, whichever is earlier—for a 100% refund to your original payment method.',
          'Made-to-order bridal sets and custom-sized rings or kadas may be cancelled within 24 hours of deposit confirmation before artisan bench work commences.',
        ],
      },
      {
        heading: '2. 14-Day Return & Exchange Eligibility',
        paragraphs: [
          'Unworn jewellery in original condition with intact Shehzaadii security tags, velvet vault box, and authenticity certificates is eligible for return or exchange within 14 calendar days of delivery.',
          'To initiate a return, contact our concierge at concierge@shehzaadii.com or WhatsApp +91 88518 52716 with your Order ID. Our insured logistics partner will arrange a tamper-evident reverse pickup.',
        ],
      },
      {
        heading: '3. Refund Processing Timeline',
        paragraphs: [
          'Upon receipt and gold/gemstone verification at our Jaipur atelier (completed within 48 business hours), approved refunds are credited within 5–7 business days to the original card, bank account, or UPI handle.',
        ],
      },
    ],
  },
  shipping: {
    id: 'shipping',
    title: 'Shipping & Delivery Policy',
    subtitle: 'Complimentary 100% insured vault courier delivery across India with signature verification.',
    lastUpdated: 'December 1, 2026',
    sections: [
      {
        heading: '1. Insured Vault Courier & Delivery Charges',
        paragraphs: [
          'Shehzaadii provides complimentary 100% transit-insured delivery on all orders of ₹2,500 and above. For orders below ₹2,500, a flat insured courier fee of ₹150 applies.',
          'Every shipment is dispatched via specialist high-value logistics partners (Sequel / BVC Logistics) in tamper-evident sealed packaging.',
        ],
      },
      {
        heading: '2. Dispatch & Transit Timelines',
        paragraphs: [
          'In-stock pieces undergo final quality assurance inspection and ship within 24–48 business hours, reaching metro cities within 3–5 business days and regional PIN codes within 5–7 business days.',
          'Made-to-order bridal ensembles require 10–14 business days for handcrafted completion prior to insured dispatch.',
        ],
      },
      {
        heading: '3. Recipient Verification at Delivery',
        paragraphs: [
          'For your security, our courier partner requires a valid government-issued photo ID and OTP confirmation from the named recipient upon delivery. Please inspect the tamper-evident seal before signing.',
        ],
      },
    ],
  },
};
