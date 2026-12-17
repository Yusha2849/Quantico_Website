import { ArrowRight, MapPin } from 'lucide-react';
import aboutData from '../data/aboutData.json';
import siteConfig from '../data/siteConfig.json';
import { PageHero } from '../components/PageHero';
import { SEOHead } from '../components/SEOHead';
import { navigateTo } from '../utils/router';

interface ServiceAreasPageProps {
  onOpenQuoteModal: (service?: string) => void;
}

const REGION_DETAILS: Record<
  string,
  {
    summary: string;
    serviceLinks: Array<{ label: string; href: string }>;
  }
> = {
  'Sandton & Northern Suburbs': {
    summary:
      'Operating near Nelson Mandela Square, our crews work daily across residential estates, family homes, and corporate offices in Sandton and the northern suburbs. We handle discreet outdoor CCTV installations, battery-backed gate motors, intercom upgrades, and structured office access control.',
    serviceLinks: [
      { label: 'Home Security', href: '/home-security' },
      { label: 'CCTV Camera Systems', href: '/services#cctv-camera-systems' },
      { label: 'Gate Motors', href: '/services#gate-motors' },
      { label: 'Intercoms', href: '/services#intercoms' },
    ],
  },
  'Greater Johannesburg': {
    summary:
      'Across Johannesburg offices, complexes, retail spaces, and family suburbs, our technicians install multi-zone intrusion alarms, magnetic door locks, and perimeter surveillance. We also diagnose and repair existing systems installed by third parties.',
    serviceLinks: [
      { label: 'Commercial Security', href: '/business-security' },
      { label: 'Alarm Systems', href: '/services#alarm-systems' },
      { label: 'Access Control', href: '/services#access-control' },
      { label: 'Magnetic Door Locks', href: '/services#magnetic-door-locks' },
    ],
  },
  'Midrand, Centurion & Pretoria': {
    summary:
      'Serving residential estates, industrial parks, and commercial nodes along the N1 corridor through Midrand, Centurion, and Pretoria East, our teams fit compliant wall-top electric fencing, heavy-duty boom gates, and enterprise Wi-Fi access points.',
    serviceLinks: [
      { label: 'All Security Services', href: '/services' },
      { label: 'Electric Fencing', href: '/services#electric-fencing' },
      { label: 'Boom Gates', href: '/services#boom-gates' },
      { label: 'Wi-Fi Access Points', href: '/services#wifi-access-points' },
    ],
  },
};

export function ServiceAreasPage({ onOpenQuoteModal }: ServiceAreasPageProps) {
  return (
    <>
      <SEOHead
        title="Gauteng Service Areas | Quantico Security Solutions"
        description="CCTV, alarm, electric fencing, gate motor & access control installations across Sandton, Johannesburg, Midrand, Centurion, Pretoria & major SA metros."
        canonicalPath="/service-areas"
        schemaType="serviceAreas"
      />

      {/* 1. Static Page Hero matching HomeHero style */}
      <PageHero
        eyebrow="Gauteng & Major Metros"
        title="Security Installation Service Areas in Gauteng"
        description="Dispatched from our Sandton head office, our employed installation and repair technicians service residential estates, private homes, and commercial sites across Johannesburg, Sandton, and Pretoria."
        imageSrc="/src/assets/images/sa_service_electric_fence_1797283300382.jpeg"
        imageAlt="Electronic security technician in plain navy workwear tensioning perimeter wall-top electric fencing in Gauteng"
        onQuote={() => onOpenQuoteModal()}
      />

      {/* 2. Three Regional Coverage Cards */}
      <section className="bg-[#f4f8fc] py-14 sm:py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
              Local Gauteng Coverage
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
              Three Dedicated Service Regions
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Every suburb listed below is covered for new installations, upgrades, and fault diagnostics during Monday to Friday trading hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {aboutData.sections.coverage.regions.map((region) => {
              const extra = REGION_DETAILS[region.name];
              return (
                <article
                  key={region.name}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#082452]">
                      <img
                        src={region.image.src}
                        alt={region.image.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="flex items-start gap-2.5">
                        <MapPin
                          className="w-5 h-5 text-[#0e4da4] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <h3 className="text-2xl font-extrabold text-[#082452] leading-snug">
                          {region.name}
                        </h3>
                      </div>

                      <div className="rounded-lg bg-[#f4f8fc] border border-slate-200 p-4">
                        <p className="text-sm font-bold uppercase tracking-wider text-[#0e4da4] mb-1">
                          Suburbs Covered
                        </p>
                        <p className="text-base font-medium text-[#082452] leading-relaxed">
                          {region.areas}
                        </p>
                      </div>

                      {extra && (
                        <p className="text-base text-slate-700 leading-relaxed">
                          {extra.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  {extra && (
                    <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-slate-100 space-y-3">
                      <p className="text-sm font-bold uppercase tracking-wider text-[#082452]">
                        Popular services in this region
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {extra.serviceLinks.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateTo(link.href);
                            }}
                            className="inline-flex items-center gap-1 text-base font-bold text-[#0e4da4] hover:underline"
                          >
                            <span>{link.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Note on Other Major Metros */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <h2 className="text-2xl font-extrabold text-[#082452]">
                Durban, Cape Town &amp; Other Major Metros
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Work is also taken on in other major South African metros such as Durban and Cape Town depending on project scope and scheduling. Please contact our Sandton office to confirm availability for your site.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/contact');
                }}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#082452] hover:bg-[#0e4da4] text-white text-base font-bold transition-colors"
              >
                <span>Contact Us to Confirm</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 text-base font-bold transition-colors cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bottom Conversion Strip */}
      <section className="bg-[#082452] text-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Book an On-Site Assessment in Your Suburb
            </h2>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Call {siteConfig.contact.phoneDisplay} or request a written quotation for installations and repairs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={siteConfig.contact.phoneHref}
              className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-[#082452] font-bold text-base transition-colors tabular-nums"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 font-bold text-base transition-colors cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
