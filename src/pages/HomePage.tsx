import { ArrowRight, Phone } from 'lucide-react';
import homeData from '../data/homeData.json';
import siteConfig from '../data/siteConfig.json';
import { HomeHero } from '../components/HomeHero';
import { GoogleReviews } from '../components/GoogleReviews';
import { PropertySelector } from '../components/PropertySelector';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { navigateTo } from '../utils/router';

interface HomePageProps {
  onOpenQuoteModal: (service?: string) => void;
}

export function HomePage({ onOpenQuoteModal }: HomePageProps) {
  const headingParts = homeData.sections.coreCategories.heading.split('Security Solutions');

  return (
    <>
      <SEOHead
        title={homeData.seoTitle}
        description={homeData.metaDescription}
        canonicalPath={homeData.canonicalPath}
        schemaType="localBusiness"
      />

      {/* 1. Hero */}
      <HomeHero onQuote={(service) => onOpenQuoteModal(service)} />

      {/* 2. Proof strip */}
      <section className="bg-white border-b border-slate-200 py-5">
        <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-x-10 gap-y-2.5 text-base font-bold text-[#082452] text-center">
          <li>Over 10 years of experience</li>
          <li>Johannesburg, Pretoria & Surrounding Areas</li>
          <li>1000+ Installations</li>
          <li>
            <a
              href="https://maps.app.goo.gl/kVZ67tZ95wRr9jPd9"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#0e4da4] transition-colors"
            >
              Read our Google reviews
            </a>
          </li>
        </ul>
      </section>

      {/* 3. Interactive "What do you need to secure?" Property Feature */}
      <PropertySelector onOpenQuoteModal={onOpenQuoteModal} />

      {/* 4. Core Electronic Security Solutions Visual Card Grid */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
              {headingParts.length > 1 ? (
                <>
                  {headingParts[0]}
                  <span className="text-[#0e4da4]">Security Solutions</span>
                </>
              ) : (
                homeData.sections.coreCategories.heading
              )}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {homeData.sections.coreCategories.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeData.sections.coreCategories.items.map((service) => (
              <a
                key={service.title}
                href={service.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(service.href);
                }}
                className="group bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-[#082452] overflow-hidden flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#082452]">
                    <img
                      src={service.image.src}
                      alt={service.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 motion-reduce:transform-none"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#051836]/70 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-4 w-10 h-10 rounded-lg bg-[#082452] text-white flex items-center justify-center shadow-sm">
                      <ServiceIcon name={service.icon} className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-2">
                    <h3 className="text-xl font-extrabold text-[#082452] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-base text-slate-700 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <span className="inline-flex items-center gap-1.5 text-base font-bold text-[#0e4da4] group-hover:translate-x-0.5 transition-transform">
                    <span>View service details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 bg-[#f4f8fc] rounded-xl border border-slate-200 p-5 sm:px-6 sm:py-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-base text-slate-700">
              <span className="font-bold text-[#082452]">Also installed &amp; repaired:</span>
              {homeData.sections.coreCategories.additionalServices.map((extra, idx) => (
                <span key={extra.href} className="inline-flex items-center gap-3">
                  <a
                    href={extra.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(extra.href);
                    }}
                    className="font-semibold text-[#0e4da4] hover:underline"
                  >
                    {extra.title}
                  </a>
                  {idx < homeData.sections.coreCategories.additionalServices.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigateTo('/services')}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-base font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{homeData.sections.coreCategories.viewAllLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Verified Track Record & Technical Installation Showcase */}
      <section className="bg-[#f4f8fc] py-14 sm:py-16 lg:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-3">
                <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
                  {homeData.sections.trustSignals.eyebrow}
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight leading-tight text-balance">
                  {homeData.sections.trustSignals.heading}
                </h2>
                <h3 className="text-lg sm:text-xl font-bold text-[#0e4da4] leading-snug">
                  {homeData.sections.trustSignals.subheading}
                </h3>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 border-l-4 border-l-[#082452] shadow-2xs space-y-1.5">
                <p className="text-sm font-extrabold uppercase tracking-wide text-[#082452]">
                  {homeData.sections.trustSignals.communicationCard.title}
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  {homeData.sections.trustSignals.communicationCard.body}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-3">
                {homeData.sections.trustSignals.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-base text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 text-base font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{homeData.sections.trustSignals.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <figure className="w-full rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <img
              src={homeData.sections.trustSignals.image.src}
              alt={homeData.sections.trustSignals.image.alt}
              loading="lazy"
              className="w-full aspect-[16/9] object-cover object-center"
            />
            <figcaption className="px-5 sm:px-6 py-4 text-base text-slate-700 border-t border-slate-200 bg-white">
              {homeData.sections.trustSignals.image.caption}
            </figcaption>
          </figure>

          <div className="pt-2 space-y-4">
            {homeData.sections.trustSignals.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:px-8 sm:py-6 grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-4 lg:gap-8"
              >
                <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                  <p className="text-3xl sm:text-4xl font-extrabold text-[#082452] tabular-nums leading-none shrink-0">
                    {metric.value}
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-[#0e4da4] leading-snug">
                    {metric.label}
                  </p>
                </div>
                <p className="lg:col-span-7 text-base text-slate-700 leading-relaxed lg:border-l lg:border-slate-200 lg:pl-8">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Top 5 Google Reviews */}
      <GoogleReviews />

      {/* 7. Bottom Conversion Banner */}
      <section className="bg-[#082452] text-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {homeData.sections.bottomCta.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {homeData.sections.bottomCta.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={siteConfig.contact.phoneHref}
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-[#082452] font-bold text-base transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 font-bold text-base transition-colors cursor-pointer"
            >
              <span>{homeData.sections.bottomCta.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
