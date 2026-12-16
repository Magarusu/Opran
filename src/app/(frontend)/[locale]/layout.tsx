import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isValidLocale, LOCALES, type Locale } from '@/lib/i18n'
import { MivHeaderBand } from '@/components/MivHeaderBand'
import { ClinicHeader } from '@/components/ClinicHeader'
import { ClinicFooter } from '@/components/ClinicFooter'
import { MobileStickyBar } from '@/components/MobileStickyBar'
import { CookieConsentBanner } from '@/components/CookieConsentBanner'
import { getServerSideURL } from '@/utilities/getURL'

const LOCALE_META: Record<
  Locale,
  {
    title: string
    description: string
    siteName: string
    ogLocale: string
  }
> = {
  ro: {
    title: 'Clinica Stomatologică Opran | București — Est. 2000',
    description:
      'Estetică dentară, implantologie, radiologie și laborator dentar propriu în centrul Bucureștiului. Echipă multidisciplinară de 8 medici. Proiect cofinanțat UE MySMIS 339392.',
    siteName: 'Clinica Stomatologică Opran',
    ogLocale: 'ro_RO',
  },
  en: {
    title: 'Opran Dental Clinic | Bucharest — Est. 2000',
    description:
      'Aesthetic dentistry, dental implants, digital imaging, and in-house dental laboratory in central Bucharest. Multidisciplinary team of 8 doctors.',
    siteName: 'Opran Dental Clinic',
    ogLocale: 'en_US',
  },
  fr: {
    title: 'Clinique Dentaire Opran | Bucarest — Est. 2000',
    description:
      'Esthétique dentaire, implantologie, imagerie numérique et laboratoire dentaire intégré au cœur de Bucarest. Équipe pluridisciplinaire de 8 médecins.',
    siteName: 'Clinique Dentaire Opran',
    ogLocale: 'fr_FR',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const meta = LOCALE_META[loc]
  const baseUrl = getServerSideURL()

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `${baseUrl}/${loc}`,
      languages: {
        ro: `${baseUrl}/ro`,
        en: `${baseUrl}/en`,
        fr: `${baseUrl}/fr`,
      },
    },
    openGraph: {
      type: 'website',
      locale: meta.ogLocale,
      siteName: meta.siteName,
      title: meta.title,
      description: meta.description,
      url: `${baseUrl}/${loc}`,
      images: [
        {
          url: `${baseUrl}/images/clinic/opran-og.jpg`,
          width: 1200,
          height: 630,
          alt: meta.siteName,
        },
      ],
    },
  }
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) {
    notFound()
  }

  return (
    <div
      className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#182320] pb-[70px] sm:pb-0"
      data-locale={locale}
    >
      <MivHeaderBand locale={locale as Locale} />
      <ClinicHeader locale={locale as Locale} />
      <main className="flex-1">{children}</main>
      <ClinicFooter locale={locale as Locale} />
      <MobileStickyBar locale={locale as Locale} />
      <CookieConsentBanner locale={locale as Locale} />
    </div>
  )
}
