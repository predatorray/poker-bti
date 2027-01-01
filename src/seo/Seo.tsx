import React from 'react';
import { useLocation } from 'react-router-dom';
import useLangContext from '../i18n/useLangContext';
import { DEFAULT_LANGUAGE, splitLocalePath } from '../i18n/localePath';
import { SUPPORTED_LANGUAGES } from '../i18n/translations.type';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  OG_LOCALE,
  SITE_NAME,
  ogImageUrl,
  pageUrl,
} from './site';

interface SeoProps {
  title: string;
  description: string;
  /** Name of the social card under public/og/<lang>/. */
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  /** schema.org nodes, emitted as one JSON-LD graph. */
  jsonLd?: object[];
}

/**
 * All per-page head metadata. React hoists these tags into <head> on the client,
 * and scripts/prerender.js moves them there in the static HTML, so this is the
 * only place that defines them.
 */
export default function Seo({
  title,
  description,
  image = 'home',
  imageAlt = title,
  type = 'website',
  noindex = false,
  jsonLd,
}: SeoProps) {
  const { lang } = useLangContext();
  const { path } = splitLocalePath(useLocation().pathname);

  if (noindex) {
    return (
      <>
        <title>{title}</title>
        <meta name="robots" content="noindex" />
      </>
    );
  }

  const url = pageUrl(path, lang);
  const imageUrl = ogImageUrl(image, lang);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />
      {SUPPORTED_LANGUAGES.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={pageUrl(path, l)} />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={pageUrl(path, DEFAULT_LANGUAGE)}
      />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={OG_LOCALE[lang]} />
      {SUPPORTED_LANGUAGES.filter((l) => l !== lang).map((l) => (
        <meta key={l} property="og:locale:alternate" content={OG_LOCALE[l]} />
      ))}
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
      <meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': jsonLd,
            }).replace(/</g, '\\u003c'),
          }}
        />
      )}
    </>
  );
}
