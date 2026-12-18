import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import careersData from '../data/careersData.json';
import siteConfig from '../data/siteConfig.json';
import { CareersForm } from '../components/CareersForm';
import { PageHero } from '../components/PageHero';
import { SEOHead } from '../components/SEOHead';
import { ServiceIcon } from '../components/ServiceIcon';

interface CareersPageProps {
  onOpenQuoteModal?: (service?: string) => void;
}

export function CareersPage({ onOpenQuoteModal: _onOpenQuoteModal }: CareersPageProps) {
  const [selectedPosition, setSelectedPosition] = useState<string>('');

  const scrollToApplicationForm = (roleTitle?: string) => {
    if (roleTitle) {
      setSelectedPosition(roleTitle);
    }
    const formSection = document.getElementById('careers-application-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEOHead
        title={careersData.seoTitle}
        description={careersData.metaDescription}
        canonicalPath={careersData.canonicalPath}
        schemaType="careers"
      />

      {/* 1. Compact Static Page Hero */}
      <PageHero
        compact
        shiftCardLeft
        eyebrow={careersData.hero.kicker}
        title={careersData.hero.heading}
        description={careersData.hero.description}
        imageSrc={careersData.hero.image.src}
        imageAlt={careersData.hero.image.alt}
        imageObjectPosition="object-[68%_22%] lg:object-center"
        quoteLabel={careersData.hero.ctaLabel}
        onQuote={() => scrollToApplicationForm()}
      />

      {/* 2. Important Technical Recruitment Notice Banner */}
      <section className="bg-amber-50 border-b border-amber-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start sm:items-center gap-3.5 text-amber-950">
          <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <p className="text-base leading-relaxed">
            <span className="font-extrabold">{careersData.noticeBanner.title}: </span>
            <span>{careersData.noticeBanner.message}</span>
          </p>
        </div>
      </section>

      {/* 3. Why Work With Quantico */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
              {careersData.whyWorkHere.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
              {careersData.whyWorkHere.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {careersData.whyWorkHere.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {careersData.whyWorkHere.cards.map((card) => (
              <article
                key={card.title}
                className="rounded-xl border border-slate-200 bg-[#f4f8fc] p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-lg bg-[#082452] text-white flex items-center justify-center">
                  <ServiceIcon name={card.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#082452]">{card.title}</h3>
                <p className="text-base text-slate-700 leading-relaxed">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Current Vacancies */}
      <section className="bg-[#f4f8fc] py-14 sm:py-16 lg:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
              {careersData.vacanciesSection.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
              {careersData.vacanciesSection.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {careersData.vacanciesSection.subheading}
            </p>
          </div>

          {careersData.vacancies.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h3 className="text-xl font-extrabold text-[#082452]">
                  {careersData.vacanciesSection.emptyState.heading}
                </h3>
                <p className="text-base text-slate-700 leading-relaxed">
                  {careersData.vacanciesSection.emptyState.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToApplicationForm(careersData.form.generalPoolOption)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 text-base font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{careersData.vacanciesSection.emptyState.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {careersData.vacancies.map((vacancy) => (
                <article
                  key={vacancy.id}
                  className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-extrabold text-[#082452] leading-snug">
                        {vacancy.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-semibold text-[#0e4da4]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{vacancy.location}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{vacancy.type}</span>
                        </span>
                      </div>
                    </div>

                    <p className="text-base text-slate-700 leading-relaxed">
                      {vacancy.shortDescription}
                    </p>

                    <div className="pt-3 border-t border-slate-100 space-y-2.5">
                      <p className="text-sm font-bold uppercase tracking-wider text-[#082452]">
                        {careersData.vacanciesSection.requirementsHeading}
                      </p>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {vacancy.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-4 h-4 text-[#0e4da4] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToApplicationForm(vacancy.title)}
                    className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 text-base font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    <span>{careersData.vacanciesSection.applyButtonLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. What You Need to Apply (Checklist Card) */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
              {careersData.checklistSection.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance">
              {careersData.checklistSection.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {careersData.checklistSection.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 bg-[#f4f8fc] p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <h3 className="text-xl font-extrabold text-[#082452]">
                  {careersData.checklistSection.requiredHeading}
                </h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-[#082452] text-white text-xs font-bold uppercase tracking-wide">
                  Required
                </span>
              </div>
              <ul className="space-y-3.5">
                {careersData.documents.required.map((doc) => (
                  <li key={doc.id} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#082452] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-base font-bold text-[#082452]">{doc.label}</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{doc.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <h3 className="text-xl font-extrabold text-[#082452]">
                  {careersData.checklistSection.optionalHeading}
                </h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wide">
                  Optional
                </span>
              </div>
              <ul className="space-y-3.5">
                {careersData.documents.optional.map((doc) => (
                  <li key={doc.id} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-base font-bold text-[#082452]">{doc.label}</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{doc.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technician Application Form */}
      <section
        id="careers-application-form"
        className="bg-[#f4f8fc] py-14 sm:py-16 lg:py-20 border-y border-slate-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
                {careersData.form.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#082452]">
                {careersData.form.heading}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {careersData.form.subheading}
              </p>
            </div>

            <CareersForm selectedPosition={selectedPosition} />
          </div>
        </div>
      </section>

      {/* 7. Closing CTA Strip */}
      <section className="bg-[#082452] text-white py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {careersData.closingCta.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {careersData.closingCta.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={siteConfig.contact.phoneHref}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-slate-100 text-[#082452] font-bold text-base transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#ffb000] hover:bg-[#e59e00] text-slate-900 font-bold text-base transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={siteConfig.contact.careersEmailHref}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/30 bg-white/10 hover:bg-white/20 text-white font-bold text-base transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{careersData.closingCta.emailLabel}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
