import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import residentialData from '../data/residentialData.json';
import siteConfig from '../data/siteConfig.json';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { navigateTo } from '../utils/router';

interface ResidentialPageProps {
  onOpenQuoteModal: (service?: string) => void;
}

export function ResidentialPage({ onOpenQuoteModal }: ResidentialPageProps) {
  const headlineParts = residentialData.h1.split('with Quantico');

  return (
    <>
      <SEOHead
        title={residentialData.seoTitle}
        description={residentialData.metaDescription}
        canonicalPath={residentialData.canonicalPath}
        schemaType="residential"
      />

      {/* 1. Residential Photorealistic Hero */}
      <section className="relative overflow-hidden bg-[#051836] text-white min-h-[480px] lg:min-h-[540px] flex items-center">
        <img
          src={residentialData.heroImage.src}
          alt={residentialData.heroImage.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051836]/95 via-[#082452]/82 to-[#082452]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-0.5 bg-[#14d0fa]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#14d0fa]">
                  {residentialData.kicker}
                </p>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-balance">
                {headlineParts.length > 1 ? (
                  <>
                    {headlineParts[0]}
                    <span className="text-[#14d0fa]">with Quantico</span>
                  </>
                ) : (
                  residentialData.h1
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl">
                {residentialData.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#00b8e6] hover:bg-[#14d0fa] text-[#051836] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{residentialData.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('/services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/50 bg-[#051836]/45 hover:bg-[#051836]/75 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{residentialData.heroSecondaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="w-full max-w-sm bg-[#051836]/85 backdrop-blur-md border border-white/15 rounded-xl p-5 flex flex-col justify-between gap-3.5 shadow-2xl">
                {residentialData.heroHighlights.map((item) => (
                  <div key={item.label} className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-full border border-[#14d0fa]/60 bg-[#082452] text-[#14d0fa] flex items-center justify-center shrink-0">
                      <ServiceIcon name={item.icon} className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-100 leading-snug">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Column Trust Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-slate-200">
            {residentialData.sections.trustStrip.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5 lg:pl-6 first:pl-0">
                <div className="w-10 h-10 rounded-lg bg-[#f4f8fc] text-[#0e4da4] flex items-center justify-center shrink-0">
                  <ServiceIcon name={item.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#082452]">{item.title}</h2>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Tailored Home Security Photo Cards */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                {residentialData.sections.solutionsIntro.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
                {residentialData.sections.solutionsIntro.heading}
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {residentialData.sections.solutionsIntro.description}
              </p>
              <button
                type="button"
                onClick={() => navigateTo('/services')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{residentialData.sections.solutionsIntro.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {residentialData.sections.residentialSolutions.map((solution) => (
              <article
                key={solution.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#082452]">
                    <img
                      src={solution.image.src}
                      alt={solution.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#051836]/85 via-[#051836]/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#14d0fa]">
                          {solution.accentLabel}
                        </p>
                        <h3 className="text-lg font-bold text-white">{solution.title}</h3>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-[#0e4da4]/90 text-white flex items-center justify-center shrink-0">
                        <ServiceIcon name={solution.icon} className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed">{solution.summary}</p>
                    <ul className="space-y-2">
                      {solution.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(solution.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-[#0e4da4] hover:bg-[#f4f8fc] text-sm font-semibold text-[#082452] transition-colors cursor-pointer"
                  >
                    <span>Request {solution.title} Quote</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Workmanship Guarantee Split with Technical Team Photo */}
      <section className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#f4f8fc] border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[260px] bg-[#082452]">
              <img
                src={residentialData.sections.homeownerChecklist.image.src}
                alt={residentialData.sections.homeownerChecklist.image.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-8 lg:p-10 space-y-6 flex flex-col justify-center">
              <div className="space-y-2.5">
                <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                  {residentialData.sections.homeownerChecklist.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082452] tracking-tight">
                  {residentialData.sections.homeownerChecklist.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {residentialData.sections.homeownerChecklist.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {residentialData.sections.homeownerChecklist.items.map((item) => (
                  <div key={item} className="bg-white rounded-lg border border-slate-200 p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm font-medium text-slate-800 leading-snug">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Banner */}
      <section className="bg-gradient-to-r from-[#051836] via-[#082452] to-[#0e4da4] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {residentialData.sections.bottomCta.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              {residentialData.sections.bottomCta.subheading}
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
              <span>{siteConfig.primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
