import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { SPECIALTIES } from '@/data/specialties'
import { ArrowRight, CheckCircle2, Film, Sparkles } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    priorityBadge: string
    videoBadge: string
    explore: string
    ctaTitle: string
    ctaBody: string
    bookBtn: string
    calcBtn: string
  }
> = {
  ro: {
    eyebrow: 'TRATAMENTE STOMATOLOGICE • 9 SPECIALITĂȚI DEDICATE',
    title: 'Specialități Clinice & Planuri de Tratament',
    subtitle:
      'Fiecare specialitate dispune de explicații detaliate, etape clinice, indicații și limite, medici dedicați și opțiune directă de programare.',
    priorityBadge: 'Specialitate prioritară',
    videoBadge: 'Include ghid video',
    explore: 'Vezi detalii tratament',
    ctaTitle: 'Nu sunteți sigur ce tratament vi se potrivește?',
    ctaBody:
      'Puteți estima orientativ costurile pornind de la nevoia dvs. sau puteți solicita o consultație în clinică ori video.',
    bookBtn: 'Programează o consultație',
    calcBtn: 'Calculator orientativ costuri',
  },
  en: {
    eyebrow: 'DENTAL TREATMENTS • 9 DEDICATED SPECIALTIES',
    title: 'Clinical Specialties & Individualized Care',
    subtitle:
      'Explore each dental specialty with clear patient explanations, treatment stages, indications, limitations, assigned doctors, and direct booking.',
    priorityBadge: 'Core Focus',
    videoBadge: 'Video guide included',
    explore: 'View specialty details',
    ctaTitle: 'Unsure which treatment suits your situation?',
    ctaBody:
      'Start from your dental goal in our Cost Estimator or book an in-clinic / preliminary online consultation.',
    bookBtn: 'Book a Consultation',
    calcBtn: 'Cost Estimator',
  },
  fr: {
    eyebrow: 'TRAITEMENTS DENTAIRES • 9 SPÉCIALITÉS DÉDIÉES',
    title: 'Nos Spécialités Cliniques',
    subtitle:
      'Découvrez chaque spécialité avec ses explications claires, les étapes du soin, les indications et limites, les praticiens référents et la prise de rendez-vous.',
    priorityBadge: 'Spécialité prioritaire',
    videoBadge: 'Guide vidéo inclus',
    explore: 'Découvrir le traitement',
    ctaTitle: 'Vous hésitez sur le soin adapté à votre situation ?',
    ctaBody:
      'Simulez un budget indicatif selon votre besoin ou sollicitez une consultation au cabinet ou à distance.',
    bookBtn: 'Prendre rendez-vous',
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
  return {
    title: `${c.title} | Clinica Stomatologică Opran`,
    description: c.subtitle,
  }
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
            <Link
              key={sp.slug}
              href={localizedPath(loc, `/tratamente/${sp.slug}`)}
              className="group border border-slate-200 hover:border-[#2E6B5A] rounded-md p-6 bg-white hover:bg-[#F4F7F4]/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  {sp.priority && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#2E6B5A] text-white">
                      <Sparkles className="w-3 h-3" />
                      <span>{c.priorityBadge}</span>
                    </span>
                  )}
                  {sp.videoId && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#F4F7F4] text-[#2E6B5A] border border-[#CBE5DA]">
                      <Film className="w-3 h-3" />
                      <span>{c.videoBadge}</span>
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-semibold text-[#2E6B5A] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#4F8F77] shrink-0" />
                  <span>{sp.title[loc]}</span>
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sp.shortSubtitle[loc]}</p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B5A] group-hover:text-[#4F8F77] uppercase tracking-wider">
                <span>{c.explore}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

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
            <Link
              href={localizedPath(loc, '/calculator-costuri')}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
            >
              <span>{c.calcBtn}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
