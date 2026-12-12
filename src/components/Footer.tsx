import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import siteConfig from '../data/siteConfig.json';
import { navigateTo } from '../utils/router';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#051836] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Credentials */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="inline-block bg-white rounded-xl px-4 py-2.5 shadow-sm"
              aria-label={siteConfig.companyName}
            >
              <img
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                loading="lazy"
                className="h-16 sm:h-[72px] w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {siteConfig.footer.summary}
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#14d0fa]">
              <span>{siteConfig.credentials.yearsExperience}</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>{siteConfig.credentials.googleRating}</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>{siteConfig.credentials.barkStatus}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              {siteConfig.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.path);
                    }}
                    className="text-slate-300 hover:text-[#14d0fa] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {siteConfig.onlineStore.enabled && (
                <li>
                  <a
                    href={siteConfig.onlineStore.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-[#14d0fa] transition-colors"
                  >
                    {siteConfig.onlineStore.label}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              {siteConfig.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footer.servicesLinks.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.path);
                    }}
                    className="text-slate-300 hover:text-[#14d0fa] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Head Office & Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              {siteConfig.footer.contactTitle}
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 text-white font-semibold hover:text-[#14d0fa] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#14d0fa] shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-[#14d0fa] transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#14d0fa] shrink-0" aria-hidden="true" />
                <span>WhatsApp Sales Department: {siteConfig.contact.whatsappDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.salesEmailHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-[#14d0fa] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#14d0fa] shrink-0" aria-hidden="true" />
                <span>Sales: {siteConfig.contact.salesEmail}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-[#14d0fa] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#14d0fa] shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-white pt-1">
                <Clock className="w-4 h-4 text-[#14d0fa] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs leading-relaxed">
                  <p className="font-semibold text-white">Trading Hours</p>
                  <p className="text-slate-200 tabular-nums">{siteConfig.contact.hoursSummary}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-slate-300 pt-1">
                <MapPin className="w-4 h-4 text-[#14d0fa] shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic text-xs leading-relaxed text-slate-300">
                  {siteConfig.contact.address.fullFormatted}
                </address>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {currentYear} {siteConfig.footer.copyright}
          </p>
          <p>Johannesburg · Sandton · Pretoria · Gauteng</p>
        </div>
      </div>
    </footer>
  );
}
