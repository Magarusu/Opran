import React from 'react'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { GALLERY_ITEMS } from '@/data/clinic-content'
import { GalleryGrid } from '@/components/GalleryGrid'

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

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-[#FAF9F6] py-14 sm:py-20">
      <div className="container max-w-6xl space-y-10">
        <div className="space-y-3 border-b border-stone-200/80 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#182320]">
            {c.title}
          </h1>
          <p className="text-stone-600 max-w-2xl leading-relaxed">{c.subtitle}</p>
        </div>

        <GalleryGrid items={GALLERY_ITEMS} locale={loc} />
      </div>
    </div>
  )
}
