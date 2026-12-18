import { useEffect } from 'react';
import aboutData from '../data/aboutData.json';
import careersData from '../data/careersData.json';
import siteConfig from '../data/siteConfig.json';
import servicesData from '../data/servicesData.json';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  schemaType?: 'localBusiness' | 'services' | 'about' | 'serviceAreas' | 'careers';
}

const ALL_SERVICE_AREAS = Array.from(
  new Set([
    ...siteConfig.serviceAreas,
    ...aboutData.sections.coverage.regions.flatMap((region) =>
      region.areas
        .split(',')
        .map((suburb) => suburb.trim())
        .filter(Boolean)
    ),
  ])
);

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SEOHead({ title, description, canonicalPath, schemaType = 'localBusiness' }: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const baseOrigin =
      typeof window !== 'undefined' && window.location.hostname !== 'localhost'
        ? siteConfig.domain
        : window.location.origin;
    const canonicalUrl = `${baseOrigin}${canonicalPath === '/' ? '' : canonicalPath}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const localBusinessSchema = {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': `${siteConfig.domain}/#organization`,
      name: siteConfig.companyName,
      url: siteConfig.domain,
      logo: `${siteConfig.domain}${siteConfig.logo.src}`,
      telephone: '+27-10-412-0070',
      email: siteConfig.contact.email,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${siteConfig.contact.address.street}, ${siteConfig.contact.address.landmark}`,
        addressLocality: siteConfig.contact.address.suburb,
        addressRegion: siteConfig.contact.address.province,
        postalCode: siteConfig.contact.address.postalCode,
        addressCountry: siteConfig.contact.address.country,
      },
      areaServed: ALL_SERVICE_AREAS.map((area) => ({
        '@type': 'Place',
        name: area,
      })),
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '17:00',
        },
      ],
    };

    const graph: Record<string, unknown>[] = [localBusinessSchema];

    if (schemaType === 'services') {
      graph.push({
        '@type': 'Service',
        serviceType: 'Electronic Security Installation & Repair',
        provider: { '@id': `${siteConfig.domain}/#organization` },
        areaServed: ALL_SERVICE_AREAS,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Quantico Security Solutions Services',
          itemListElement: servicesData.servicesCatalog.items.map((svc) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: svc.title,
              description: svc.summary,
            },
          })),
        },
      });
    }

    if (schemaType === 'services') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: servicesData.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    if (schemaType === 'careers' && Array.isArray(careersData.vacancies) && careersData.vacancies.length > 0) {
      careersData.vacancies.forEach((vacancy) => {
        graph.push({
          '@type': 'JobPosting',
          title: vacancy.title,
          description: `${vacancy.shortDescription} Requirements: ${vacancy.requirements.join('; ')}`,
          datePosted: vacancy.datePosted,
          employmentType: vacancy.type.toUpperCase().replace('-', '_'),
          hiringOrganization: {
            '@type': 'Organization',
            '@id': `${siteConfig.domain}/#organization`,
            name: siteConfig.companyName,
            sameAs: siteConfig.domain,
          },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: vacancy.locality || siteConfig.contact.address.suburb,
              addressRegion: siteConfig.contact.address.province,
              addressCountry: siteConfig.contact.address.country,
            },
          },
        });
      });
    }

    const jsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

    let scriptEl = document.getElementById('quantico-jsonld') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'quantico-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLdPayload);
  }, [title, description, canonicalPath, schemaType]);

  return null;
}
