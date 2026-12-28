import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { SPECIALTIES } from '@/data/specialties'
import { SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { SpecialtyCard } from '@/components/SpecialtyCard'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
import { ArrowRight } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    priorityBadge: string
    videoBadge: string
    illustrativeBadge: string
    illustrativeNote: string
    explore: string
    ctaTitle: string
    ctaBody: string
    bookBtn: string
    calcBtn: string
  }
> = {
  ro: {
    eyebrow: 'TRATAMENTE STOMATOLOGICE • 10 SPECIALITĂȚI DEDICATE',
    title: 'Specialități Clinice & Planuri de Tratament',
    subtitle:
      'Fiecare specialitate dispune de explicații detaliate, etape clinice, indicații și limite, medici dedicați și opțiune directă de programare.',
    priorityBadge: 'Specialitate prioritară',
    videoBadge: 'Include ghid video',
    illustrativeBadge: 'Ilustrativ',
    illustrativeNote:
      'Imaginile de prezentare ale specialităților au caracter orientativ și ilustrativ, fiind destinate informării pacienților.',
    explore: 'Vezi detalii tratament',
    ctaTitle: 'Nu sunteți sigur ce tratament vi se potrivește?',
    ctaBody:
      'Solicitați o consultație în clinică sau o evaluare preliminară la distanță cu echipa Clinicii Stomatologice Opran.',
    bookBtn: 'Solicită o evaluare / Programare',
    calcBtn: 'Calculator orientativ costuri',
  },
  en: {
    eyebrow: 'DENTAL TREATMENTS • 10 DEDICATED SPECIALTIES',
    title: 'Clinical Specialties & Individualized Care',
    subtitle:
      'Explore each dental specialty with clear patient explanations, treatment stages, indications, limitations, assigned doctors, and direct booking.',
    priorityBadge: 'Core Focus',
    videoBadge: 'Video guide included',
    illustrativeBadge: 'Illustrative',
    illustrativeNote:
      'Specialty visuals shown above are illustrative educational imagery prepared for patient orientation.',
    explore: 'View specialty details',
    ctaTitle: 'Unsure which treatment suits your situation?',
    ctaBody:
      'Request an in-clinic consultation or a remote preliminary evaluation with the Opran Dental Clinic team.',
    bookBtn: 'Request an Evaluation / Book',
    calcBtn: 'Cost Estimator',
  },
  fr: {
    eyebrow: 'TRAITEMENTS DENTAIRES • 10 SPÉCIALITÉS DÉDIÉES',
    title: 'Nos Spécialités Cliniques',
    subtitle:
      'Découvrez chaque spécialité avec ses explications claires, les étapes du soin, les indications et limites, les praticiens référents et la prise de rendez-vous.',
    priorityBadge: 'Spécialité prioritaire',
    videoBadge: 'Guide vidéo inclus',
    illustrativeBadge: 'Illustratif',
    illustrativeNote:
      'Les visuels de présentation des spécialités ont un caractère illustratif et pédagogique.',
    explore: 'Découvrir le traitement',
    ctaTitle: 'Vous hésitez sur le soin adapté à votre situation ?',
    ctaBody:
      'Sollicitez une consultation au cabinet ou une évaluation préliminaire à distance avec l’équipe de la Clinique Dentaire Opran.',
    bookBtn: 'Demander une évaluation / RDV',
    calcBtn: 'Simulateur de coût',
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
    path: '/tratamente',
    title: c.title,
    description: c.subtitle,
  })
}

export default async function TreatmentsHubPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-6xl space-y-12">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-3xl leading-relaxed">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPECIALTIES.map((sp) => (
            <SpecialtyCard
              key={sp.slug}
              specialty={sp}
              locale={loc}
              priorityBadge={c.priorityBadge}
              videoBadge={c.videoBadge}
              exploreLabel={c.explore}
              illustrativeLabel={c.illustrativeBadge}
            />
          ))}
        </div>

        <p className="text-xs text-slate-500">{c.illustrativeNote}</p>

        <section className="bg-[#235446] text-white rounded-md p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-semibold">{c.ctaTitle}</h2>
            <p className="text-sm text-slate-300">{c.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={localizedPath(loc, '/programari')}
              className="inline-flex items-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
            >
              <span>{c.bookBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {SHOW_COST_CALCULATOR_LINKS && (
              <Link
                href={localizedPath(loc, '/calculator-costuri')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                <span>{c.calcBtn}</span>
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
