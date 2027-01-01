import { ALL_TYPE_CODES, TypeCode } from '../bti/types';
import { Section } from '../content/sections';
import { GlossaryGroup, GuideSummary, VideoSummary } from '../content/types';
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

const sectionTrail = (t: Translations, section: Section) => [
  { name: SITE_NAME, path: '/' },
  { name: t[`nav_${section.key}`], path: section.path },
];

/** A page that mainly lists others, or items with their own anchor. */
export function hubStructuredData(
  t: Translations,
  lang: SupportedLanguages,
  section: Section,
  page: { title: string; description: string; items: { name: string; path: string }[] },
) {
  return [
    {
      '@type': 'CollectionPage',
      name: page.title,
      description: page.description,
      url: pageUrl(section.path, lang),
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: page.items.length,
        itemListElement: page.items.map(({ name, path }, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          url: pageUrl(path, lang),
        })),
      },
    },
    breadcrumbs(lang, sectionTrail(t, section)),
  ];
}

export function guideStructuredData(
  t: Translations,
  lang: SupportedLanguages,
  section: Section,
  guide: GuideSummary,
) {
  const path = `${section.path}${guide.slug}/`;
  return [
    {
      '@type': 'Article',
      headline: guide.seoTitle,
      description: guide.description,
      image: ogImageUrl(`learn-${guide.slug}`, lang),
      url: pageUrl(path, lang),
      mainEntityOfPage: pageUrl(path, lang),
      dateModified: guide.updated,
      inLanguage: HTML_LANG[lang],
      author,
    },
    breadcrumbs(lang, [...sectionTrail(t, section), { name: guide.title, path }]),
  ];
}

export function videoStructuredData(
  t: Translations,
  lang: SupportedLanguages,
  section: Section,
  video: VideoSummary,
) {
  const path = `${section.path}${video.slug}/`;
  return [
    {
      '@type': 'Article',
      headline: video.seoTitle,
      description: video.description,
      image: ogImageUrl('videos', lang),
      url: pageUrl(path, lang),
      mainEntityOfPage: pageUrl(path, lang),
      dateModified: video.updated,
      inLanguage: HTML_LANG[lang],
      author,
      // Google ignores a video without its upload date, and reports it as an error.
      ...(video.uploaded && {
        video: {
          '@type': 'VideoObject',
          name: video.title,
          description: video.description,
          thumbnailUrl: `https://i.ytimg.com/vi/${video.youtube}/hqdefault.jpg`,
          uploadDate: video.uploaded,
          embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtube}`,
          url: `https://www.youtube.com/watch?v=${video.youtube}`,
        },
      }),
    },
    breadcrumbs(lang, [...sectionTrail(t, section), { name: video.title, path }]),
  ];
}

export function glossaryStructuredData(
  t: Translations,
  lang: SupportedLanguages,
  section: Section,
  groups: GlossaryGroup[],
  description: string,
) {
  const url = pageUrl(section.path, lang);
  return [
    {
      '@type': 'DefinedTermSet',
      '@id': url,
      name: t.glossary_heading,
      description,
      url,
      inLanguage: HTML_LANG[lang],
      // The definitions are in the page itself; repeating them would double its size.
      hasDefinedTerm: groups.flatMap(({ terms }) =>
        terms.map(({ id, term, other }) => ({
          '@type': 'DefinedTerm',
          name: term,
          alternateName: other,
          url: `${url}#${id}`,
        })),
      ),
    },
    breadcrumbs(lang, sectionTrail(t, section)),
  ];
}
