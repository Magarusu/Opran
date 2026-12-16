import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, LOCALES, localizedPath, type Locale } from '@/lib/i18n'
import { SPECIALTIES, getSpecialtyBySlug } from '@/data/specialties'
import { TEAM_MEMBERS, SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { getTechnologyBySlug } from '@/data/technologies'
import { PROCEDURE_VIDEOS } from '@/data/videos'
import { ProcedureVideoCard } from '@/components/ProcedureVideoCard'
import { getServerSideURL } from '@/utilities/getURL'
import {
  ArrowRight,
  Calendar,
  Calculator,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  Cpu,
  HelpCircle,
} from 'lucide-react'

const UI_COPY: Record<
  Locale,
  {
    backToAll: string
    stagesTitle: string
    indicationsTitle: string
    limitationsTitle: string
    doctorsTitle: string
    techTitle: string
    videoTitle: string
    faqTitle: string
    bookBtn: string
    calcBtn: string
    illustrativeBadge: string
    disclaimer: string
  }
> = {
  ro: {
    backToAll: '← Toate specialitățile',
    stagesTitle: 'Etapele tratamentului',
    indicationsTitle: 'Indicații clinice frecvente',
    limitationsTitle: 'Limite și contraindicații de luat în calcul',
    doctorsTitle: 'Medici care realizează procedura',
    techTitle: 'Tehnologii utilizate în această specialitate',
    videoTitle: 'Material video explicativ',
    faqTitle: 'Întrebări frecvente',
    bookBtn: 'Programează consultația',
    calcBtn: 'Calculator orientativ de costuri',
    illustrativeBadge: 'Ilustrativ',
    disclaimer:
      'Informațiile au scop educativ și nu substituie consultația medicală de specialitate. Indicația terapeutică exactă se stabilește individual în cabinet.',
  },
  en: {
    backToAll: '← All Specialties',
    stagesTitle: 'Treatment Stages',
    indicationsTitle: 'Common Clinical Indications',
    limitationsTitle: 'Clinical Limitations & Contraindications',
    doctorsTitle: 'Doctors Performing This Procedure',
    techTitle: 'Technologies Supporting This Specialty',
    videoTitle: 'Illustrative Procedure Video',
    faqTitle: 'Frequently Asked Questions',
    bookBtn: 'Book Consultation',
    calcBtn: 'Estimate Cost',
    illustrativeBadge: 'Illustrative',
    disclaimer:
      'This content is for patient education only and does not replace an individualized clinical diagnosis.',
  },
  fr: {
    backToAll: '← Toutes les spécialités',
    stagesTitle: 'Étapes du traitement',
    indicationsTitle: 'Indications cliniques fréquentes',
    limitationsTitle: 'Limites et contre-indications',
    doctorsTitle: 'Praticiens réalisant cet acte',
    techTitle: 'Technologies associées',
    videoTitle: 'Vidéo illustrative du traitement',
    faqTitle: 'Questions fréquentes',
    bookBtn: 'Prendre rendez-vous',
    calcBtn: 'Simuler le coût',
    illustrativeBadge: 'Illustratif',
    disclaimer:
      'Ces informations ont un caractère strictement éducatif et ne remplacent pas le diagnostic clinique personnalisé au cabinet.',
  },
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    SPECIALTIES.map((sp) => ({ locale, slug: sp.slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const sp = getSpecialtyBySlug(slug)
  if (!sp) return {}
  const baseUrl = getServerSideURL()

  return {
    title: `${sp.title[loc]} | Clinica Stomatologică Opran`,
    description: sp.metaDescription[loc],
    alternates: {
      canonical: `${baseUrl}/${loc}/tratamente/${sp.slug}`,
      languages: {
        ro: `${baseUrl}/ro/tratamente/${sp.slug}`,
        en: `${baseUrl}/en/tratamente/${sp.slug}`,
        fr: `${baseUrl}/fr/tratamente/${sp.slug}`,
      },
    },
  }
}

export default async function SpecialtyDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const sp = getSpecialtyBySlug(slug)
  if (!sp) notFound()

  const ui = UI_COPY[loc]
  const doctors = TEAM_MEMBERS.filter((m) => sp.doctorNames.includes(m.name))
  const video = sp.videoId ? PROCEDURE_VIDEOS.find((v) => v.id === sp.videoId) : undefined

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: sp.faqs[loc].map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <div className="bg-white py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="container max-w-5xl space-y-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-slate-200 pb-8">
          <div className="lg:col-span-7 space-y-4">
            <Link
              href={localizedPath(loc, '/tratamente')}
              className="inline-flex items-center text-xs font-semibold text-[#4F8F77] hover:text-[#2E6B5A]"
            >
              {ui.backToAll}
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
              {sp.shortSubtitle[loc]}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{sp.title[loc]}</h1>
            <div className="space-y-3 text-slate-700 leading-relaxed">
              {sp.overview[loc].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`${localizedPath(loc, '/programari')}?specialitate=${sp.bookingSpecialtyId}`}
                className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>{ui.bookBtn}</span>
              </Link>
              {SHOW_COST_CALCULATOR_LINKS && (
                <Link
                  href={localizedPath(loc, '/calculator-costuri')}
                  className="inline-flex items-center gap-2 border border-[#2E6B5A] text-[#2E6B5A] hover:bg-[#F4F7F4] text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  <span>{ui.calcBtn}</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
              <img
                src={sp.detailImage.src}
                alt={sp.detailImage.alt[loc]}
                className="w-full h-full object-cover"
              />
              {sp.detailImage.illustrative && (
                <span className="absolute bottom-2.5 right-2.5 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] font-medium px-2.5 py-0.5 rounded-sm">
                  {ui.illustrativeBadge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Treatment Stages */}
        <section className="space-y-5">
          <h2 className="text-2xl font-semibold text-[#2E6B5A]">{ui.stagesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sp.stages[loc].map((st, idx) => (
              <div
                key={st.title}
                className="p-5 rounded-md border border-slate-200 bg-[#F4F7F4]/50 flex items-start gap-4"
              >
                <span className="w-8 h-8 rounded-full bg-[#2E6B5A] text-white text-sm font-semibold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#2E6B5A]">{st.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{st.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Indications & Limitations */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-md border border-slate-200 bg-white space-y-3">
            <h2 className="text-lg font-semibold text-[#2E6B5A] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#4F8F77]" />
              <span>{ui.indicationsTitle}</span>
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              {sp.indications[loc].map((ind) => (
                <li key={ind} className="flex items-start gap-2">
                  <span className="text-[#4F8F77] font-bold">•</span>
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-md border border-amber-200 bg-amber-50/40 space-y-3">
            <h2 className="text-lg font-semibold text-[#2E6B5A] flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-700" />
              <span>{ui.limitationsTitle}</span>
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed">
              {sp.limitations[loc].map((lim) => (
                <li key={lim} className="flex items-start gap-2">
                  <span className="text-amber-700 font-bold">•</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Video Guide (if applicable) */}
        {video && (
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#2E6B5A]">{ui.videoTitle}</h2>
            <div className="max-w-2xl">
              <ProcedureVideoCard video={video} locale={loc} showSpecialtyLink={false} />
            </div>
          </section>
        )}

        {/* Assigned Doctors */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[#2E6B5A] flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#4F8F77]" />
            <span>{ui.doctorsTitle}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map((doc) => (
              <Link
                key={doc.name}
                href={localizedPath(loc, '/echipa')}
                className="p-4 rounded-md border border-slate-200 hover:border-[#2E6B5A] bg-white flex items-center gap-4 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-[#F4F7F4] overflow-hidden shrink-0 flex items-center justify-center border border-slate-200">
                  {doc.photo ? (
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-sm font-semibold text-[#2E6B5A]">{doc.initials}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#2E6B5A] truncate">{doc.name}</p>
                  <p className="text-xs text-[#4F8F77] line-clamp-2">{doc.role[loc]}</p>
                  {doc.languages && (
                    <p className="text-[11px] text-slate-500 mt-0.5">{doc.languages[loc]}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Technologies */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-[#2E6B5A] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#4F8F77]" />
            <span>{ui.techTitle}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sp.relatedTechnologySlugs.map((tSlug) => {
              const tech = getTechnologyBySlug(tSlug)
              if (!tech) return null
              return (
                <Link
                  key={tSlug}
                  href={localizedPath(loc, `/tehnologie/${tSlug}`)}
                  className="p-4 rounded-md border border-slate-200 hover:border-[#2E6B5A] bg-[#F4F7F4]/50 flex items-center justify-between gap-3 group"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#2E6B5A]">{tech.shortLabel[loc]}</p>
                    <p className="text-xs text-slate-600 line-clamp-1">{tech.summary[loc]}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#4F8F77] group-hover:translate-x-0.5 transition-transform shrink-0" />
                </Link>
              )
            })}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[#2E6B5A] flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#4F8F77]" />
            <span>{ui.faqTitle}</span>
          </h2>
          <div className="space-y-3">
            {sp.faqs[loc].map((item) => (
              <div
                key={item.q}
                className="p-5 rounded-md border border-slate-200 bg-white space-y-1.5"
              >
                <h3 className="text-base font-semibold text-[#2E6B5A]">{item.q}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-xs text-slate-500 border-t border-slate-200 pt-6">{ui.disclaimer}</p>
      </div>
    </div>
  )
}
