import { organizationProfiles } from './organization-profiles';

const site = 'https://vizitor.hu';
/** The one business entity, shared by the main site and the blog so every page names it with the same @id. */
export const organizationId = site + '/#organization';

// No owner name, no street address: the business is online-only and does not receive clients.
export const organizationNode = {
  '@type': 'ProfessionalService',
  '@id': organizationId,
  name: 'vizitor',
  alternateName: 'vizitor.hu',
  url: site + '/',
  logo: { '@type': 'ImageObject', url: site + '/vizitor-logo-orange.svg', width: 328, height: 103 },
  image: site + '/og/vizitor-share-2026.png',
  description: 'Budapesti webfejlesztő és online marketing szolgáltató: weboldal, webshop, webalkalmazás, SEO és GEO, Google- és Meta-hirdetéskezelés, GA4-mérés, automatizálás és AI-chatbot magyar vállalkozásoknak.',
  email: 'info@vizitor.hu',
  telephone: '+36205180921',
  priceRange: '99 990 Ft-tól',
  address: { '@type': 'PostalAddress', addressLocality: 'Budapest', addressCountry: 'HU' },
  areaServed: [
    { '@type': 'City', name: 'Budapest' },
    { '@type': 'AdministrativeArea', name: 'Pest vármegye' },
    { '@type': 'Country', name: 'Magyarország' },
  ],
  knowsAbout: ['Weboldalkészítés', 'Webshopfejlesztés', 'WordPress', 'Next.js', 'Keresőoptimalizálás (SEO)', 'Generatív keresőoptimalizálás (GEO)', 'Google Ads', 'Meta Ads', 'Google Analytics 4', 'Google Tag Manager', 'Konverziómérés', 'Üzleti automatizáció', 'Core Web Vitals'],
  sameAs: Object.values(organizationProfiles),
};
