/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuoteModal } from './components/QuoteModal';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { ServicesPage } from './pages/ServicesPage';
import { AppRoute, parseRoute } from './utils/router';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : '/'
  );
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenQuoteModal = (service?: string) => {
    setPreselectedService(service || '');
    setQuoteModalOpen(true);
  };

  const renderPage = () => {
    switch (currentRoute) {
      case '/home-security':
      case '/business-security':
      case '/services':
        return <ServicesPage currentRoute={currentRoute} onOpenQuoteModal={handleOpenQuoteModal} />;
      case '/about':
        return <AboutPage onOpenQuoteModal={handleOpenQuoteModal} />;
      case '/service-areas':
        return <ServiceAreasPage onOpenQuoteModal={handleOpenQuoteModal} />;
      case '/contact':
        return <ContactPage onOpenQuoteModal={handleOpenQuoteModal} />;
      case '/careers':
        return <CareersPage onOpenQuoteModal={handleOpenQuoteModal} />;
      case '/':
      default:
        return <HomePage onOpenQuoteModal={handleOpenQuoteModal} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header currentRoute={currentRoute} onOpenQuoteModal={handleOpenQuoteModal} />

      <main className="flex-1">{renderPage()}</main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        initialService={preselectedService}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
