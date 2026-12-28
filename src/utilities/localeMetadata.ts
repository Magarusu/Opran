import type { Metadata } from 'next'
import type { Locale } from '@/lib/i18n'
import { getServerSideURL } from './getURL'

export const BRAND_NAME: Record<Locale, string> = {
  ro: 'Clinica Stomatologică Opran',
  en: 'Opran Dental Clinic',
  fr: 'Clinique Dentaire Opran',
}

export const OG_LOCALE: Record<Locale, string> = {
  ro: 'ro_RO',
  en: 'en_US',
  fr: 'fr_FR',
}

interface LocalePageMetadataOptions {
  locale: Locale
  path: string
  title?: string
  fullTitle?: string
  description: string
}

/**
 * Generates per-page canonical, hreflang (including x-default), OpenGraph, and localized title metadata.
 * Ensures subpages never inherit the homepage canonical URL.
 */
export function buildLocalePageMetadata({
  locale,
  path,
  title,
  fullTitle,
  description,
}: LocalePageMetadataOptions): Metadata {
  const baseUrl = getServerSideURL()
  const clean = path.trim().replace(/^\/+|\/+$/g, '')
  const normalizedPath = clean ? `/${clean}` : ''
  const canonicalUrl = `${baseUrl}/${locale}${normalizedPath}`
  const resolvedTitle = fullTitle ?? (title ? `${title} | ${BRAND_NAME[locale]}` : BRAND_NAME[locale])

  return {
    title: resolvedTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ro: `${baseUrl}/ro${normalizedPath}`,
        en: `${baseUrl}/en${normalizedPath}`,
        fr: `${baseUrl}/fr${normalizedPath}`,
        'x-default': `${baseUrl}/ro${normalizedPath}`,
      },
    },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      siteName: BRAND_NAME[locale],
      title: resolvedTitle,
      description,
      url: canonicalUrl,
      images: [
        {
          url: `${baseUrl}/images/clinic/opran-og.jpg`,
          width: 1200,
          height: 630,
          alt: BRAND_NAME[locale],
        },
      ],
    },
  }
}
