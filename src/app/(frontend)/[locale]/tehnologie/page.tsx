import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import {
  TECHNOLOGIES,
  PROCUREMENT_BADGE,
  ILLUSTRATIVE_IMAGE_CAPTION,
} from '@/data/technologies'
import { PROCEDURE_VIDEOS } from '@/data/videos'
import { ArrowRight, Cpu, Film, Info, ShieldCheck } from 'lucide-react'

const HUB_COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    euNoteTitle: string
    euNoteBody: string
    euNoteLink: string
    exploreTech: string
    videoEyebrow: (count: number) => string
    videoSectionTitle: string
    videoSectionSub: string
    videoSectionCta: string
  }
> = {
  ro: {
    eyebrow: 'TEHNOLOGIE & STOMATOLOGIE DIGITALĂ',
    title: 'Echipamente Moderne și Flux Digital Integrat',
    subtitle:
      'Clinica Stomatologică Opran îmbină dotările clinice, radiologia și laboratorul propriu cu un amplu program de modernizare tehnologică prin Programul Regional București-Ilfov 2021–2027 (MySMIS 339392).',
    euNoteTitle: 'Transparență privind achizițiile din proiectul UE',
    euNoteBody:
      'Echipamentele marcate „În curs de achiziție prin proiect” sunt descrise exclusiv generic, fără mărci sau modele comerciale, până la instalarea și punerea lor efectivă în funcțiune în clinică.',
    euNoteLink: 'Vezi detalii proiect MySMIS 339392 →',
    exploreTech: 'Detalii tehnologie',
    videoEyebrow: (count) => `${count} ghiduri video`,
    videoSectionTitle: 'Bibliotecă Video Explicativă (6 materiale ilustrative)',
    videoSectionSub:
      'Animații și materiale vizuale cu rol explicativ pentru principalele tratamente stomatologice, însoțite de transcriere text.',
    videoSectionCta: 'Deschide biblioteca video',
  },
  en: {
    eyebrow: 'TECHNOLOGY & DIGITAL DENTISTRY',
    title: 'Modern Clinical Equipment & Integrated Digital Workflow',
    subtitle:
      'Opran Dental Clinic combines active clinical suites, on-site radiology, and an in-house dental laboratory with an ongoing EU-backed technological modernization program (MySMIS 339392).',
    euNoteTitle: 'Procurement Transparency Notice',
    euNoteBody:
      'Equipment marked “Under procurement via EU project” is presented strictly with generic clinical descriptions—without brand names or manufacturer links—until physical installation and commissioning are completed.',
    euNoteLink: 'View EU Project MySMIS 339392 →',
    exploreTech: 'Explore technology',
    videoEyebrow: (count) => `${count} Video Guides`,
    videoSectionTitle: 'Patient Education Video Library (6 illustrative guides)',
    videoSectionSub:
      'Illustrative visual animations explaining key dental procedures step by step, each accompanied by a full text transcript.',
    videoSectionCta: 'Open Video Library',
  },
  fr: {
    eyebrow: 'TECHNOLOGIE & DENTISTERIE NUMÉRIQUE',
    title: 'Équipements Modernes et Flux Numérique Intégré',
    subtitle:
      'La Clinique Dentaire Opran associe salles de soins, radiologie sur place et laboratoire intégré à un vaste programme de modernisation technologique cofinancé par l’UE (MySMIS 339392).',
    euNoteTitle: 'Transparence relative aux acquisitions du projet UE',
    euNoteBody:
      'Les équipements portant la mention « En cours d’acquisition via le projet UE » font l’objet d’une présentation générique, sans marque ni modèle commercial, jusqu’à leur installation et mise en service effective.',
    euNoteLink: 'Consulter la page Projet UE MySMIS 339392 →',
    exploreTech: 'Découvrir la technologie',
    videoEyebrow: (count) => `${count} guides vidéo`,
    videoSectionTitle: 'Vidéothèque Pédagogique (6 supports illustratifs)',
    videoSectionSub:
      'Animations visuelles explicatives présentant les étapes des principaux traitements dentaires, avec transcription écrite complète.',
    videoSectionCta: 'Accéder à la vidéothèque',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const c = HUB_COPY[loc]
  return {
    title: `${c.title} | Clinica Stomatologică Opran`,
    description: c.subtitle,
  }
}

export default async function TechnologyHubPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = HUB_COPY[loc]

  return (
    <div className="bg-[#FAF9F6] py-14 sm:py-20">
      <div className="container max-w-6xl space-y-12">
        {/* Header */}
        <div className="space-y-3 border-b border-stone-200/80 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66] flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>{c.eyebrow}</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#182320]">
            {c.title}
          </h1>
          <p className="text-stone-600 max-w-3xl leading-relaxed">{c.subtitle}</p>
        </div>

        {/* EU Procurement Notice */}
        <div className="bg-[#F3F5F2] border-l-4 border-[#1B4D3E] p-5 sm:p-6 rounded-r-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#182320]">{c.euNoteTitle}</p>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{c.euNoteBody}</p>
            </div>
          </div>
          <Link
            href={localizedPath(loc, '/proiect-ue')}
            className="text-xs font-semibold text-[#1B4D3E] hover:text-[#3D7A66] underline underline-offset-4 shrink-0"
          >
            {c.euNoteLink}
          </Link>
        </div>

        {/* 9 Technology Cards + Attached Illustrative Note */}
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGIES.map((tech) => {
              const badgeText = PROCUREMENT_BADGE[loc][tech.procurementStatus]
              const isProcurement = tech.procurementStatus === 'in_procurement'

              return (
                <article
                  key={tech.slug}
                  className="border border-stone-200/80 rounded-2xl overflow-hidden bg-white shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col group"
                >
                  <div className="relative aspect-video bg-[#F3F5F2] overflow-hidden">
                    <img
                      src={tech.imageSrc}
                      alt={tech.title[loc]}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold ${
                          isProcurement
                            ? 'bg-amber-50 text-amber-900 border border-amber-200'
                            : 'bg-[#DCECE4]/70 text-[#133A2E]'
                        }`}
                      >
                        <ShieldCheck className="w-3 h-3" />
                        <span>{badgeText}</span>
                      </span>

                      <h2 className="font-display text-lg font-semibold text-[#182320] group-hover:text-[#1B4D3E] leading-snug">
                        {tech.title[loc]}
                      </h2>
                      <p className="text-sm text-stone-600 leading-relaxed">{tech.summary[loc]}</p>
                    </div>

                    <Link
                      href={localizedPath(loc, `/tehnologie/${tech.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] hover:text-[#3D7A66] uppercase tracking-wider"
                    >
                      <span>{c.exploreTech}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="text-xs text-stone-500">{ILLUSTRATIVE_IMAGE_CAPTION[loc]}</p>
        </div>

        {/* Video Library Banner Card */}
        <section className="bg-gradient-to-br from-[#1B4D3E] to-[#133A2E] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCECE4] flex items-center gap-2">
              <Film className="w-4 h-4 text-[#C8B08E]" />
              <span>{c.videoEyebrow(PROCEDURE_VIDEOS.length)}</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              {c.videoSectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
              {c.videoSectionSub}
            </p>
          </div>
          <Link
            href={localizedPath(loc, '/tehnologie/biblioteca-video')}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#DCECE4] text-[#133A2E] text-sm font-semibold px-6 py-3 rounded-full transition-colors shrink-0 shadow-sm"
          >
            <span>{c.videoSectionCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  )
}
