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
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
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
    videoSectionTitle: 'Bibliotecă Video Explicativă (6 materiale illustrative)',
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
  return buildLocalePageMetadata({
    locale: loc,
    path: '/tehnologie',
    title: c.title,
    description: c.subtitle,
  })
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
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-6xl space-y-12">
        {/* Header */}
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77] flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>{c.eyebrow}</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-3xl leading-relaxed">{c.subtitle}</p>
        </div>

        {/* EU Procurement Notice */}
        <div className="bg-[#F4F7F4] border-l-4 border-[#2E6B5A] p-5 sm:p-6 rounded-r-md flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#2E6B5A] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#2E6B5A]">{c.euNoteTitle}</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{c.euNoteBody}</p>
            </div>
          </div>
          <Link
            href={localizedPath(loc, '/proiect-ue')}
            className="text-xs font-semibold text-[#2E6B5A] hover:text-[#4F8F77] underline underline-offset-4 shrink-0"
          >
            {c.euNoteLink}
          </Link>
        </div>

        {/* 9 Technology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNOLOGIES.map((tech) => {
            const isMixed = tech.procurementStatus === 'mixed'
            const isProcurement = tech.procurementStatus === 'in_procurement'
            const badgeText = PROCUREMENT_BADGE[loc][tech.procurementStatus]

            return (
              <article
                key={tech.slug}
                className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative aspect-video bg-slate-100 overflow-hidden">
                  <img
                    src={tech.imageSrc}
                    alt={tech.title[loc]}
                    className="w-full h-full object-cover"
                  />
                  {isMixed ? (
                    <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-[10px] font-semibold shadow-xs bg-[#235446]/90 text-[#CBE5DA]">
                        <ShieldCheck className="w-3 h-3 shrink-0" />
                        <span>{PROCUREMENT_BADGE[loc].operational}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-[10px] font-semibold shadow-xs bg-amber-50/95 text-amber-900 border border-amber-300">
                        <Info className="w-3 h-3 shrink-0" />
                        <span>{PROCUREMENT_BADGE[loc].in_procurement}</span>
                      </span>
                    </div>
                  ) : (
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[11px] font-semibold shadow-xs ${
                        isProcurement
                          ? 'bg-amber-50/95 text-amber-900 border border-amber-300'
                          : 'bg-[#235446]/90 text-[#CBE5DA]'
                      }`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{badgeText}</span>
                    </span>
                  )}
                  {tech.isIllustrativeImage && (
                    <span className="absolute bottom-2 right-2 bg-slate-900/75 text-white text-[10px] font-medium px-2 py-0.5 rounded-sm">
                      {loc === 'ro' ? 'Ilustrativ' : loc === 'en' ? 'Illustrative' : 'Illustratif'}
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <h2 className="text-lg font-semibold text-[#2E6B5A] leading-snug">
                      {tech.title[loc]}
                    </h2>
                    {isMixed && tech.activeEquipment && tech.projectEquipment && (
                      <div className="space-y-1.5 rounded-sm border border-slate-200 bg-[#F8FAF9] p-3 text-[11px]">
                        <div className="flex flex-col gap-0.5">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#2E6B5A]">
                            <ShieldCheck className="w-3 h-3 shrink-0" />
                            <span>{PROCUREMENT_BADGE[loc].operational}:</span>
                          </span>
                          <span className="text-slate-700 pl-4">{tech.activeEquipment[loc]}</span>
                        </div>
                        <div className="flex flex-col gap-0.5 pt-1 border-t border-slate-200/80">
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-900">
                            <Info className="w-3 h-3 shrink-0" />
                            <span>{PROCUREMENT_BADGE[loc].in_procurement}:</span>
                          </span>
                          <span className="text-amber-950/90 pl-4">{tech.projectEquipment[loc]}</span>
                        </div>
                      </div>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed">{tech.summary[loc]}</p>
                  </div>

                  <Link
                    href={localizedPath(loc, `/tehnologie/${tech.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B5A] hover:text-[#4F8F77] uppercase tracking-wider"
                  >
                    <span>{c.exploreTech}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        {/* Video Library Banner Card */}
        <section className="bg-[#235446] text-white rounded-md p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CBE5DA] flex items-center gap-2">
              <Film className="w-4 h-4" />
              <span>{PROCEDURE_VIDEOS.length} Video Guides</span>
            </p>
            <h2 className="text-2xl font-semibold">{c.videoSectionTitle}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{c.videoSectionSub}</p>
          </div>
          <Link
            href={localizedPath(loc, '/tehnologie/biblioteca-video')}
            className="inline-flex items-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors shrink-0"
          >
            <span>{c.videoSectionCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        <p className="text-xs text-slate-500">{ILLUSTRATIVE_IMAGE_CAPTION[loc]}</p>
      </div>
    </div>
  )
}
