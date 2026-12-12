import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone, Star } from 'lucide-react';
import homeData from '../data/homeData.json';
import siteConfig from '../data/siteConfig.json';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { navigateTo } from '../utils/router';

interface HomePageProps {
  onOpenQuoteModal: (service?: string) => void;
}

export function HomePage({ onOpenQuoteModal }: HomePageProps) {
  const headlineParts = homeData.h1.split('Matters Most.');
  const headingParts = homeData.sections.coreCategories.heading.split('Security Solutions');

  return (
    <>
      <SEOHead
        title={homeData.seoTitle}
        description={homeData.metaDescription}
        canonicalPath={homeData.canonicalPath}
        schemaType="localBusiness"
      />

      {/* 1. Photorealistic Full-Bleed Architectural Hero */}
      <section className="relative overflow-hidden bg-[#051836] text-white min-h-[520px] lg:min-h-[580px] flex items-center">
        <img
          src={homeData.heroImage.src}
          alt={homeData.heroImage.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051836]/95 via-[#082452]/82 to-[#082452]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#051836]/75 via-transparent to-[#051836]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-0.5 bg-[#14d0fa]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-slate-100">
                  {homeData.kicker}
                </p>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.06] text-balance">
                {headlineParts.length > 1 ? (
                  <>
                    {headlineParts[0]}
                    <span className="text-[#14d0fa]">Matters Most.</span>
                  </>
                ) : (
                  homeData.h1
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl">
                {homeData.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0e4da4] hover:bg-[#1363c6] text-white font-bold text-sm shadow-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{homeData.heroPrimaryCta}</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('/services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/55 bg-[#051836]/50 hover:bg-[#051836]/80 text-white font-semibold text-sm backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{homeData.heroSecondaryCta}</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-2 flex items-center gap-4 max-w-md">
                <span className="hidden sm:block flex-1 h-px bg-[#14d0fa]/45" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-medium text-slate-200 whitespace-nowrap">
                  {homeData.heroSectors.join(' · ')}
                </p>
                <span className="hidden sm:block flex-1 h-px bg-[#14d0fa]/45" aria-hidden="true" />
              </div>
            </div>

            {/* Bottom-Right Overlay Card */}
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-md rounded-xl bg-[#051836]/85 backdrop-blur-md border border-white/15 p-5 sm:p-6 shadow-2xl">
                <p className="text-xs sm:text-sm font-extrabold tracking-wider uppercase text-white mb-4">
                  {homeData.heroPanel.titlePrefix}{' '}
                  <span className="text-[#14d0fa]">{homeData.heroPanel.titleHighlight}</span>
                </p>

                <div className="grid grid-cols-3 divide-x divide-white/20">
                  {homeData.heroPanel.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center text-center gap-2 px-2 first:pl-0 last:pr-0"
                    >
                      <ServiceIcon name={item.icon} className="w-6 h-6 text-white" />
                      <span className="text-[11px] font-bold uppercase tracking-wide text-slate-100 leading-tight">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Column Trust Bar Directly Below Hero */}
      <section className="bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-slate-200">
            {homeData.sections.valueStrip.map((item) => (
              <div key={item.title} className="flex items-center gap-3.5 lg:pl-6 first:pl-0">
                <div className="w-11 h-11 rounded-lg bg-[#f4f8fc] text-[#0e4da4] flex items-center justify-center shrink-0">
                  <ServiceIcon name={item.icon} className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#082452] leading-snug">{item.title}</h2>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Complete Electronic Security Solutions Visual Card Row */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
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
            <p className="text-base text-slate-600 leading-relaxed">
              {homeData.sections.coreCategories.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {homeData.sections.coreCategories.items.map((service) => (
              <a
                key={service.title}
                href={service.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(service.href);
                }}
                className="group bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-[#0e4da4]/50 overflow-hidden flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#082452]">
                    <img
                      src={service.image.src}
                      alt={service.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#051836]/75 via-[#051836]/15 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-2.5 left-3 w-8 h-8 rounded-lg bg-[#0e4da4] text-white flex items-center justify-center shadow-sm">
                      <ServiceIcon name={service.icon} className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <h3 className="text-sm font-bold text-[#082452] leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e4da4] group-hover:translate-x-0.5 transition-transform">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 bg-white rounded-xl border border-slate-200 px-6 py-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-700">
              <span className="font-bold text-[#082452]">Also installed & repaired:</span>
              {homeData.sections.coreCategories.additionalServices.map((extra, idx) => (
                <span key={extra.href} className="inline-flex items-center gap-3">
                  <a
                    href={extra.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(extra.href);
                    }}
                    className="font-medium text-[#0e4da4] hover:underline"
                  >
                    {extra.title}
                  </a>
                  {idx < homeData.sections.coreCategories.additionalServices.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">·</span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigateTo('/services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{homeData.sections.coreCategories.viewAllLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Trust Signals Strip */}
      <section className="bg-white py-16 lg:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                {homeData.sections.trustSignals.eyebrow}
              </p>
              <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight text-balance">
                {homeData.sections.trustSignals.heading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {homeData.sections.trustSignals.subheading}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {homeData.sections.trustSignals.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200 bg-[#f4f8fc] p-5 space-y-1.5"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#0e4da4] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-bold text-[#082452]">{metric.label}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{metric.context}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Residential vs Commercial Split with Photography */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
              {homeData.sections.sectorSplit.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
              {homeData.sections.sectorSplit.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {homeData.sections.sectorSplit.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {homeData.sections.sectorSplit.cards.map((card, index) => (
              <article
                key={card.title}
                className={`rounded-xl overflow-hidden flex flex-col justify-between border ${
                  index === 0
                    ? 'bg-white border-slate-200 text-slate-900'
                    : 'bg-[#082452] border-[#0e4da4] text-white'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#051836]">
                    <img
                      src={card.image.src}
                      alt={card.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#051836]/75 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <p className="absolute bottom-4 left-6 text-xs font-bold uppercase tracking-wider text-[#14d0fa]">
                      {card.tag}
                    </p>
                  </div>

                  <div className="p-7 sm:p-8 space-y-4">
                    <h3 className="text-2xl font-extrabold">{card.title}</h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        index === 0 ? 'text-slate-600' : 'text-slate-200'
                      }`}
                    >
                      {card.description}
                    </p>
                    <ul className="space-y-2.5 pt-1">
                      {card.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              index === 0 ? 'text-[#0e4da4]' : 'text-[#14d0fa]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 sm:pb-8">
                  <button
                    type="button"
                    onClick={() => navigateTo(card.ctaPath)}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      index === 0
                        ? 'bg-[#0e4da4] hover:bg-[#082452] text-white'
                        : 'bg-[#00b8e6] hover:bg-[#14d0fa] text-[#051836]'
                    }`}
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Recent Installations / Project Showcase */}
      <section className="bg-white py-16 lg:py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                {homeData.sections.projectShowcase.eyebrow}
              </p>
              <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight text-balance">
                {homeData.sections.projectShowcase.heading}
              </h2>
              <p className="text-base text-slate-600">
                {homeData.sections.projectShowcase.subheading}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 hover:border-[#0e4da4] text-sm font-semibold text-[#082452] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Book a Site Assessment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeData.sections.projectShowcase.items.map((project) => (
              <article
                key={project.title}
                className="rounded-xl border border-slate-200 bg-[#f4f8fc] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#082452]">
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0e4da4]">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#082452] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{project.scope}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client Review Highlights */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
              {homeData.sections.reviews.eyebrow}
            </p>
            <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight text-balance">
              {homeData.sections.reviews.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {homeData.sections.reviews.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {homeData.sections.reviews.items.map((review) => (
              <article
                key={review.author}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    "{review.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 text-xs">
                  <p className="font-bold text-[#082452] text-sm">{review.author}</p>
                  <p className="text-slate-600 mt-0.5">
                    {review.role} · {review.area}
                  </p>
                  <p className="text-[#0e4da4] font-semibold mt-1">{review.source}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom Conversion Banner */}
      <section className="bg-gradient-to-r from-[#051836] via-[#082452] to-[#0e4da4] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {homeData.sections.bottomCta.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              {homeData.sections.bottomCta.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#00b8e6] hover:bg-[#14d0fa] text-[#051836] font-bold text-sm transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/40 hover:bg-white/10 text-white font-semibold text-sm transition-colors cursor-pointer"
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
