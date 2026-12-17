import { ArrowRight, MapPin } from 'lucide-react';
import aboutData from '../data/aboutData.json';
import siteConfig from '../data/siteConfig.json';
import { PageHero } from '../components/PageHero';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { navigateTo } from '../utils/router';

interface AboutPageProps {
  onOpenQuoteModal: (service?: string) => void;
}

export function AboutPage({ onOpenQuoteModal }: AboutPageProps) {
  return (
    <>
      <SEOHead
        title={aboutData.seoTitle}
        description={aboutData.metaDescription}
        canonicalPath={aboutData.canonicalPath}
        schemaType="about"
      />

      {/* 1. Static Page Hero matching HomeHero style */}
      <PageHero
        eyebrow={aboutData.hero.kicker}
        title={aboutData.hero.heading}
        description={aboutData.hero.description}
        imageSrc={aboutData.hero.image.src}
        imageAlt={aboutData.hero.image.alt}
        onQuote={() => onOpenQuoteModal()}
      />

      {/* 2. Company Story + Why Choose Us */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
                {aboutData.sections.story.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
                {aboutData.sections.story.heading}
              </h2>
              <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                {aboutData.sections.story.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-[#082452] aspect-[16/10]">
                <img
                  src={aboutData.sections.story.image.src}
                  alt={aboutData.sections.story.image.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082452] tracking-tight">
              Why Choose Quantico Security
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {aboutData.sections.pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="rounded-xl border border-slate-200 bg-[#f4f8fc] p-6 space-y-3"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#082452] text-white flex items-center justify-center">
                    <ServiceIcon name={pillar.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#082452]">
                    {pillar.title}
                  </h3>
                  <p className="text-base text-slate-700 leading-relaxed">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Service Areas Summary */}
      <section className="bg-[#f4f8fc] py-14 sm:py-16 lg:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
                {aboutData.sections.coverage.eyebrow}
              </p>
              <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight text-balance">
                {aboutData.sections.coverage.heading}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {aboutData.sections.coverage.description}
              </p>
            </div>

            <a
              href="/service-areas"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/service-areas');
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-base font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Service Areas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutData.sections.coverage.regions.map((region) => (
              <article
                key={region.name}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col shadow-xs"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#082452]">
                  <img
                    src={region.image.src}
                    alt={region.image.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#0e4da4] shrink-0" aria-hidden="true" />
                    <h3 className="text-xl font-extrabold text-[#082452]">
                      {region.name}
                    </h3>
                  </div>
                  <p className="text-base text-slate-700 leading-relaxed">
                    {region.areas}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Quote Call-to-Action */}
      <section className="bg-[#082452] text-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-bold tracking-wider uppercase text-slate-300">
              {aboutData.sections.credentials.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {aboutData.sections.credentials.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {aboutData.sections.credentials.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-[#ffb000] bg-white hover:bg-[#ffb000]/15 text-[#082452] font-bold text-base transition-colors"
            >
              WhatsApp Us
            </a>

            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 font-bold text-base transition-colors cursor-pointer"
            >
              <span>{aboutData.sections.credentials.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
