import { ArrowRight, MapPin } from 'lucide-react';
import aboutData from '../data/aboutData.json';
import { HeroSlide, PageHeroCarousel } from '../components/PageHeroCarousel';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';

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

      {/* 1. Full-Width 3-Slide About Hero Carousel */}
      <PageHeroCarousel
        slides={aboutData.heroSlides as HeroSlide[]}
        ariaLabel="About Quantico Security Solutions"
        onOpenQuoteModal={onOpenQuoteModal}
      />

      {/* 2. Company Story Split with Team Photograph + Core Value Pillars */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
                {aboutData.sections.story.eyebrow}
              </p>
              <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight text-balance">
                {aboutData.sections.story.heading}
              </h2>
              <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                {aboutData.sections.story.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-[#082452] aspect-[16/10]">
                <img
                  src={aboutData.sections.story.image.src}
                  alt={aboutData.sections.story.image.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4 border-t border-slate-100">
            {aboutData.sections.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-xl border border-slate-200 bg-[#f4f8fc] p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#0e4da4] flex items-center justify-center">
                  <ServiceIcon name={pillar.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#082452]">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Gauteng Coverage Areas with Regional Photography */}
      <section className="bg-[#f4f8fc] py-16 lg:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
              {aboutData.sections.coverage.eyebrow}
            </p>
            <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight">
              {aboutData.sections.coverage.heading}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {aboutData.sections.coverage.description}
            </p>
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
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#0e4da4] shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-[#082452]">{region.name}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{region.areas}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Reputation & Quote CTA */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-xs font-bold tracking-wider uppercase text-[#0e4da4]">
            {aboutData.sections.credentials.eyebrow}
          </p>
          <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight">
            {aboutData.sections.credentials.heading}
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {aboutData.sections.credentials.description}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0e4da4] hover:bg-[#082452] text-white text-sm font-semibold transition-colors cursor-pointer"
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
