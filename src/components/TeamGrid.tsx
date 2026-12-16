'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { type Locale, localizedPath } from '@/lib/i18n'
import type { TeamMember } from '@/data/clinic-content'
import { GraduationCap, Award, Languages, X, ArrowRight, Calendar } from 'lucide-react'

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
      <div className="bg-[#F3F5F2] border border-stone-200/80 border-l-4 border-l-[#1B4D3E] rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-2xs">
        <div className="space-y-1.5 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
            {t.franceSpotlightEyebrow}
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#182320]">
            {t.franceSpotlightTitle}
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">{t.franceSpotlightBody}</p>
        </div>
        <Link
          href={localizedPath(locale, '/programari')}
          className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors shrink-0 shadow-xs"
        >
          <span>{t.bookWithDoctor}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 8 Medical Doctors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {members.map((m) => {
          const hasProfileModal = Boolean(m.bio || m.highlights)
          const bookingHref =
            m.serviceIds.length > 0
              ? `${localizedPath(locale, '/programari')}?specialitate=${m.serviceIds[0]}`
              : localizedPath(locale, '/programari')

          return (
            <div
              key={m.name}
              className="border border-stone-200/80 rounded-2xl overflow-hidden bg-white shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/5] bg-[#F3F5F2] flex flex-col items-center justify-center overflow-hidden relative">
                  {m.photo ? (
                    <img
                      src={m.photo}
                      alt={m.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_15%]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#EEF3EF] via-[#F3F5F2] to-[#DCECE4]/50 flex flex-col items-center justify-center p-6 text-center">
                      <span className="w-20 h-20 rounded-full bg-[#1B4D3E] text-white font-display font-semibold text-2xl flex items-center justify-center mb-3 shadow-sm border-4 border-white">
                        {m.initials}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-stone-500">
                        {t.photoPending}
                      </span>
                    </div>
                  )}
                  {m.name.includes('Opran') && (
                    <span className="absolute top-3 left-3 bg-[#133A2E]/90 backdrop-blur-xs text-[#DCECE4] text-[10px] font-semibold px-3 py-1 rounded-full">
                      {t.franceBadge}
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-2">
                  <h2 className="font-display text-lg font-semibold text-[#182320]">{m.name}</h2>
                  <p className="text-xs font-medium text-[#3D7A66] leading-snug">
                    {m.role[locale]}
                  </p>
                  {m.languages && (
                    <p className="text-xs text-stone-500">
                      <strong className="text-stone-700">{t.langLabel}</strong> {m.languages[locale]}
                    </p>
                  )}
                  {m.bio && (
                    <p className="text-xs text-stone-600 leading-relaxed pt-1 line-clamp-3">
                      {m.bio[locale]}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-stone-100 mt-auto">
                {hasProfileModal ? (
                  <button
                    type="button"
                    onClick={() => setSelected(m)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] hover:text-[#3D7A66] cursor-pointer"
                  >
                    <span>{t.viewBio}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href={bookingHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] hover:text-[#3D7A66]"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{t.bookWithDoctor}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Staff Section */}
      {staff.length > 0 && (
        <div className="space-y-5 pt-6 border-t border-stone-200/80">
          <h2 className="font-display text-2xl font-semibold text-[#182320]">
            {t.staffSectionTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {staff.map((m) => (
              <div
                key={m.name}
                className="border border-stone-200/80 rounded-2xl overflow-hidden bg-white shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/5] bg-[#F3F5F2] flex flex-col items-center justify-center overflow-hidden relative">
                    {m.photo && (
                      <img
                        src={m.photo}
                        alt={m.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-[50%_15%]"
                      />
                    )}
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-display text-lg font-semibold text-[#182320]">{m.name}</h3>
                    <p className="text-xs font-medium text-[#3D7A66] leading-snug">
                      {m.role[locale]}
                    </p>
                    {m.languages && (
                      <p className="text-xs text-stone-500">
                        <strong className="text-stone-700">{t.langLabel}</strong>{' '}
                        {m.languages[locale]}
                      </p>
                    )}
                    {m.bio && (
                      <p className="text-xs text-stone-600 leading-relaxed pt-1">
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
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-br from-[#1B4D3E] to-[#133A2E] text-white p-6 sm:p-7 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {selected.photo && (
                  <img
                    src={selected.photo}
                    alt={selected.name}
                    className="w-16 h-16 rounded-full object-cover object-[50%_15%] border-2 border-white/40 shrink-0"
                  />
                )}
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold">
                    {selected.name}
                  </h3>
                  <p className="text-xs text-[#DCECE4] mt-0.5">{selected.role[locale]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5 text-sm text-stone-700">
              {selected.bio && (
                <p className="leading-relaxed text-[#182320]">{selected.bio[locale]}</p>
              )}

              {selected.languages && (
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#1B4D3E] bg-[#F3F5F2] px-4 py-2 rounded-full">
                  <Languages className="w-4 h-4 shrink-0 text-[#3D7A66]" />
                  <span>
                    {t.langLabel} {selected.languages[locale]}
                  </span>
                </div>
              )}

              {selected.education && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E] flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#3D7A66]" />
                    <span>{t.educationTitle}</span>
                  </h4>
                  <p className="text-sm text-stone-700 pl-5">{selected.education[locale]}</p>
                </div>
              )}

              {selected.highlights && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E] flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#3D7A66]" />
                    <span>{t.highlightsTitle}</span>
                  </h4>
                  <ul className="list-disc pl-8 space-y-1.5 text-sm text-stone-700">
                    {selected.highlights[locale].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 border-t border-stone-200 flex justify-end">
                <Link
                  href={localizedPath(locale, '/programari')}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-xs"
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
