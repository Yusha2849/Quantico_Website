import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import contactData from '../data/contactData.json';
import siteConfig from '../data/siteConfig.json';
import { QuoteForm } from '../components/QuoteForm';
import { SandtonMapPlaceholder } from '../components/SecurityVisuals';
import { SEOHead } from '../components/SEOHead';

export function ContactPage() {
  return (
    <>
      <SEOHead
        title={contactData.seoTitle}
        description={contactData.metaDescription}
        canonicalPath={contactData.canonicalPath}
        schemaType="localBusiness"
      />

      {/* 1. Contact Architectural Visual Banner */}
      <section className="relative overflow-hidden bg-[#051836] text-white min-h-[340px] lg:min-h-[380px] flex items-center">
        <img
          src={contactData.heroImage.src}
          alt={contactData.heroImage.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#051836]/95 via-[#082452]/85 to-[#082452]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-[#14d0fa]" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#14d0fa]">
                {contactData.kicker}
              </p>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
              {contactData.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              {contactData.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quote Form & Sandton Office Details + Side Visual Panel */}
      <section className="bg-[#f4f8fc] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Request a Quote Form */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-1.5 border-b border-slate-100 pb-4">
                <h2 className="text-2xl font-extrabold text-[#082452]">
                  {contactData.form.heading}
                </h2>
                <p className="text-sm text-slate-600">{contactData.form.subheading}</p>
              </div>
              <QuoteForm />
            </div>

            {/* Right: Side Architectural Office Panel + Contact Details + Map Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#082452]">
                  <img
                    src={contactData.officeVisual.src}
                    alt={contactData.officeVisual.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#051836]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-3.5 left-5 right-5 text-xs font-semibold text-[#14d0fa]">
                    {contactData.officeVisual.caption}
                  </p>
                </div>

                <div className="p-6 sm:p-7 space-y-5">
                  <div className="space-y-1">
                    <h2 className="text-xl font-extrabold text-[#082452]">
                      {contactData.channels.heading}
                    </h2>
                    <p className="text-sm text-slate-600">{contactData.channels.subheading}</p>
                  </div>

                  <div className="space-y-4 text-sm">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#f4f8fc] border border-slate-200 hover:border-[#0e4da4] transition-colors"
                    >
                      <Phone className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500">National Contact</p>
                        <p className="text-base font-bold text-[#082452] tabular-nums">
                          {siteConfig.contact.phoneDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={siteConfig.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#f4f8fc] border border-slate-200 hover:border-[#0e4da4] transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500">WhatsApp Technical Desk</p>
                        <p className="text-base font-bold text-[#082452] tabular-nums">
                          {siteConfig.contact.whatsappDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={siteConfig.contact.emailHref}
                      className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#f4f8fc] border border-slate-200 hover:border-[#0e4da4] transition-colors"
                    >
                      <Mail className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500">Email Enquiries</p>
                        <p className="text-sm font-bold text-[#082452] break-all">
                          {siteConfig.contact.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5 pt-2">
                      <MapPin className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500">Head Office</p>
                        <address className="not-italic text-sm text-slate-700 leading-relaxed mt-0.5">
                          {siteConfig.contact.address.fullFormatted}
                        </address>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 pt-2 border-t border-slate-100">
                      <Clock className="w-5 h-5 text-[#0e4da4] shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="w-full space-y-1">
                        <p className="text-xs font-semibold text-slate-500">Operating Hours</p>
                        {siteConfig.contact.hours.map((row) => (
                          <div key={row.days} className="flex items-center justify-between text-xs text-slate-700">
                            <span>{row.days}</span>
                            <span className="font-semibold tabular-nums">{row.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#082452] px-1">
                  {contactData.map.heading}
                </h3>
                <SandtonMapPlaceholder />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
