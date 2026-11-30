/**
 * Keep the configured origin even for protocol-relative or tracked paths.
 * @param {string} pathname
 * @param {URL | string} site
 */
export function getCanonicalUrl(pathname, site) {
  const canonical = new URL(site);
  canonical.pathname = pathname.split(/[?#]/, 1)[0].replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
  canonical.search = '';
  canonical.hash = '';
  return canonical.href;
}
import { company } from '../data/company.mjs';


/** @param {URL | string} site */
export function getBusinessSchema(site) {
  const url = getCanonicalUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${url}#organization`,
    name: company.name,
    legalName: company.legalName,
    url,
    logo: new URL('/logo.png', site).href,
    image: new URL('/og-image.jpg', site).href,
    telephone: company.telephone,
    email: company.email,
    taxID: company.nip,
    identifier: { '@type': 'PropertyValue', propertyID: 'REGON', value: company.regon },
    foundingDate: company.foundingDate,
    sameAs: [company.googleBusinessProfile],
    address: { '@type': 'PostalAddress', ...company.address },
    areaServed: company.citiesServed.map((name) => ({ '@type': 'Place', name })),
  };
}

/** @param {URL | string} site */
export function getWebSiteSchema(site) {
  const url = getCanonicalUrl('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}#website`,
    name: company.name,
    alternateName: 'Invest Dom',
    url,
    inLanguage: 'pl-PL',
    publisher: { '@id': `${url}#organization` },
  };
}

/** @param {URL | string} site */
export function getServiceSchema(site) {
  const url = getCanonicalUrl('/budowa-domow-pod-klucz', site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'Budowa domów w Bielsku-Białej i okolicach',
    serviceType: 'Budowa domów pod klucz',
    description: 'Budowa domów jednorodzinnych w Bielsku-Białej i okolicach: od fundamentów przez stan surowy i deweloperski po wykończenie pod klucz.',
    url,
    provider: { '@id': `${getCanonicalUrl('/', site)}#organization` },
    areaServed: company.citiesServed.map((name) => ({ '@type': 'Place', name })),
  };
}

/** @param {Record<string, unknown>} value */
export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
