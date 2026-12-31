import { ALL_TYPE_CODES, TypeCode } from '../bti/types';
import { SupportedLanguages, Translations } from '../i18n/translations.type';
import { AUTHOR, HTML_LANG, SITE_NAME, ogImageUrl, pageUrl } from './site';

const author = { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url };

export function homeStructuredData(t: Translations, lang: SupportedLanguages) {
  const url = pageUrl('/', lang);
  return [
    {
      '@type': 'WebSite',
      '@id': `${url}#website`,
      name: SITE_NAME,
      alternateName: t.app_subtitle,
      url,
      inLanguage: HTML_LANG[lang],
      publisher: author,
    },
    {
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: SITE_NAME,
      description: t.seo_home_description,
      url: pageUrl('/test/', lang),
      image: ogImageUrl('home', lang),
      applicationCategory: 'GameApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      inLanguage: HTML_LANG[lang],
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author,
    },
  ];
}

function breadcrumbs(
  lang: SupportedLanguages,
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: pageUrl(path, lang),
    })),
  };
}

export function typesStructuredData(t: Translations, lang: SupportedLanguages) {
  return [
    {
      '@type': 'CollectionPage',
      name: t.types_heading,
      description: t.seo_types_description,
      url: pageUrl('/types/', lang),
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: ALL_TYPE_CODES.length,
        itemListElement: ALL_TYPE_CODES.map((code, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${t.types[code].name} (${code})`,
          url: pageUrl(`/result/${code}/`, lang),
        })),
      },
    },
    breadcrumbs(lang, [
      { name: SITE_NAME, path: '/' },
      { name: t.nav_types, path: '/types/' },
    ]),
  ];
}

export function typeStructuredData(
  t: Translations,
  lang: SupportedLanguages,
  code: TypeCode,
  page: { title: string; description: string },
) {
  const path = `/result/${code}/`;
  return [
    {
      '@type': 'Article',
      headline: page.title,
      description: page.description,
      image: ogImageUrl(code, lang),
      url: pageUrl(path, lang),
      mainEntityOfPage: pageUrl(path, lang),
      inLanguage: HTML_LANG[lang],
      author,
    },
    breadcrumbs(lang, [
      { name: SITE_NAME, path: '/' },
      { name: t.nav_types, path: '/types/' },
      { name: `${t.types[code].name} (${code})`, path },
    ]),
  ];
}
