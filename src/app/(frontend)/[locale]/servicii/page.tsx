import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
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
    path: '/servicii',
    title: c.title,
    description: c.subtitle,
  })
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-5xl space-y-12">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-2xl">{c.subtitle}</p>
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
              illustrativeLabel={c.illustrativeBadge}
            />
          ))}
        </div>

        <div className="pt-2">
          <Link
            href={localizedPath(loc, SHOW_COST_CALCULATOR_LINKS ? '/calculator-costuri' : '/programari')}
            className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
          >
            <span>{SHOW_COST_CALCULATOR_LINKS ? c.calcCta : c.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
