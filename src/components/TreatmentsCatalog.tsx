'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import type { SpecialtyItem } from '@/data/specialties'
import { SpecialtyCard } from '@/components/SpecialtyCard'
import { ArrowRight, Calendar, Sparkles } from 'lucide-react'

type FilterId = 'all' | 'priority' | 'aesthetics_prosthetics' | 'implants_surgery' | 'prevention_ortho'

const FILTER_LABELS: Record<Locale, Record<FilterId, string>> = {
  ro: {
    all: 'Toate (10)',
    priority: 'Specialități prioritare',
    aesthetics_prosthetics: 'Estetică & Protetică',
    implants_surgery: 'Implantologie & Chirurgie',
    prevention_ortho: 'Prevenție, Endo & Orto',
  },
  en: {
    all: 'All (10)',
    priority: 'Core Focus',
    aesthetics_prosthetics: 'Aesthetics & Prosthetics',
    implants_surgery: 'Implantology & Surgery',
    prevention_ortho: 'Prevention, Endo & Ortho',
  },
  fr: {
    all: 'Toutes (10)',
    priority: 'Prioritaires',
    aesthetics_prosthetics: 'Esthétique & Prothèse',
    implants_surgery: 'Implantologie & Chirurgie',
    prevention_ortho: 'Prévention, Endo & Ortho',
  },
}

const HELPER_COPY: Record<
  Locale,
  {
    prioritySectionTitle: string
    otherSectionTitle: string
    standardBadge: string
    helperEyebrow: string
    helperTitle: string
    helperBody: string
    helperBtn: string
  }
> = {
  ro: {
    prioritySectionTitle: 'Specialități Prioritare',
    otherSectionTitle: 'Alte Specialități Clinice',
    standardBadge: 'Specialitate clinică',
    helperEyebrow: 'EVALUARE PERSONALIZATĂ',
    helperTitle: 'Plan de tratament multidisciplinar',
    helperBody:
      'Nu sunteți sigur ce specialitate vi se potrivește? Programați o consultație inițială și stabilim împreună etapele optime.',
    helperBtn: 'Solicită o evaluare',
  },
  en: {
    prioritySectionTitle: 'Core Clinical Focus',
    otherSectionTitle: 'Additional Dental Specialties',
    standardBadge: 'Clinical Specialty',
    helperEyebrow: 'PERSONALIZED EVALUATION',
    helperTitle: 'Multidisciplinary Treatment Plan',
    helperBody:
      'Unsure which specialty fits your needs? Schedule an initial evaluation and our team will guide you step by step.',
    helperBtn: 'Request Evaluation',
  },
  fr: {
    prioritySectionTitle: 'Spécialités Prioritaires',
    otherSectionTitle: 'Autres Spécialités Cliniques',
    standardBadge: 'Spécialité clinique',
    helperEyebrow: 'ÉVALUATION SUR MESURE',
    helperTitle: 'Plan de traitement pluridisciplinaire',
    helperBody:
      'Vous hésitez sur le soin adapté ? Sollicitez un premier bilan clinique pour définir ensemble votre parcours.',
    helperBtn: 'Demander un bilan',
  },
}

function matchesFilter(sp: SpecialtyItem, filter: FilterId): boolean {
  if (filter === 'all') return true
  if (filter === 'priority') return Boolean(sp.priority)
  if (filter === 'aesthetics_prosthetics') {
    return ['estetica-dentara', 'protetica-dentara'].includes(sp.slug)
  }
  if (filter === 'implants_surgery') {
    return ['implantologie', 'reabilitare-all-on-4', 'chirurgie-orala'].includes(sp.slug)
  }
  return ['endodontie', 'parodontologie', 'ortodontie', 'profilaxie', 'pedodontie'].includes(sp.slug)
}

export const TreatmentsCatalog: React.FC<{
  specialties: SpecialtyItem[]
  locale: Locale
  priorityBadge: string
  videoBadge: string
  exploreLabel: string
}> = ({ specialties, locale, priorityBadge, videoBadge, exploreLabel }) => {
  const [filter, setFilter] = useState<FilterId>('all')
  const labels = FILTER_LABELS[locale]
  const helper = HELPER_COPY[locale]

  const prioritySpecs = specialties.filter((s) => s.priority)
  const remainingSpecs = specialties.filter((s) => !s.priority)
  const filteredSpecs = specialties.filter((s) => matchesFilter(s, filter))

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Specialty filters">
        {(Object.keys(labels) as FilterId[]).map((key) => {
          const active = filter === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(key)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-[#1B4D3E] text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-stone-200/90 hover:border-[#3D7A66] hover:text-[#1B4D3E]'
              }`}
            >
              {labels[key]}
            </button>
          )
        })}
      </div>

      {filter === 'all' ? (
        <div className="space-y-12">
          {/* Highlighted 3 Priority Specialties Row */}
          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C8B08E]" />
              <span>{helper.prioritySectionTitle}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {prioritySpecs.map((sp) => (
                <SpecialtyCard
                  key={sp.slug}
                  specialty={sp}
                  locale={locale}
                  priorityBadge={priorityBadge}
                  videoBadge={videoBadge}
                  exploreLabel={exploreLabel}
                  standardBadge={helper.standardBadge}
                />
              ))}
            </div>
          </div>

          {/* Remaining 7 Specialties + Consultation Helper Card in slot 8 (balanced 2/4-col or 3-col grid) */}
          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
              {helper.otherSectionTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {remainingSpecs.map((sp) => (
                <SpecialtyCard
                  key={sp.slug}
                  specialty={sp}
                  locale={locale}
                  priorityBadge={priorityBadge}
                  videoBadge={videoBadge}
                  exploreLabel={exploreLabel}
                  standardBadge={helper.standardBadge}
                />
              ))}
              {/* Consultation Helper Card filling slot 8 cleanly */}
              <div className="rounded-2xl bg-gradient-to-br from-[#1B4D3E] to-[#133A2E] text-white p-6 flex flex-col justify-between gap-6 shadow-md">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DCECE4]">
                    <Calendar className="w-3.5 h-3.5 text-[#C8B08E]" />
                    <span>{helper.helperEyebrow}</span>
                  </span>
                  <h3 className="font-display text-xl font-semibold leading-snug">
                    {helper.helperTitle}
                  </h3>
                  <p className="text-sm text-stone-200 leading-relaxed">{helper.helperBody}</p>
                </div>
                <Link
                  href={localizedPath(locale, '/programari')}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#DCECE4] text-[#133A2E] text-xs font-semibold px-4 py-3 rounded-full transition-colors"
                >
                  <span>{helper.helperBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSpecs.map((sp) => (
            <SpecialtyCard
              key={sp.slug}
              specialty={sp}
              locale={locale}
              priorityBadge={priorityBadge}
              videoBadge={videoBadge}
              exploreLabel={exploreLabel}
              standardBadge={helper.standardBadge}
            />
          ))}
        </div>
      )}
    </div>
  )
}
