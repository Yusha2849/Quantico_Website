import { useState } from 'react';
import { ChevronRight, Clock, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import siteConfig from '../data/siteConfig.json';
import { AppRoute, navigateTo } from '../utils/router';

interface HeaderProps {
  currentRoute: AppRoute;
  onOpenQuoteModal: (service?: string) => void;
}

export function Header({ currentRoute, onOpenQuoteModal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (path: string) => {
    setMobileOpen(false);
    navigateTo(path);
  };

  return (
    <>
      {/* Slim Top Utility Bar */}
      <div className="bg-[#051836] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-300">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#14d0fa] shrink-0" aria-hidden="true" />
              <span>{siteConfig.utilityBar.regionsText}</span>
            </div>
            <span className="hidden md:inline text-white/25" aria-hidden="true">|</span>
            <div className="flex items-center gap-1.5 text-white font-semibold tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[#14d0fa] shrink-0" aria-hidden="true" />
              <span>Trading Hours: {siteConfig.contact.hoursSummary}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-[#14d0fa] transition-colors tabular-nums whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#14d0fa]" aria-hidden="true" />
              <span>WhatsApp Sales Department: {siteConfig.contact.whatsappDisplay}</span>
            </a>

            <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>

            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#14d0fa] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#14d0fa]" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Prominent Eye-Catching Brand Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0e4da4] rounded"
            aria-label={siteConfig.companyName}
          >
            <img
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              className="h-14 sm:h-20 lg:h-[84px] xl:h-24 w-auto object-contain shrink-0"
            />
          </a>

          {/* Zone 2: Clean Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center lg:gap-6 xl:gap-8">
            {siteConfig.navigation.map((item) => {
              const isActive = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[15px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0e4da4] ${
                    isActive
                      ? 'text-[#0e4da4] font-semibold'
                      : 'text-slate-700 hover:text-[#0e4da4]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0e4da4] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}

            {/* Stage 2 Online Store configurable hook */}
            {siteConfig.onlineStore.enabled && (
              <a
                href={siteConfig.onlineStore.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 text-[15px] font-medium text-slate-700 hover:text-[#0e4da4] transition-colors whitespace-nowrap shrink-0"
              >
                {siteConfig.onlineStore.label}
              </a>
            )}
          </nav>

          {/* Zone 3: Prominent Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="hidden sm:inline-flex items-center gap-1.5 px-6 py-3 text-sm font-bold text-white bg-[#0e4da4] hover:bg-[#082452] rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00b8e6]"
            >
              <span>{siteConfig.primaryCtaLabel}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {siteConfig.navigation.map((item) => {
                const isActive = currentRoute === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.path);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#f4f8fc] text-[#0e4da4] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              {siteConfig.onlineStore.enabled && (
                <a
                  href={siteConfig.onlineStore.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50"
                >
                  {siteConfig.onlineStore.label}
                </a>
              )}
            </nav>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#f4f8fc] text-xs font-semibold text-[#082452] tabular-nums">
                <Clock className="w-4 h-4 text-[#0e4da4] shrink-0" aria-hidden="true" />
                <span>Trading Hours: {siteConfig.contact.hoursSummary}</span>
              </div>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-[#082452] hover:bg-slate-50"
              >
                <MessageCircle className="w-4 h-4 text-[#0e4da4]" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp Sales Department: {siteConfig.contact.whatsappDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuoteModal();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0e4da4] text-white text-sm font-bold hover:bg-[#082452] cursor-pointer"
              >
                <span>{siteConfig.primaryCtaLabel}</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
