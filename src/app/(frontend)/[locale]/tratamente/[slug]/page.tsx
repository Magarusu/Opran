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
  ChevronDown,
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
    <div className="bg-[#FAF9F6] py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="container max-w-5xl space-y-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-stone-200/80 pb-10">
          <div className="lg:col-span-7 space-y-4">
            <Link
              href={localizedPath(loc, '/tratamente')}
              className="inline-flex items-center text-xs font-semibold text-[#3D7A66] hover:text-[#1B4D3E]"
            >
              {ui.backToAll}
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
              {sp.shortSubtitle[loc]}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#182320] leading-tight">
              {sp.title[loc]}
            </h1>
            <div className="space-y-3 text-stone-700 leading-relaxed">
              {sp.overview[loc].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`${localizedPath(loc, '/programari')}?specialitate=${sp.bookingSpecialtyId}`}
                className="inline-flex items-center gap-2 bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>{ui.bookBtn}</span>
              </Link>
              {SHOW_COST_CALCULATOR_LINKS && (
                <Link
                  href={localizedPath(loc, '/calculator-costuri')}
                  className="inline-flex items-center gap-2 border border-stone-300 bg-white text-[#1B4D3E] hover:bg-[#F3F5F2] text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  <span>{ui.calcBtn}</span>
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200/80 shadow-md bg-white">
              <img
                src={sp.detailImage.src}
                alt={sp.detailImage.alt[loc]}
                className="w-full h-full object-cover"
              />
            </div>
            {sp.detailImage.illustrative && (
              <p className="text-[11px] text-stone-500 text-right">{ui.illustrativeBadge}</p>
            )}
          </div>
        </div>

        {/* Treatment Stages */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#182320]">
            {ui.stagesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sp.stages[loc].map((st, idx) => (
              <div
                key={st.title}
                className="p-6 rounded-2xl border border-stone-200/80 bg-white flex items-start gap-4 shadow-2xs"
              >
                <span className="w-8 h-8 rounded-full bg-[#1B4D3E] text-white text-sm font-semibold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#182320]">{st.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{st.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Indications & Limitations */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 sm:p-7 rounded-2xl border border-stone-200/80 bg-white space-y-3 shadow-2xs">
            <h2 className="font-display text-xl font-semibold text-[#182320] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#1B4D3E]" />
              <span>{ui.indicationsTitle}</span>
            </h2>
            <ul className="space-y-2 text-sm text-stone-700 leading-relaxed">
              {sp.indications[loc].map((ind) => (
                <li key={ind} className="flex items-start gap-2">
                  <span className="text-[#3D7A66] font-bold">•</span>
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl border border-amber-200/80 bg-amber-50/50 space-y-3 shadow-2xs">
            <h2 className="font-display text-xl font-semibold text-[#182320] flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-700" />
              <span>{ui.limitationsTitle}</span>
            </h2>
            <ul className="space-y-2 text-sm text-stone-700 leading-relaxed">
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
            <h2 className="font-display text-2xl font-semibold text-[#182320]">
              {ui.videoTitle}
            </h2>
            <div className="max-w-2xl">
              <ProcedureVideoCard video={video} locale={loc} showSpecialtyLink={false} />
            </div>
          </section>
        )}

        {/* Assigned Doctors */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#182320] flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#3D7A66]" />
            <span>{ui.doctorsTitle}</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map((doc) => (
              <Link
                key={doc.name}
                href={localizedPath(loc, '/echipa')}
                className="p-4 rounded-2xl border border-stone-200/80 hover:border-[#1B4D3E] bg-white flex items-center gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <div className="w-14 h-14 rounded-full bg-[#F3F5F2] overflow-hidden shrink-0 flex items-center justify-center border border-stone-200">
                  {doc.photo ? (
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      className="w-full h-full object-cover object-[50%_15%]"
                    />
                  ) : (
                    <span className="font-display text-sm font-semibold text-[#1B4D3E]">
                      {doc.initials}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#182320] truncate">{doc.name}</p>
                  <p className="text-xs text-[#3D7A66] line-clamp-2">{doc.role[loc]}</p>
                  {doc.languages && (
                    <p className="text-[11px] text-stone-500 mt-0.5">{doc.languages[loc]}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Related Technologies */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#182320] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#3D7A66]" />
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
                  className="p-5 rounded-2xl border border-stone-200/80 hover:border-[#1B4D3E] bg-white flex items-center justify-between gap-3 group shadow-2xs hover:shadow-sm transition-all"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#182320] group-hover:text-[#1B4D3E]">
                      {tech.shortLabel[loc]}
                    </p>
                    <p className="text-xs text-stone-600 line-clamp-1">{tech.summary[loc]}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#3D7A66] group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              )
            })}
          </div>
        </section>

        {/* Interactive FAQ Accordions */}
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#182320] flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#3D7A66]" />
            <span>{ui.faqTitle}</span>
          </h2>
          <div className="space-y-3">
            {sp.faqs[loc].map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group rounded-2xl border border-stone-200/80 bg-white overflow-hidden shadow-2xs"
              >
                <summary className="cursor-pointer list-none p-5 flex items-center justify-between gap-4 font-semibold text-base text-[#182320] hover:text-[#1B4D3E]">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 text-[#3D7A66] shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-5 pb-5 pt-0 text-sm text-stone-700 leading-relaxed border-t border-stone-100 mt-0 pt-3">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        <p className="text-xs text-stone-500 border-t border-stone-200/80 pt-6">{ui.disclaimer}</p>
      </div>
    </div>
  )
}
