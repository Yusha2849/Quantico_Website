import { ArrowRight, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import contactData from '../data/contactData.json';
import siteConfig from '../data/siteConfig.json';
import { PageHero } from '../components/PageHero';
import { QuoteForm } from '../components/QuoteForm';
import { SEOHead } from '../components/SEOHead';
import { navigateTo } from '../utils/router';

interface ContactPageProps {
  onOpenQuoteModal?: (service?: string) => void;
}

const MAP_SEARCH_QUERY = encodeURIComponent(
  'Quantico Security Solutions (Pty) Ltd Electronic Security Systems Johannesburg'
);
const GOOGLE_MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_SEARCH_QUERY}&output=embed`;
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_SEARCH_QUERY}`;

export function ContactPage({ onOpenQuoteModal }: ContactPageProps) {
  const handleHeroQuote = () => {
    if (onOpenQuoteModal) {
      onOpenQuoteModal();
    } else {
      const formEl = document.getElementById('contact-quote-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <SEOHead
        title={contactData.seoTitle}
        description={contactData.metaDescription}
        canonicalPath={contactData.canonicalPath}
        schemaType="localBusiness"
      />

      {/* 1. Compact Static Page Hero */}
      <PageHero
        compact
        eyebrow={contactData.hero.kicker}
        title={contactData.hero.heading}
        description={contactData.hero.description}
        imageSrc={contactData.hero.image.src}
        imageAlt={contactData.hero.image.alt}
        onQuote={handleHeroQuote}
      />

      {/* 2. Quote Form + Stretched Google Map (left) & Contact Details (right) */}
      <section className="bg-[#f4f8fc] py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Quote Form + Real Google Map directly underneath */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div
                id="contact-quote-form"
                className="scroll-mt-24 shrink-0 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs"
              >
                <div className="space-y-2 border-b border-slate-100 pb-4">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082452]">
                    {contactData.form.heading}
                  </h2>
                  <p className="text-base text-slate-700 leading-relaxed">
                    {contactData.form.subheading}
                  </p>
                </div>
                <QuoteForm />
              </div>

              {/* Embedded Google Map of Head Office (stretches to match right column bottom on lg+) */}
              <div className="flex-1 flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
                  <h2 className="text-lg font-extrabold text-[#082452]">
                    {contactData.map.heading}
                  </h2>
                  <a
                    href={GOOGLE_MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-base font-bold text-[#0e4da4] hover:underline"
                  >
                    <span>Get directions</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="relative w-full h-[360px] lg:h-auto lg:flex-1 lg:min-h-[320px] bg-slate-100">
                  <iframe
                    title="Quantico Security Solutions (Pty) Ltd Electronic Security Systems Johannesburg on Google Maps"
                    src={GOOGLE_MAP_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Office Photo + Direct Contact Details */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#082452] shrink-0">
                  <img
                    src={contactData.officeVisual.src}
                    alt={contactData.officeVisual.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#051836]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-3.5 left-5 right-5 text-sm font-semibold text-white">
                    {contactData.officeVisual.caption}
                  </p>
                </div>

                <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <h2 className="text-2xl font-extrabold text-[#082452]">
                        {contactData.channels.heading}
                      </h2>
                      <p className="text-base text-slate-700 leading-relaxed">
                        {contactData.channels.subheading}
                      </p>
                    </div>

                    <div className="space-y-3.5 text-base">
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="flex items-start gap-3.5 p-4 rounded-lg bg-[#f4f8fc] border border-slate-200 hover:border-[#082452] transition-colors"
                      >
                        <Phone
                          className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-600">
                            National Contact
                          </p>
                          <p className="text-lg font-extrabold text-[#082452] tabular-nums">
                            {siteConfig.contact.phoneDisplay}
                          </p>
                        </div>
                      </a>

                      <a
                        href={siteConfig.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3.5 p-4 rounded-lg bg-white border-2 border-[#ffb000] hover:bg-[#ffb000]/15 transition-colors"
                      >
                        <MessageCircle
                          className="w-5 h-5 text-[#082452] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-700">
                            WhatsApp Sales Department
                          </p>
                          <p className="text-lg font-extrabold text-[#082452] tabular-nums">
                            {siteConfig.contact.whatsappDisplay}
                          </p>
                        </div>
                      </a>

                      <a
                        href={siteConfig.contact.salesEmailHref}
                        className="flex items-start gap-3.5 p-4 rounded-lg bg-[#f4f8fc] border border-slate-200 hover:border-[#082452] transition-colors"
                      >
                        <Mail
                          className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-600">
                            Sales Department Email
                          </p>
                          <p className="text-base font-bold text-[#082452] break-all">
                            {siteConfig.contact.salesEmail}
                          </p>
                        </div>
                      </a>

                      <a
                        href={siteConfig.contact.emailHref}
                        className="flex items-start gap-3.5 p-4 rounded-lg bg-[#f4f8fc] border border-slate-200 hover:border-[#082452] transition-colors"
                      >
                        <Mail
                          className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-600">
                            General Enquiries
                          </p>
                          <p className="text-base font-bold text-[#082452] break-all">
                            {siteConfig.contact.email}
                          </p>
                        </div>
                      </a>

                      <div className="flex items-start gap-3.5 p-4 rounded-lg bg-[#082452] text-white">
                        <Clock
                          className="w-5 h-5 text-slate-200 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="w-full space-y-1">
                          <p className="text-sm font-bold uppercase tracking-wider text-slate-200">
                            Trading Hours
                          </p>
                          {siteConfig.contact.hours.map((row) => (
                            <div
                              key={row.days}
                              className="flex items-center justify-between gap-2 text-base"
                            >
                              <span className="font-medium text-slate-100">{row.days}</span>
                              <span className="font-bold text-white tabular-nums">
                                {row.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5 pt-2">
                        <MapPin
                          className="w-5 h-5 text-[#0e4da4] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-600">Head Office</p>
                          <address className="not-italic text-base text-slate-700 leading-relaxed mt-0.5">
                            {siteConfig.contact.address.fullFormatted}
                          </address>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-200">
                    <a
                      href="/service-areas"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/service-areas');
                      }}
                      className="min-h-[48px] w-full inline-flex items-center justify-between gap-2 px-5 py-3 rounded-lg bg-[#f4f8fc] hover:bg-[#082452] text-[#082452] hover:text-white border border-slate-200 text-base font-bold transition-colors"
                    >
                      <span>View Gauteng Service Areas</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
