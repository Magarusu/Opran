import React from 'react'
import type { Metadata } from 'next'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { TEAM_MEMBERS, CLINIC_STAFF } from '@/data/clinic-content'
import { TeamGrid } from '@/components/TeamGrid'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'

const COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string }> = {
  ro: {
    eyebrow: 'ECHIPĂ MULTIDISCIPLINARĂ • 8 MEDICI',
    title: 'Echipa Medicală Clinica Stomatologică Opran',
    subtitle:
      'Echipă multidisciplinară de 8 medici. Toți medicii clinicii asigură consultații în română și engleză, iar Dr. Radu-Eremia Opran (cu practică activă atât în România, cât și în Franța) și Dr. Anca Mindrican asigură consultații și în franceză și spaniolă.',
  },
  en: {
    eyebrow: 'MULTIDISCIPLINARY TEAM • 8 DOCTORS',
    title: 'Our Doctors & Clinical Team',
    subtitle:
      'A multidisciplinary team of 8 doctors. All 8 doctors consult in Romanian and English, with Dr. Radu-Eremia Opran (actively practicing in both Romania and France) and Dr. Anca Mindrican also consulting in French and Spanish.',
  },
  fr: {
    eyebrow: 'ÉQUIPE PLURIDISCIPLINAIRE • 8 MÉDECINS',
    title: 'Nos Praticiens & Équipe Clinique',
    subtitle:
      'Une équipe pluridisciplinaire de 8 médecins. Nos 8 praticiens consultent en roumain et en anglais, et le Dr Radu-Eremia Opran (exerçant également en France) ainsi que le Dr Anca Mindrican assurent des consultations en français et en espagnol.',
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
    path: '/echipa',
    title: c.title,
    description: c.subtitle,
  })
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-6xl space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-3xl">{c.subtitle}</p>
        </div>

        <TeamGrid members={TEAM_MEMBERS} staff={CLINIC_STAFF} locale={loc} />
      </div>
    </div>
  )
}
