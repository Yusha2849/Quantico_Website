import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react';
import servicesData from '../data/servicesData.json';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServicesPageProps {
  onOpenQuoteModal: (service?: string) => void;
}

export function ServicesPage({ onOpenQuoteModal }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredServices =
    activeCategory === 'all'
      ? servicesData.servicesCatalog.items
      : servicesData.servicesCatalog.items.filter((svc) => svc.category === activeCategory);

  const headlineParts = servicesData.h1.split('Installations & Repairs');

  return (
    <>
      <SEOHead
        title={servicesData.seoTitle}
        description={servicesData.metaDescription}
        canonicalPath={servicesData.canonicalPath}
        schemaType="services"
      />

      {/* 1. Services Photorealistic Hero */}
      <section className="relative overflow-hidden bg-[#051836] text-white min-h-[460px] lg:min-h-[520px] flex items-center">
        <img
          src={servicesData.heroImage.src}
          alt={servicesData.heroImage.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051836]/95 via-[#082452]/85 to-[#082452]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
          <div className="max-w-2xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-[#14d0fa]" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#14d0fa]">
                {servicesData.kicker}
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-balance">
              {headlineParts.length > 1 ? (
                <>
                  {headlineParts[0]}
                  <span className="text-[#14d0fa]">Installations & Repairs</span>
                </>
              ) : (
                servicesData.h1
              )}
            </h1>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              {servicesData.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#00b8e6] hover:bg-[#14d0fa] text-[#051836] font-bold text-sm transition-colors cursor-pointer"
              >
                <span>{servicesData.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="flex items-center gap-2 text-sm text-slate-100 font-medium">
                <ShieldCheck className="w-5 h-5 text-[#14d0fa]" aria-hidden="true" />
                <span>Expert Installation & Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 5-Column Capability Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:divide-x lg:divide-slate-200">
            {servicesData.capabilityStrip.map((cap) => (
              <div key={cap.label} className="flex items-center gap-3 lg:pl-5 first:pl-0">
                <div className="w-9 h-9 rounded-lg bg-[#f4f8fc] text-[#0e4da4] flex items-center justify-center shrink-0">
                  <ServiceIcon name={cap.icon} className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#082452] leading-snug">
                  {cap.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Smarter Security Spotlight + Mobile Monitoring Photo */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                {servicesData.spotlight.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
                {servicesData.spotlight.heading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {servicesData.spotlight.description}
              </p>
              <ul className="space-y-3 pt-1">
                {servicesData.spotlight.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{servicesData.spotlight.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-[#082452] aspect-[4/3]">
                <img
                  src={servicesData.spotlightImage.src}
                  alt={servicesData.spotlightImage.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-Step Process Banner */}
      <section className="bg-[#f4f8fc] py-12 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-1.5">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                {servicesData.process.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082452] tracking-tight">
                {servicesData.process.heading}
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {servicesData.process.steps.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-xl border border-slate-200 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0e4da4] tabular-nums">{step.number}</span>
                    <ServiceIcon name={step.icon} className="w-5 h-5 text-[#0e4da4]" />
                  </div>
                  <h3 className="text-sm font-bold text-[#082452] leading-snug">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Complete 10-Service Visual Directory */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                {servicesData.servicesCatalog.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight">
                {servicesData.servicesCatalog.heading}
              </h2>
              <p className="text-base text-slate-600">
                {servicesData.servicesCatalog.subheading}
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#f4f8fc] border border-slate-200 rounded-lg shrink-0"
              role="group"
              aria-label="Filter security services by category"
            >
              {servicesData.servicesCatalog.categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0e4da4] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#082452] hover:bg-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#0e4da4]/50 hover:shadow-md transition-all"
              >
                <div>
                  {/* Dedicated Service Image Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#082452]">
                    <img
                      src={service.image.src}
                      alt={service.image.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#051836]/85 via-[#051836]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[#14d0fa] tabular-nums">
                          {service.number}. Installation & Repair
                        </p>
                        <h3 className="text-xl font-bold text-white">{service.title}</h3>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-[#0e4da4]/90 text-white flex items-center justify-center shrink-0">
                        <ServiceIcon name={service.icon} className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs leading-relaxed">
                      <div>
                        <p className="font-bold text-[#082452] mb-1">New Installations</p>
                        <p className="text-slate-600">{service.installScope}</p>
                      </div>
                      <div>
                        <p className="font-bold text-[#082452] mb-1">Repairs & Diagnostics</p>
                        <p className="text-slate-600">{service.repairScope}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Ideal for:</span> {service.idealFor}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(service.title)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#f4f8fc] hover:bg-[#0e4da4] text-[#0e4da4] hover:text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Quote This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Services FAQ Section */}
      <section className="bg-[#f4f8fc] py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
              Common Questions
            </p>
            <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight">
              Security Installation & Repair FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {servicesData.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#082452]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0e4da4] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
