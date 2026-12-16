import React from 'react'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { SPECIALTIES } from '@/data/specialties'
import { SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { SpecialtyCard } from '@/components/SpecialtyCard'
import { ArrowRight } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    cta: string
    calcCta: string
    details: string
    priorityBadge: string
    videoBadge: string
    illustrativeBadge: string
  }
> = {
  ro: {
    eyebrow: 'TRATAMENTE STOMATOLOGICE COMPLETE',
    title: 'Specialități Clinice & Laborator Propriu',
    subtitle:
      'Gamă completă de tratamente stomatologice, radiologie digitală și tehnică dentară în aceeași locație.',
    cta: 'Solicită o consultație',
    calcCta: 'Estimează costul sau programează-te',
    details: 'Vezi detalii tratament',
    priorityBadge: 'Specialitate prioritară',
    videoBadge: 'Include ghid video',
    illustrativeBadge: 'Ilustrativ',
  },
  en: {
    eyebrow: 'COMPREHENSIVE DENTAL CARE',
    title: 'Clinical Specialties & In-House Dental Lab',
    subtitle:
      'Full-spectrum aesthetic, implant, restorative, and preventive dentistry coordinated under one roof.',
    cta: 'Book a Consultation',
    calcCta: 'Estimate Cost or Book Consultation',
    details: 'View specialty details',
    priorityBadge: 'Core Focus',
    videoBadge: 'Video guide included',
    illustrativeBadge: 'Illustrative',
  },
  fr: {
    eyebrow: 'SOINS DENTAIRES COMPLETS',
    title: 'Spécialités Cliniques & Laboratoire Intégré',
    subtitle:
      'Gamme complète de soins esthétiques, implantaires, prothétiques et préventifs au sein de notre clinique à Bucarest.',
    cta: 'Prendre rendez-vous',
    calcCta: 'Estimer un coût ou prendre rendez-vous',
    details: 'Découvrir le traitement',
    priorityBadge: 'Spécialité prioritaire',
    videoBadge: 'Guide vidéo inclus',
    illustrativeBadge: 'Illustratif',
  },
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-[#FAF9F6] py-14 sm:py-20">
      <div className="container max-w-6xl space-y-12">
        <div className="space-y-3 border-b border-stone-200/80 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#182320]">
            {c.title}
          </h1>
          <p className="text-stone-600 max-w-2xl leading-relaxed">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTIES.map((item) => (
            <SpecialtyCard
              key={item.slug}
              specialty={item}
              locale={loc}
              priorityBadge={c.priorityBadge}
              videoBadge={c.videoBadge}
              exploreLabel={c.details}
              standardBadge={loc === 'ro' ? 'Specialitate clinică' : loc === 'en' ? 'Clinical Specialty' : 'Spécialité clinique'}
            />
          ))}
        </div>

        <div className="pt-2">
          <Link
            href={localizedPath(loc, SHOW_COST_CALCULATOR_LINKS ? '/calculator-costuri' : '/programari')}
            className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-sm font-semibold px-7 py-3.5 rounded-full transition-colors shadow-sm"
          >
            <span>{SHOW_COST_CALCULATOR_LINKS ? c.calcCta : c.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
