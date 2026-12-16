import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, LOCALES, localizedPath, type Locale } from '@/lib/i18n'
import {
  TECHNOLOGIES,
  getTechnologyBySlug,
  PROCUREMENT_BADGE,
  ILLUSTRATIVE_IMAGE_CAPTION,
  REAL_CLINIC_IMAGE_CAPTION,
} from '@/data/technologies'
import { getSpecialtyBySlug } from '@/data/specialties'
import { SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar, ShieldCheck, Info } from 'lucide-react'

const UI_COPY: Record<
  Locale,
  {
    backToHub: string
    whatItIsTitle: string
    benefitsTitle: string
    applicationsTitle: string
    relatedTreatmentsTitle: string
    bookCta: string
    calcCta: string
  }
> = {
  ro: {
    backToHub: '← Înapoi la Tehnologie',
    whatItIsTitle: 'Ce este această tehnologie',
    benefitsTitle: 'Ce beneficii îi aduce pacientului',
    applicationsTitle: 'La ce tratamente se utilizează',
    relatedTreatmentsTitle: 'Specialități asociate',
    bookCta: 'Programează o consultație',
    calcCta: 'Estimare orientativă costuri',
  },
  en: {
    backToHub: '← Back to Technology Overview',
    whatItIsTitle: 'What This Technology Is',
    benefitsTitle: 'Patient Benefits',
    applicationsTitle: 'Clinical Applications',
    relatedTreatmentsTitle: 'Related Dental Specialties',
    bookCta: 'Book a Consultation',
    calcCta: 'Estimate Treatment Cost',
  },
  fr: {
    backToHub: '← Retour à la section Technologie',
    whatItIsTitle: 'Présentation de la technologie',
    benefitsTitle: 'Bénéfices pour le patient',
    applicationsTitle: 'Applications cliniques',
    relatedTreatmentsTitle: 'Spécialités associées',
    bookCta: 'Prendre rendez-vous',
    calcCta: 'Simuler le coût',
  },
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    TECHNOLOGIES.map((tech) => ({ locale, slug: tech.slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const tech = getTechnologyBySlug(slug)
  if (!tech) return {}
  return {
    title: `${tech.title[loc]} | Clinica Stomatologică Opran`,
    description: tech.summary[loc],
  }
}

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const tech = getTechnologyBySlug(slug)
  if (!tech) notFound()

  const ui = UI_COPY[loc]
  const badge = PROCUREMENT_BADGE[loc][tech.procurementStatus]
  const isProcurement = tech.procurementStatus === 'in_procurement'

  return (
    <div className="bg-[#FAF9F6] py-12 sm:py-16">
      <div className="container max-w-5xl space-y-10">
        <div>
          <Link
            href={localizedPath(loc, '/tehnologie')}
            className="inline-flex items-center text-xs font-semibold text-[#3D7A66] hover:text-[#1B4D3E]"
          >
            {ui.backToHub}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-stone-200/80 pb-10">
          <div className="lg:col-span-7 space-y-4">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold ${
                isProcurement
                  ? 'bg-amber-50 text-amber-900 border border-amber-200'
                  : 'bg-[#DCECE4]/70 text-[#133A2E]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{badge}</span>
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#182320] leading-tight">
              {tech.title[loc]}
            </h1>
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              {tech.summary[loc]}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <div className="rounded-2xl overflow-hidden border border-stone-200/80 bg-white aspect-video relative shadow-sm">
              <img
                src={tech.imageSrc}
                alt={tech.title[loc]}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[11px] text-stone-500">
              {tech.isIllustrativeImage
                ? ILLUSTRATIVE_IMAGE_CAPTION[loc]
                : REAL_CLINIC_IMAGE_CAPTION[loc]}
            </p>
          </div>
        </div>

        {tech.procurementNote && (
          <div className="bg-[#F3F5F2] border-l-4 border-[#1B4D3E] p-5 rounded-r-2xl flex items-start gap-3">
            <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" />
            <p className="text-sm text-stone-700 leading-relaxed">{tech.procurementNote[loc]}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="space-y-3 bg-white p-6 rounded-2xl border border-stone-200/80 shadow-2xs">
            <h2 className="font-display text-xl font-semibold text-[#182320]">
              {ui.whatItIsTitle}
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              {tech.whatItIs[loc]}
            </p>
          </section>

          <section className="space-y-3 bg-[#F3F5F2] p-6 rounded-2xl border border-stone-200/80">
            <h2 className="font-display text-xl font-semibold text-[#182320]">
              {ui.benefitsTitle}
            </h2>
            <ul className="space-y-2.5">
              {tech.patientBenefits[loc].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#182320]">
            {ui.applicationsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {tech.clinicalApplications[loc].map((app) => (
              <div
                key={app}
                className="p-4 rounded-2xl border border-stone-200/80 bg-white text-sm text-stone-700 shadow-2xs"
              >
                {app}
              </div>
            ))}
          </div>
        </section>

        {/* Linked Specialties */}
        <section className="space-y-4 border-t border-stone-200/80 pt-8">
          <h2 className="font-display text-xl font-semibold text-[#182320]">
            {ui.relatedTreatmentsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tech.relatedSpecialtySlugs.map((spSlug) => {
              const sp = getSpecialtyBySlug(spSlug)
              if (!sp) return null
              return (
                <Link
                  key={spSlug}
                  href={localizedPath(loc, `/tratamente/${spSlug}`)}
                  className="p-5 rounded-2xl border border-stone-200/80 hover:border-[#1B4D3E] bg-white flex items-center justify-between gap-3 transition-all shadow-2xs hover:shadow-sm group"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#182320] group-hover:text-[#1B4D3E]">
                      {sp.title[loc]}
                    </p>
                    <p className="text-xs text-stone-600 line-clamp-1">{sp.shortSubtitle[loc]}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#3D7A66] group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              )
            })}
          </div>
        </section>

        {/* CTA Bar */}
        <div className="bg-gradient-to-br from-[#1B4D3E] to-[#133A2E] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex flex-wrap gap-3">
            <Link
              href={localizedPath(loc, '/programari')}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#DCECE4] text-[#133A2E] text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>{ui.bookCta}</span>
            </Link>
            {SHOW_COST_CALCULATOR_LINKS && (
              <Link
                href={localizedPath(loc, '/calculator-costuri')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold px-5 py-3 rounded-full transition-colors"
              >
                <span>{ui.calcCta}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
