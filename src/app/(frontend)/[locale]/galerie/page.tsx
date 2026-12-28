import React from 'react'
import type { Metadata } from 'next'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { GALLERY_ITEMS } from '@/data/clinic-content'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'

const COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string }> = {
  ro: {
    eyebrow: 'GALERIE FOTO • CLINICA STOMATOLOGICĂ OPRAN',
    title: 'Cabinete, Radiologie & Laborator',
    subtitle:
      'Imagini din clinica noastră situată pe Str. Știrbei Vodă nr. 94, dotată cu 3 cabinete funcționale, radiologie și laborator de tehnică dentară.',
  },
  en: {
    eyebrow: 'PHOTO GALLERY • OPRAN DENTAL CLINIC',
    title: 'Clinical Suites, Radiology & Dental Lab',
    subtitle:
      'Inside our central Bucharest clinic on Str. Știrbei Vodă 94 featuring 3 treatment suites, digital radiology, and our dental laboratory.',
  },
  fr: {
    eyebrow: 'GALERIE PHOTO • CLINIQUE DENTAIRE OPRAN',
    title: 'Salles de Soins, Radiologie & Laboratoire',
    subtitle:
      'Découvrez notre clinique située Str. Știrbei Vodă 94 à Bucarest : 3 salles de soins, radiologie et laboratoire intégré.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const c = COPY[loc]
  return buildLocalePageMetadata({
    locale: loc,
    path: '/galerie',
    title: c.title,
    description: c.subtitle,
  })
}

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-5xl space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-2xl">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.src}
              className="rounded-md overflow-hidden border border-slate-200 bg-white shadow-sm group"
            >
              <div className="h-48 overflow-hidden bg-slate-100">
                <img
                  src={item.src}
                  alt={item.label[loc]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-medium text-[#2E6B5A]">{item.label[loc]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
