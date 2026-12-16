import React from 'react'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { TEAM_MEMBERS, CLINIC_STAFF } from '@/data/clinic-content'
import { TeamGrid } from '@/components/TeamGrid'

const COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string }> = {
  ro: {
    eyebrow: 'ECHIPĂ MULTIDISCIPLINARĂ • 8 MEDICI',
    title: 'Echipa Medicală Clinica Stomatologică Opran',
    subtitle:
      'Echipă multidisciplinară de 8 medici. Toți medicii clinicii asigură consultații în română și engleză, iar Dr. Radu-Eremia Opran asigură consultații și în franceză și spaniolă, cu practică activă atât în România, cât și în Franța.',
  },
  en: {
    eyebrow: 'MULTIDISCIPLINARY TEAM • 8 DOCTORS',
    title: 'Our Doctors & Clinical Team',
    subtitle:
      'A multidisciplinary team of 8 doctors. All 8 doctors consult in Romanian and English, with Dr. Radu-Eremia Opran also consulting in French and Spanish alongside active dental practice in France.',
  },
  fr: {
    eyebrow: 'ÉQUIPE PLURIDISCIPLINAIRE • 8 MÉDECINS',
    title: 'Nos Praticiens & Équipe Clinique',
    subtitle:
      'Une équipe pluridisciplinaire de 8 médecins. Nos 8 praticiens consultent en roumain et en anglais, et le Dr Radu-Eremia Opran exerce également en France et assure des consultations en français.',
  },
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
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
          <p className="text-stone-600 max-w-3xl leading-relaxed">{c.subtitle}</p>
        </div>

        <TeamGrid members={TEAM_MEMBERS} staff={CLINIC_STAFF} locale={loc} />
      </div>
    </div>
  )
}
