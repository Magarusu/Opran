import React from 'react'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { TEAM_MEMBERS } from '@/data/clinic-content'

const COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string; langLabel: string }> = {
  ro: {
    eyebrow: 'ECHIPA MEDICALĂ • 8 MEDICI SPECIALIȘTI',
    title: 'Echipa Medicală Clinica Opran',
    subtitle:
      'Toți medicii clinicii asigură consultații și tratamente atât în limba română, cât și în limba engleză, în cele 3 cabinete funcționale.',
    langLabel: 'Limbi consultație:',
  },
  en: {
    eyebrow: 'MEDICAL TEAM • 8 SPECIALIST DOCTORS',
    title: 'Our Doctors & Clinical Team',
    subtitle:
      'All 8 doctors provide consultations in both Romanian and English across our 3 modern treatment suites.',
    langLabel: 'Consultation languages:',
  },
  fr: {
    eyebrow: 'ÉQUIPE MÉDICALE • 8 PRATICIENS SPÉCIALISTES',
    title: 'Nos Praticiens & Équipe Clinique',
    subtitle:
      'Nos 8 médecins assurent les consultations en roumain et en anglais au sein de nos 3 salles de soins.',
    langLabel: 'Langues de consultation :',
  },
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
          <p className="text-slate-600 max-w-2xl">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((m) => (
            <div key={m.name} className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm">
              <div className="aspect-square bg-[#F4F7F4] flex flex-col items-center justify-center overflow-hidden">
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#2E6B5A] p-4">
                    <span className="w-16 h-16 rounded-full bg-[#2E6B5A] text-white font-semibold text-xl flex items-center justify-center mb-2">
                      {m.initials}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-slate-500">
                      Foto în curs de actualizare
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5 space-y-2">
                <h2 className="text-base font-semibold text-[#2E6B5A]">{m.name}</h2>
                <p className="text-xs font-medium text-[#4F8F77] leading-snug">{m.role[loc]}</p>
                <p className="text-xs text-slate-500 pt-1">
                  <strong>{c.langLabel}</strong> {m.languages[loc]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
