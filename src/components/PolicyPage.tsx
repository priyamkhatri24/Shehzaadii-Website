import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BUSINESS_ENTITY, POLICY_DOCUMENTS } from '../data/policies';
import { PageRoute } from '../types/shop';

interface PolicyPageProps {
  route: Exclude<PageRoute, 'store'>;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function PolicyPage({ route, onNavigate }: PolicyPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const navItems: Array<{ route: Exclude<PageRoute, 'store'>; label: string }> = [
    { route: 'contact', label: 'Contact Us' },
    { route: 'privacy', label: 'Privacy Policy' },
    { route: 'terms', label: 'Terms & Conditions' },
    { route: 'refund', label: 'Refund & Return Policy' },
    { route: 'shipping', label: 'Shipping & Delivery Policy' },
  ];

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes('@') || message.trim().length < 8) {
      setFormError('Please enter your name, valid email, and inquiry details.');
      return;
    }
    setFormError(null);
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const policyDoc = route !== 'contact' ? POLICY_DOCUMENTS[route] : null;

  return (
    <main className="mx-auto min-h-[70vh] max-w-[1280px] px-4 py-12 sm:px-8">
      <button
        type="button"
        onClick={() => onNavigate('store', 'top')}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#4A121C] hover:text-[#B6862C]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Shehzaadii Storefront</span>
      </button>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3">
          <div className="rounded-lg border border-[#E4D9C8] bg-white p-4">
            <p className="px-2 text-xs font-semibold tracking-[0.14em] text-[#8E6520] uppercase">
              Client Care &amp; Policies
            </p>
            <nav aria-label="Policy pages" className="mt-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                    route === item.route
                      ? 'bg-[#4A121C] text-[#FAF6F0]'
                      : 'text-[#320911] hover:bg-[#F3ECE1]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right Content Area */}
        <section className="lg:col-span-9">
          {route === 'contact' ? (
            <div className="space-y-8">
              <div className="rounded-lg border border-[#E4D9C8] bg-white p-6 sm:p-8">
                <p className="text-xs font-medium tracking-[0.16em] text-[#8E6520] uppercase">
                  Jaipur Flagship Atelier &amp; Concierge
                </p>
                <h1 className="font-display mt-2 text-3xl font-semibold text-[#320911] sm:text-4xl">
                  Contact {BUSINESS_ENTITY.brandName}
                </h1>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#574145]">
                  Connect with our master jewellers for bespoke bridal sizing,
                  craftsmanship consultations, private showroom appointments, or
                  order assistance.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#F0E6D6] pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B6862C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                        Atelier Address
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#241316]">
                        {BUSINESS_ENTITY.legalEntityName}
                      </p>
                      <p className="text-sm text-[#574145]">
                        {BUSINESS_ENTITY.addressLine1}
                      </p>
                      <p className="text-sm text-[#574145]">
                        {BUSINESS_ENTITY.cityStatePin}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#B6862C]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                          Phone &amp; WhatsApp Concierge
                        </p>
                        <a
                          href={BUSINESS_ENTITY.phoneHref}
                          className="tabular-nums mt-1 block text-sm font-semibold text-[#241316] hover:text-[#B6862C]"
                        >
                          {BUSINESS_ENTITY.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#B6862C]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                          Email
                        </p>
                        <a
                          href={`mailto:${BUSINESS_ENTITY.email}`}
                          className="mt-1 block text-sm font-semibold text-[#241316] hover:text-[#B6862C]"
                        >
                          {BUSINESS_ENTITY.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#B6862C]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold tracking-[0.08em] text-[#4A121C] uppercase">
                          Atelier Hours
                        </p>
                        <p className="mt-1 text-sm text-[#574145]">
                          {BUSINESS_ENTITY.hours}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={`https://wa.me/${BUSINESS_ENTITY.whatsappNumber}?text=${encodeURIComponent(
                      'Namaste Shehzaadii Concierge, I have an inquiry regarding your jewellery collection.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-[#4A121C] px-5 text-sm font-medium text-[#FAF6F0] hover:bg-[#5E1825]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Message on WhatsApp ({BUSINESS_ENTITY.phoneDisplay})</span>
                  </a>
                </div>
              </div>

              {/* Direct Inquiry Form */}
              <form
                onSubmit={handleInquirySubmit}
                noValidate
                className="rounded-lg border border-[#E4D9C8] bg-white p-6 sm:p-8"
              >
                <h2 className="font-display text-2xl font-semibold text-[#320911]">
                  Send an Atelier Inquiry
                </h2>

                {sent && (
                  <div
                    role="status"
                    className="mt-4 flex items-center gap-2 rounded-md border border-[#B6862C] bg-[#FAF6F0] p-3.5 text-sm font-medium text-[#320911]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#8E6520]" aria-hidden="true" />
                    <span>
                      Your inquiry has been logged. Our concierge will respond within 4
                      business hours.
                    </span>
                  </div>
                )}

                {formError && (
                  <p className="mt-3 text-xs font-medium text-[#9E1C28]">
                    {formError}
                  </p>
                )}

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm focus:border-[#4A121C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm focus:border-[#4A121C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] px-3 text-sm focus:border-[#4A121C] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-semibold text-[#4A121C]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about custom sizing, bridal consultations, or an existing order..."
                      className="mt-1.5 w-full rounded-md border border-[#D8C7AE] p-3 text-sm focus:border-[#4A121C] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-5 h-10 rounded-md bg-[#4A121C] px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#5E1825]"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          ) : policyDoc ? (
            <article className="rounded-lg border border-[#E4D9C8] bg-white p-6 sm:p-10">
              <p className="text-xs font-medium tracking-[0.16em] text-[#8E6520] uppercase">
                {BUSINESS_ENTITY.brandName} Policy Document · Updated{' '}
                {policyDoc.lastUpdated}
              </p>
              <h1 className="font-display mt-2 text-3xl font-semibold text-[#320911] sm:text-4xl">
                {policyDoc.title}
              </h1>
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#574145]">
                {policyDoc.subtitle}
              </p>

              <div className="mt-8 space-y-6 border-t border-[#F0E6D6] pt-6">
                {policyDoc.sections.map((section) => (
                  <div key={section.heading}>
                    <h2 className="font-display text-2xl font-semibold text-[#320911]">
                      {section.heading}
                    </h2>
                    <div className="mt-2 space-y-3 text-sm leading-relaxed text-[#463337]">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ) : null}
        </section>
      </div>
    </main>
  );
}
