'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { type Locale, localizedPath } from '@/lib/i18n'
import type { TeamMember } from '@/data/clinic-content'
import { GraduationCap, Award, Languages, X, ArrowRight } from 'lucide-react'

const UI_COPY: Record<
  Locale,
  {
    langLabel: string
    viewBio: string
    educationTitle: string
    highlightsTitle: string
    bookWithDoctor: string
    photoPending: string
    franceSpotlightEyebrow: string
    franceSpotlightTitle: string
    franceSpotlightBody: string
    franceBadge: string
    staffSectionTitle: string
  }
> = {
  ro: {
    langLabel: 'Limbi:',
    viewBio: 'Vezi profil complet',
    educationTitle: 'Educație & Formare',
    highlightsTitle: 'Competențe & Cursuri Internaționale',
    bookWithDoctor: 'Solicită consultație',
    photoPending: 'Foto în curs de actualizare',
    franceSpotlightEyebrow: 'EXPERIENȚĂ CLINICĂ ROMÂNIA & FRANȚA',
    franceSpotlightTitle: 'Dr. Radu-Eremia Opran — Practică activă în România și Franța',
    franceSpotlightBody:
      'Medic dentist cu peste 30 de ani de experiență de la absolvire (1994), Dr. Radu-Eremia Opran practică și în Franța (La Crèche) și asigură consultații directe în limbile română, franceză, engleză și spaniolă.',
    franceBadge: 'Practică RO & FR',
    staffSectionTitle: 'Asistență Medicală, Management & Relații Pacienți',
  },
  en: {
    langLabel: 'Languages:',
    viewBio: 'View Bio & Credentials',
    educationTitle: 'Education',
    highlightsTitle: 'Certifications & International Training',
    bookWithDoctor: 'Request Consultation',
    photoPending: 'Photo updating',
    franceSpotlightEyebrow: 'DUAL PRACTICE IN ROMANIA & FRANCE',
    franceSpotlightTitle: 'Dr. Radu-Eremia Opran — Clinical Practice in Romania & France',
    franceSpotlightBody:
      'With over 30 years of dental experience (graduated 1994) and active clinical practice in France (La Crèche), Dr. Radu-Eremia Opran consults fluently in Romanian, French, English, and Spanish.',
    franceBadge: 'Practices in RO & FR',
    staffSectionTitle: 'Clinical Support, Management & Patient Coordination',
  },
  fr: {
    langLabel: 'Langues :',
    viewBio: 'Voir le parcours',
    educationTitle: 'Formation Universitaire',
    highlightsTitle: 'Compétences & Congrès Internationaux',
    bookWithDoctor: 'Demander une consultation',
    photoPending: 'Photo à venir',
    franceSpotlightEyebrow: 'PRATIQUE CLINIQUE EN FRANCE ET EN ROUMANIE',
    franceSpotlightTitle: 'Dr Radu-Eremia Opran — Chirurgien-dentiste en France et à Bucarest',
    franceSpotlightBody:
      'Exerçant également en France (SEL Dr Radu Opran, La Crèche) avec plus de 30 ans d’expérience (diplômé en 1994), le Dr Radu-Eremia Opran vous accueille directement en français pour vos soins d’implantologie et de prothèse.',
    franceBadge: 'Exercice France & Roumanie',
    staffSectionTitle: 'Assistance Clinique, Direction & Coordination Patients',
  },
}

export const TeamGrid: React.FC<{
  members: TeamMember[]
  staff?: TeamMember[]
  locale: Locale
}> = ({ members, staff = [], locale }) => {
  const [selected, setSelected] = useState<TeamMember | null>(null)
  const t = UI_COPY[locale]

  return (
    <>
      {/* Dr. Radu-Eremia Opran France Experience Callout */}
      <div className="bg-[#F4F7F4] border-l-4 border-[#2E6B5A] rounded-r-md p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {t.franceSpotlightEyebrow}
          </p>
          <h2 className="text-xl font-semibold text-[#2E6B5A]">{t.franceSpotlightTitle}</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{t.franceSpotlightBody}</p>
        </div>
        <Link
          href={localizedPath(locale, '/programari')}
          className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors shrink-0"
        >
          <span>{t.bookWithDoctor}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {members.map((m) => (
          <div
            key={m.name}
            className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="aspect-square bg-[#F4F7F4] flex flex-col items-center justify-center overflow-hidden relative">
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
                      {t.photoPending}
                    </span>
                  </div>
                )}
                {m.name.includes('Opran') && (
                  <span className="absolute top-2.5 left-2.5 bg-[#235446]/90 text-[#CBE5DA] text-[10px] font-semibold px-2.5 py-1 rounded-sm">
                    {t.franceBadge}
                  </span>
                )}
              </div>
              <div className="p-5 space-y-2">
                <h2 className="text-base font-semibold text-[#2E6B5A]">{m.name}</h2>
                <p className="text-xs font-medium text-[#4F8F77] leading-snug">{m.role[locale]}</p>
                {m.languages && (
                  <p className="text-xs text-slate-500">
                    <strong>{t.langLabel}</strong> {m.languages[locale]}
                  </p>
                )}
                {m.bio && (
                  <p className="text-xs text-slate-600 leading-relaxed pt-1 line-clamp-3">
                    {m.bio[locale]}
                  </p>
                )}
              </div>
            </div>

            {(m.bio || m.highlights) && (
              <div className="px-5 pb-5 pt-1">
                <button
                  type="button"
                  onClick={() => setSelected(m)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B5A] hover:text-[#4F8F77] underline underline-offset-4"
                >
                  <span>{t.viewBio}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {staff.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-200">
          <h2 className="text-xl font-semibold text-[#2E6B5A]">{t.staffSectionTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {staff.map((m) => (
              <div
                key={m.name}
                className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square bg-[#F4F7F4] flex flex-col items-center justify-center overflow-hidden relative">
                    {m.photo && (
                      <img
                        src={m.photo}
                        alt={m.name}
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-base font-semibold text-[#2E6B5A]">{m.name}</h3>
                    <p className="text-xs font-medium text-[#4F8F77] leading-snug">
                      {m.role[locale]}
                    </p>
                    {m.languages && (
                      <p className="text-xs text-slate-500">
                        <strong>{t.langLabel}</strong> {m.languages[locale]}
                      </p>
                    )}
                    {m.bio && (
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {m.bio[locale]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Doctor Bio & Credentials Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-md max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#2E6B5A] text-white p-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {selected.photo && (
                  <img
                    src={selected.photo}
                    alt={selected.name}
                    className="w-16 h-16 rounded-full object-cover object-top border-2 border-white/40 shrink-0"
                  />
                )}
                <div>
                  <h3 className="text-xl font-semibold">{selected.name}</h3>
                  <p className="text-xs text-[#CBE5DA] mt-0.5">{selected.role[locale]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1 rounded hover:bg-white/15"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-sm text-slate-700">
              {selected.bio && <p className="leading-relaxed text-slate-800">{selected.bio[locale]}</p>}

              {selected.languages && (
                <div className="flex items-center gap-2 text-xs font-medium text-[#2E6B5A] bg-[#F4F7F4] px-3.5 py-2 rounded">
                  <Languages className="w-4 h-4 shrink-0" />
                  <span>
                    {t.langLabel} {selected.languages[locale]}
                  </span>
                </div>
              )}

              {selected.education && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2E6B5A] flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" />
                    <span>{t.educationTitle}</span>
                  </h4>
                  <p className="text-sm text-slate-700 pl-5">{selected.education[locale]}</p>
                </div>
              )}

              {selected.highlights && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#2E6B5A] flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    <span>{t.highlightsTitle}</span>
                  </h4>
                  <ul className="list-disc pl-8 space-y-1.5 text-sm text-slate-700">
                    {selected.highlights[locale].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex justify-end">
                <Link
                  href={localizedPath(locale, '/programari')}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
                >
                  <span>{t.bookWithDoctor}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
