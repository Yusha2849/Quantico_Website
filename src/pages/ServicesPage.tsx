import { useEffect, useState } from 'react';
import { ArrowRight, Building2, ChevronDown, Home, Layers, MapPin } from 'lucide-react';
import servicesData from '../data/servicesData.json';
import { PageHero } from '../components/PageHero';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { AppRoute, navigateTo } from '../utils/router';

type SectorFilter = 'all' | 'residential' | 'commercial';
type SectorGroupKey = 'shared' | 'residential' | 'commercial';

interface ServicesPageProps {
  currentRoute: AppRoute;
  onOpenQuoteModal: (service?: string) => void;
}

function getSectorFromRoute(route: AppRoute): SectorFilter {
  if (route === '/home-security') return 'residential';
  if (route === '/business-security') return 'commercial';
  return 'all';
}

interface ServiceItem {
  id: string;
  number: string;
  sectorGroup: string;
  category: string;
  title: string;
  summary: string;
  installScope: string;
  repairScope: string;
  idealFor: string;
  icon: string;
  image: {
    src: string;
    alt: string;
  };
}

const GROUP_SECTIONS: Record<
  SectorGroupKey,
  { heading: string; description: string }
> = {
  shared: {
    heading: 'Homes & Businesses',
    description:
      'Core electronic security and connectivity systems installed and repaired for residential and commercial sites.',
  },
  residential: {
    heading: 'Residential Systems',
    description:
      'Driveway automation and interior wall-mounting solutions tailored for houses, complexes, and residential estates.',
  },
  commercial: {
    heading: 'Commercial Systems',
    description:
      'Access management, electromagnetic door locking, and heavy-duty vehicle barriers engineered for workplaces and estates.',
  },
};

export function ServicesPage({ currentRoute, onOpenQuoteModal }: ServicesPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const activeSector = getSectorFromRoute(currentRoute);
  const activeMeta = servicesData.sectorMeta[activeSector];

  useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '';
    if (!hash) return;

    const timer = setTimeout(() => {
      const targetEl = document.getElementById(hash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);

    return () => clearTimeout(timer);
  }, [currentRoute]);

  const handleSelectSector = (sector: SectorFilter) => {
    const nextPath = servicesData.sectorMeta[sector].route;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const allServices = servicesData.servicesCatalog.items as ServiceItem[];

  const visibleGroups: SectorGroupKey[] =
    activeSector === 'residential'
      ? ['shared', 'residential']
      : activeSector === 'commercial'
      ? ['shared', 'commercial']
      : ['shared', 'residential', 'commercial'];

  const selectorOptions: Array<{
    key: SectorFilter;
    label: string;
    subtitle: string;
    icon: typeof Layers;
  }> = [
    {
      key: 'all',
      label: servicesData.sectorMeta.all.label,
      subtitle: servicesData.sectorMeta.all.subtitle,
      icon: Layers,
    },
    {
      key: 'residential',
      label: servicesData.sectorMeta.residential.label,
      subtitle: servicesData.sectorMeta.residential.subtitle,
      icon: Home,
    },
    {
      key: 'commercial',
      label: servicesData.sectorMeta.commercial.label,
      subtitle: servicesData.sectorMeta.commercial.subtitle,
      icon: Building2,
    },
  ];

  return (
    <>
      <SEOHead
        title={activeMeta.seoTitle}
        description={activeMeta.metaDescription}
        canonicalPath={activeMeta.route}
        schemaType="services"
      />

      {/* 1. Static Page Hero matching HomeHero style */}
      <PageHero
        title={activeMeta.h1}
        description={activeMeta.heroDescription}
        imageSrc={activeMeta.imageSrc}
        imageAlt={activeMeta.imageAlt}
        onQuote={() => onOpenQuoteModal()}
      />

      {/* 2. Property Type Selector + Grouped Services Directory */}
      <section
        id="services-directory"
        className="scroll-mt-24 bg-[#f4f8fc] py-14 sm:py-16 lg:py-20 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Selector Tabs (URL-synced for browser back/forward navigation) */}
          <div className="space-y-5">
            <div className="max-w-3xl space-y-2">
              <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
                {servicesData.servicesCatalog.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
                {servicesData.servicesCatalog.heading}
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                {servicesData.servicesCatalog.subheading}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter security services by property type"
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
            >
              {selectorOptions.map((option) => {
                const isSelected = activeSector === option.key;
                const Icon = option.icon;
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectSector(option.key)}
                    className={`min-h-[76px] p-4 sm:p-5 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#082452] border-[#082452] text-white shadow-md'
                        : 'bg-white border-slate-300 hover:border-[#082452] text-[#082452]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-white/15 text-white' : 'bg-[#f4f8fc] text-[#082452]'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-lg font-extrabold leading-snug">
                          {option.label}
                        </span>
                        <span
                          className={`block text-sm ${
                            isSelected ? 'text-slate-200' : 'text-slate-600'
                          }`}
                        >
                          {option.subtitle}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-white bg-white' : 'border-slate-300 bg-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected && <span className="w-2 h-2 rounded-full bg-[#082452]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grouped Service Cards */}
          <div className="space-y-12">
            {visibleGroups.map((groupKey) => {
              const groupServices = allServices.filter(
                (svc) => svc.sectorGroup === groupKey
              );
              const groupMeta = GROUP_SECTIONS[groupKey];

              return (
                <div key={groupKey} className="space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082452] tracking-tight">
                      {groupMeta.heading}
                    </h2>
                    <p className="mt-1.5 text-base text-slate-700 leading-relaxed">
                      {groupMeta.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {groupServices.map((service) => (
                      <article
                        key={service.id}
                        id={service.id}
                        className="scroll-mt-28 rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#082452] hover:shadow-md transition-all"
                      >
                        <div>
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#082452]">
                            <img
                              src={service.image.src}
                              alt={service.image.alt}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-center"
                            />
                            <div
                              className="absolute inset-0 bg-gradient-to-t from-[#051836]/85 via-[#051836]/20 to-transparent"
                              aria-hidden="true"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                              <div>
                                <p className="text-sm font-semibold text-slate-200 tabular-nums">
                                  {service.number}. Installation &amp; Repair
                                </p>
                                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                                  {service.title}
                                </h3>
                              </div>
                              <div className="w-10 h-10 rounded-lg bg-[#082452] text-white border border-white/20 flex items-center justify-center shrink-0">
                                <ServiceIcon name={service.icon} className="w-5 h-5" />
                              </div>
                            </div>
                          </div>

                          <div className="p-6 sm:p-7 space-y-4">
                            <p className="text-base text-slate-700 leading-relaxed">
                              {service.summary}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-base leading-relaxed">
                              <div>
                                <p className="font-bold text-[#082452] mb-1">
                                  New Installations
                                </p>
                                <p className="text-slate-700">{service.installScope}</p>
                              </div>
                              <div>
                                <p className="font-bold text-[#082452] mb-1">
                                  Repairs &amp; Diagnostics
                                </p>
                                <p className="text-slate-700">{service.repairScope}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <p className="text-base text-slate-700">
                            <span className="font-bold text-[#082452]">Ideal for:</span>{' '}
                            {service.idealFor}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenQuoteModal(service.title)}
                            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Get a Quote</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Service Areas Cross-Link */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <MapPin className="w-6 h-6 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="text-xl font-extrabold text-[#082452]">
                  Service Areas Across Johannesburg, Sandton &amp; Pretoria
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">
                  Check the suburbs covered by our mobile installation and repair teams across Gauteng and other major centres.
                </p>
              </div>
            </div>
            <a
              href="/service-areas"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/service-areas');
              }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-base font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Service Areas</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Services FAQ Section */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
              Common Questions
            </p>
            <h2 className="text-3xl font-extrabold text-[#082452] tracking-tight">
              Security Installation &amp; Repair FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {servicesData.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-[#f4f8fc] rounded-xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[56px] px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white transition-colors"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#082452]">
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
                    <div className="px-6 pb-5 pt-3 text-base text-slate-700 leading-relaxed bg-white border-t border-slate-200">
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
